import React, { useEffect, useRef, useState } from 'react';

interface CircuitLoaderProps {
  size?: number;
  lineColor?: string;
  nodeColor?: string;
  pulseColor?: string;
  className?: string;
  animationDuration?: number;
  pulseSize?: number;
}

const CircuitLoader: React.FC<CircuitLoaderProps> = ({
  size = 100,
  lineColor = '#00ff41',
  nodeColor = '#4cc9f0',
  pulseColor = '#00ff41',
  className = '',
  animationDuration = 5000, // Slower animation for better performance
  pulseSize = 5 // Smaller size for better performance
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<CircuitNode[]>([]);
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const animationRef = useRef<number>();
  
  // Interface for circuit nodes
  interface CircuitNode {
    id: number;
    x: number;
    y: number;
    neighbors: number[];
    active: boolean;
    lastActivated: number;
  }
  
  // Interface for pulses traveling between nodes
  interface Pulse {
    sourceNode: number;
    targetNode: number;
    progress: number;
    speed: number;
  }
  
  // Generate circuit layout - optimized for performance
  useEffect(() => {
    // Reduce node count for mobile devices
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 10 : 12; // Fewer nodes for better performance
    const newNodes: CircuitNode[] = [];
    
    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
      const angle = (Math.PI * 2 * i) / nodeCount;
      const distance = size * 0.35 * (0.8 + Math.random() * 0.3); // Less random variation
      
      newNodes.push({
        id: i,
        x: Math.cos(angle) * distance + size / 2,
        y: Math.sin(angle) * distance + size / 2,
        neighbors: [],
        active: false,
        lastActivated: 0
      });
    }
    
    // Add a center node
    newNodes.push({
      id: nodeCount,
      x: size / 2,
      y: size / 2,
      neighbors: [],
      active: true, // Center node starts active
      lastActivated: Date.now()
    });
    
    // Connect nodes (create circuit paths)
    const centerNodeId = nodeCount;
    
    // Connect all nodes to center
    for (let i = 0; i < nodeCount; i++) {
      newNodes[i].neighbors.push(centerNodeId);
      newNodes[centerNodeId].neighbors.push(i);
    }
    
    // Connect fewer nodes to each other for better performance
    for (let i = 0; i < nodeCount; i++) {
      if (i % 2 === 0) { // Reduce connections by only connecting every other node
        const nextId = (i + 1) % nodeCount;
        newNodes[i].neighbors.push(nextId);
        newNodes[nextId].neighbors.push(i);
      }
      
      // Significantly reduce random connections
      if (!isMobile && i % 4 === 0) {
        const randomId = Math.floor(Math.random() * nodeCount);
        if (randomId !== i) {
          newNodes[i].neighbors.push(randomId);
          newNodes[randomId].neighbors.push(i);
        }
      }
    }
    
    setNodes(newNodes);
  }, [size]);
  
  // Draw and animate the circuit
  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    canvas.width = size;
    canvas.height = size;
    
    let lastTimestamp = 0;
    const nodePulseInterval = 1000; // Interval between node activations
    
    // Performance optimized animation loop
    const animate = (timestamp: number) => {
      // Skip frames on mobile to improve performance
      const isMobile = window.innerWidth < 768;
      const skipFrames = isMobile ? 3 : 1;
      
      // Frame skipping for better performance
      if (lastTimestamp !== 0 && (timestamp - lastTimestamp) < (16 * skipFrames)) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate delta time
      const deltaTime = lastTimestamp === 0 ? 16 : timestamp - lastTimestamp;
      lastTimestamp = timestamp;
      
      // Cache node lookup for better performance
      const nodeMap = new Map();
      nodes.forEach(node => nodeMap.set(node.id, node));
      
      // Draw static elements less frequently
      // We use a counter for this
      const drawStaticElements = timestamp % 100 < 20; // Only redraw every few frames
      
      if (drawStaticElements) {
        // Draw lines (connections) - static elements
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.5;
        
        for (const node of nodes) {
          // Draw fewer lines on mobile
          const linesToDraw = isMobile ? node.neighbors.slice(0, 3) : node.neighbors;
          
          for (const neighborId of linesToDraw) {
            const neighbor = nodeMap.get(neighborId);
            if (!neighbor) continue;
            
            // Only draw each connection once
            if (node.id < neighborId) {
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(neighbor.x, neighbor.y);
              ctx.stroke();
            }
          }
        }
      }
      
      // Draw nodes - could be optimized to draw inactive nodes less frequently
      for (const node of nodes) {
        // Node background glow - only for active nodes
        if (node.active) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseSize + 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${hexToRgb(nodeColor)}, 0.3)`;
          ctx.fill();
        }
        
        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.id === nodes.length - 1 ? pulseSize : pulseSize - 1, 0, Math.PI * 2);
        ctx.fillStyle = node.active ? nodeColor : `rgba(${hexToRgb(nodeColor)}, 0.4)`;
        ctx.fill();
      }
      
      // Limit max pulses for performance
      const maxPulses = isMobile ? 5 : 15;
      
      // Update and draw pulses - performance optimized
      const updatedPulses = pulses
        .slice(0, maxPulses) // Limit number of active pulses
        .map(pulse => {
          // Update pulse progress
          const newProgress = pulse.progress + (deltaTime / 1000) * pulse.speed;
          
          if (newProgress >= 1) {
            // Pulse reached target - activate the target node
            const targetNode = nodeMap.get(pulse.targetNode);
            if (targetNode) {
              targetNode.active = true;
              targetNode.lastActivated = timestamp;
              
              // Reduced chance to send new pulses for better performance
              const pulseChance = isMobile ? 0.4 : 0.6;
              if (Math.random() < pulseChance) {
                // Use fewer timeouts for better performance
                setTimeout(() => {
                  sendPulseFromNode(pulse.targetNode);
                }, 500); // Fixed delay for more predictable performance
              }
            }
            return null; // Remove this pulse
          }
          
          // Draw pulse - optimized with direct lookup
          const sourceNode = nodeMap.get(pulse.sourceNode);
          const targetNode = nodeMap.get(pulse.targetNode);
          
          if (sourceNode && targetNode) {
            const x = sourceNode.x + (targetNode.x - sourceNode.x) * newProgress;
            const y = sourceNode.y + (targetNode.y - sourceNode.y) * newProgress;
            
            // Draw single pulse circle (removed glow for better performance)
            ctx.beginPath();
            ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
            ctx.fillStyle = pulseColor;
            ctx.fill();
          }
          
          return {
            ...pulse,
            progress: newProgress
          };
        })
        .filter(Boolean) as Pulse[];
      
      setPulses(updatedPulses);
      
      // Send new pulses randomly - throttled for performance
      if (Math.random() < (isMobile ? 0.005 : 0.01)) {
        const now = timestamp;
        // Only check a subset of nodes each frame
        const nodesToCheck = isMobile ? 2 : 5;
        
        for (let i = 0; i < Math.min(nodesToCheck, nodes.length); i++) {
          const randomIndex = Math.floor(Math.random() * nodes.length);
          const node = nodes[randomIndex];
          
          if (node && node.active && now - node.lastActivated > nodePulseInterval && Math.random() < 0.1) {
            sendPulseFromNode(node.id);
            break; // Only send one pulse per frame for performance
          }
        }
      }
      
      // Continue animation
      animationRef.current = requestAnimationFrame(animate);
    };
    
    // Helper function to send a pulse from a node
    const sendPulseFromNode = (nodeId: number) => {
      const sourceNode = nodes.find(n => n.id === nodeId);
      if (!sourceNode || sourceNode.neighbors.length === 0) return;
      
      // Pick a random neighbor
      const neighborId = sourceNode.neighbors[Math.floor(Math.random() * sourceNode.neighbors.length)];
      
      // Check if there's already a pulse on this path
      const existingPulse = pulses.find(p => 
        (p.sourceNode === nodeId && p.targetNode === neighborId) ||
        (p.sourceNode === neighborId && p.targetNode === nodeId)
      );
      
      if (!existingPulse) {
        setPulses(prev => [
          ...prev,
          {
            sourceNode: nodeId,
            targetNode: neighborId,
            progress: 0,
            speed: 0.5 + Math.random() * 1.5
          }
        ]);
      }
    };
    
    // Start animation
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    animationRef.current = requestAnimationFrame(animate);
    
    // Initial pulse from center
    setTimeout(() => {
      sendPulseFromNode(nodes.length - 1);
    }, 500);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [nodes, size, lineColor, nodeColor, pulseColor, pulseSize]);
  
  // Helper to convert hex color to rgb
  const hexToRgb = (hex: string) => {
    const sanitizedHex = hex.replace('#', '');
    const r = parseInt(sanitizedHex.substring(0, 2), 16);
    const g = parseInt(sanitizedHex.substring(2, 4), 16);
    const b = parseInt(sanitizedHex.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  };
  
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <canvas 
        ref={canvasRef} 
        width={size} 
        height={size}
        className="block"
      />
    </div>
  );
};

export default CircuitLoader;