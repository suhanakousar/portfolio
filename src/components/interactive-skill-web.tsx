import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSoundManager } from './sound-manager';

interface Skill {
  id: string;
  name: string;
  level: number; // 1-10
  category: 'frontend' | 'backend' | 'design' | 'tools' | 'soft';
  related: string[]; // Related skill IDs
}

interface SkillNode {
  id: string;
  x: number;
  y: number;
  radius: number;
  skill: Skill;
}

interface SkillWebProps {
  skills: Skill[];
  className?: string;
}

const InteractiveSkillWeb: React.FC<SkillWebProps> = ({ skills, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<SkillNode[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const animationRef = useRef<number | null>(null);
  const { playSound } = useSoundManager();
  
  // Enhanced colors with stronger vibrance and better visibility
  const COLORS = {
    frontend: '#4f46e5', // indigo
    backend: '#059669', // emerald
    design: '#8b5cf6', // violet
    tools: '#f59e0b',   // amber
    soft: '#ec4899',    // pink
  };

  // Initialize the skill nodes
  useEffect(() => {
    if (!containerRef.current) return;
    
    const { width, height } = containerRef.current.getBoundingClientRect();
    const newNodes: SkillNode[] = [];
    
    // Use filtered skills based on selected category
    const skillsToUse = selectedCategory 
      ? skills.filter(skill => skill.category === selectedCategory)
      : skills;
    
    // Group skills by category
    const categorizedSkills: { [key: string]: Skill[] } = {};
    skillsToUse.forEach(skill => {
      if (!categorizedSkills[skill.category]) {
        categorizedSkills[skill.category] = [];
      }
      categorizedSkills[skill.category].push(skill);
    });
    
    // Calculate nodes position by category
    const categoryCount = Object.keys(categorizedSkills).length;
    const centerX = width / 2;
    const centerY = height / 2;
    
    // When a single category is selected, use a different layout
    if (selectedCategory) {
      // Spiral layout for single category view
      skillsToUse.forEach((skill, index) => {
        // Golden angle approximation for natural spiral
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        const angle = index * goldenAngle;
        
        // Radius calculation - higher skill level = closer to center
        const baseSpread = Math.min(width, height) * 0.35;
        const skillRadius = baseSpread * (1 - (skill.level - 1) / 20);
        const adjustedRadius = skillRadius * Math.sqrt(index + 1) * 0.3;
        
        // Calculate position
        const x = centerX + Math.cos(angle) * adjustedRadius;
        const y = centerY + Math.sin(angle) * adjustedRadius;
        
        // Calculate node size based on skill level
        const nodeSize = 15 + skill.level * 2.5; // Larger size for focused view
        
        newNodes.push({
          id: skill.id,
          x,
          y,
          radius: nodeSize,
          skill,
        });
      });
    } else {
      // Original layout for multi-category view
      Object.entries(categorizedSkills).forEach(([category, categorySkills], categoryIndex) => {
        // Position each category in its own segment of the circle
        const categoryAngle = (categoryIndex / categoryCount) * Math.PI * 2;
        const categorySpread = Math.PI * 2 / categoryCount;
        
        // Create orbit-like distribution for each category
        categorySkills.forEach((skill, skillIndex) => {
          // Calculate angle within category segment
          const angleOffset = ((skillIndex / categorySkills.length) - 0.5) * categorySpread * 0.8; 
          const angle = categoryAngle + angleOffset;
          
          // Radius calculation - higher skill level = closer to center
          const baseRadius = Math.min(width, height) * 0.3; // Base circle size
          const skillRadius = baseRadius * (1 - (skill.level - 1) / 15);
          
          // Add some radial variance based on skill index
          const radiusVariance = (skillIndex % 3) * 15;
          const finalRadius = skillRadius + radiusVariance;
          
          // Calculate position
          const x = centerX + Math.cos(angle) * finalRadius;
          const y = centerY + Math.sin(angle) * finalRadius;
          
          // Calculate node size based on skill level
          const nodeSize = 12 + skill.level * 2.2; // Larger base size
          
          newNodes.push({
            id: skill.id,
            x,
            y,
            radius: nodeSize,
            skill,
          });
        });
      });
    }
    
    setNodes(newNodes);
    
    // Reset active skill when changing category if it's not in the new category
    if (activeSkill && selectedCategory && activeSkill.category !== selectedCategory) {
      setActiveSkill(null);
    }
    
  }, [skills, selectedCategory, activeSkill]);
  
  // Draw the skill web
  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set up canvas resolution
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
    }

    // Animation function
    const animate = () => {
      if (!ctx) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections between related skills
      ctx.lineWidth = 1;
      
      // Draw a subtle glow in the center
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const centerGradient = ctx.createRadialGradient(
        centerX, centerY, 0, centerX, centerY, 150
      );
      centerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
      centerGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = centerGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // First pass: Draw connections between related skills
      nodes.forEach(node => {
        node.skill.related.forEach(relatedId => {
          const relatedNode = nodes.find(n => n.id === relatedId);
          if (relatedNode) {
            const startColor = COLORS[node.skill.category as keyof typeof COLORS];
            const endColor = COLORS[relatedNode.skill.category as keyof typeof COLORS];
            
            // Create gradient for connection
            const gradient = ctx.createLinearGradient(
              node.x, node.y, relatedNode.x, relatedNode.y
            );
            
            // Check if this connection involves active or hovered nodes
            const isActiveConnection = 
              (activeSkill && (node.skill.id === activeSkill.id || relatedNode.skill.id === activeSkill.id)) ||
              (hoveredSkill && (node.skill.id === hoveredSkill.id || relatedNode.skill.id === hoveredSkill.id));
            
            if (isActiveConnection) {
              // Brighter gradient for active connections
              gradient.addColorStop(0, startColor + '90');
              gradient.addColorStop(1, endColor + '90');
              ctx.lineWidth = 2;
            } else {
              // Subtle gradient for inactive connections
              gradient.addColorStop(0, startColor + '30');
              gradient.addColorStop(1, endColor + '30');
              ctx.lineWidth = 1;
            }
            
            // Draw connection line
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(relatedNode.x, relatedNode.y);
            ctx.strokeStyle = gradient;
            ctx.stroke();
          }
        });
      });
      
      // Second pass: Draw light glow around active nodes
      if (activeSkill || hoveredSkill) {
        nodes.forEach(node => {
          const isActive = activeSkill?.id === node.skill.id;
          const isHovered = hoveredSkill?.id === node.skill.id;
          const isRelatedToActive = activeSkill?.related.includes(node.skill.id);
          const isRelatedToHovered = hoveredSkill?.related.includes(node.skill.id);
          
          if (isActive || isHovered || isRelatedToActive || isRelatedToHovered) {
            const glowSize = isActive || isHovered ? 25 : 15;
            const color = COLORS[node.skill.category as keyof typeof COLORS];
            
            // Create radial gradient for glow
            const gradient = ctx.createRadialGradient(
              node.x, node.y, node.radius * 0.8,
              node.x, node.y, node.radius + glowSize
            );
            gradient.addColorStop(0, color + '30');
            gradient.addColorStop(1, color + '00');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius + glowSize, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }
      
      // Third pass: Draw skill nodes with enhanced visuals
      nodes.forEach(node => {
        const isActive = activeSkill?.id === node.skill.id;
        const isHovered = hoveredSkill?.id === node.skill.id;
        const isRelatedToActive = activeSkill?.related.includes(node.skill.id);
        const isRelatedToHovered = hoveredSkill?.related.includes(node.skill.id);
        const isFocused = isActive || isHovered;
        const isRelated = isRelatedToActive || isRelatedToHovered;
        const color = COLORS[node.skill.category as keyof typeof COLORS];
        
        // Create gradient fill for the node
        const gradient = ctx.createRadialGradient(
          node.x - node.radius * 0.3, node.y - node.radius * 0.3, 
          node.radius * 0.1,
          node.x, node.y, 
          node.radius
        );
        
        if (isFocused) {
          // Bright, vibrant fill for active/hovered nodes
          gradient.addColorStop(0, '#ffffff');
          gradient.addColorStop(0.3, color);
          gradient.addColorStop(1, color + 'E0');
        } else if (isRelated) {
          // Slightly less bright for related nodes
          gradient.addColorStop(0, '#ffffff80');
          gradient.addColorStop(0.4, color + 'D0');
          gradient.addColorStop(1, color + 'A0');
        } else {
          // More subdued for regular nodes
          gradient.addColorStop(0, '#ffffff40');
          gradient.addColorStop(0.5, color + '90');
          gradient.addColorStop(1, color + '60');
        }
        
        // Draw node with gradient fill
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Enhanced border with shadow effect
        if (isFocused) {
          // Shadow for active/hovered nodes
          ctx.shadowColor = color;
          ctx.shadowBlur = 10;
          ctx.lineWidth = 3;
        } else if (isRelated) {
          // Subtle shadow for related nodes
          ctx.shadowColor = color;
          ctx.shadowBlur = 5;
          ctx.lineWidth = 2;
        } else {
          ctx.shadowBlur = 0;
          ctx.lineWidth = 1.5;
        }
        
        ctx.strokeStyle = isFocused ? '#ffffff' : color;
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow
        
        // Draw skill name labels
        if (isFocused || isRelated || (hoveredSkill === null && activeSkill === null && node.radius > 20)) {
          // Determine text styling
          if (isFocused) {
            ctx.font = 'bold 13px sans-serif';
            ctx.fillStyle = '#ffffff';
          } else if (isRelated) {
            ctx.font = 'bold 12px sans-serif';
            ctx.fillStyle = '#ffffff';
          } else {
            ctx.font = '11px sans-serif';
            ctx.fillStyle = '#ffffffcc';
          }
          
          // Add text shadow for better readability
          ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetX = 1;
          ctx.shadowOffsetY = 1;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
          // Draw text
          ctx.fillText(node.skill.name, node.x, node.y);
          
          // Reset shadow
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    // Start animation
    animationRef.current = requestAnimationFrame(animate);
    
    // Clean up
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [nodes, hoveredSkill, activeSkill]);
  
  // Handle mouse interactions
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check if mouse is over any node
    const hoveredNode = nodes.find(node => {
      const dx = node.x - x;
      const dy = node.y - y;
      return Math.sqrt(dx * dx + dy * dy) <= node.radius;
    });
    
    if (hoveredNode) {
      if (!hoveredSkill || hoveredSkill.id !== hoveredNode.skill.id) {
        setHoveredSkill(hoveredNode.skill);
        playSound('hover', 0.05);
      }
    } else {
      setHoveredSkill(null);
    }
  };
  
  const handleMouseLeave = () => {
    setHoveredSkill(null);
  };
  
  const handleClick = () => {
    if (hoveredSkill) {
      setActiveSkill(hoveredSkill);
      playSound('click', 0.1);
    } else {
      setActiveSkill(null);
    }
  };
  
  // Filter skills by category
  const filteredSkills = selectedCategory 
    ? skills.filter(skill => skill.category === selectedCategory)
    : skills;
  
  return (
    <div 
      ref={containerRef} 
      className={`relative w-full h-96 sm:h-[500px] rounded-lg overflow-hidden ${className}`}
      style={{ position: 'relative' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      />
      
      {/* Subtle background gradient for depth */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(100, 100, 255, 0.2) 0%, rgba(50, 50, 100, 0.05) 70%, transparent 100%)'
        }}
      />
      
      {/* Title overlay on hover */}
      {hoveredSkill && !activeSkill && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute left-1/2 top-4 transform -translate-x-1/2 px-6 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-lg"
        >
          <h3 className="text-xl font-bold">{hoveredSkill.name}</h3>
        </motion.div>
      )}
      
      {/* Detail panel for active skill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: activeSkill ? 1 : 0,
          y: activeSkill ? 0 : 20 
        }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 left-4 right-4 p-5 bg-card/90 backdrop-blur-md rounded-xl border shadow-lg z-20"
        style={{ 
          display: activeSkill ? 'block' : 'none',
          borderColor: activeSkill 
            ? COLORS[activeSkill?.category as keyof typeof COLORS]
            : 'transparent',
          boxShadow: activeSkill 
            ? `0 4px 20px ${COLORS[activeSkill?.category as keyof typeof COLORS]}50`
            : 'none'
        }}
      >
        {activeSkill && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: COLORS[activeSkill.category as keyof typeof COLORS] }}
                >
                  <span className="text-white font-bold">{activeSkill.level}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{activeSkill.name}</h3>
                  <div className="flex items-center text-sm">
                    <span 
                      className="inline-block w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: COLORS[activeSkill.category as keyof typeof COLORS] }}
                    />
                    <span className="capitalize text-muted-foreground">{activeSkill.category}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setActiveSkill(null)}
                className="p-1 rounded-full hover:bg-muted transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5 text-muted-foreground">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Proficiency Level</span>
                <span className="font-medium">{activeSkill.level}/10</span>
              </div>
              <div className="h-2.5 w-full bg-background rounded-full">
                <div 
                  className="h-full rounded-full"
                  style={{ 
                    width: `${activeSkill.level * 10}%`,
                    background: `linear-gradient(to right, ${COLORS[activeSkill.category as keyof typeof COLORS]}80, ${COLORS[activeSkill.category as keyof typeof COLORS]})` 
                  }}
                />
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Related Skills:</p>
              <div className="flex flex-wrap gap-1.5">
                {activeSkill.related.map(relatedId => {
                  const relatedSkill = skills.find(s => s.id === relatedId);
                  if (!relatedSkill) return null;
                  
                  return (
                    <button
                      key={relatedId}
                      className="text-sm px-3 py-1.5 rounded-full text-white transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: COLORS[relatedSkill.category as keyof typeof COLORS] + 'CC'
                      }}
                      onClick={() => {
                        setActiveSkill(relatedSkill);
                        playSound('click', 0.1);
                      }}
                    >
                      {relatedSkill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </motion.div>
      
      {/* Category filters */}
      <div className="absolute top-4 right-4 bg-card/70 backdrop-blur-md p-3 rounded-xl border border-border shadow-lg z-10">
        <div className="text-sm font-medium mb-2">Filter by category</div>
        <div className="space-y-1.5">
          <button
            className={`w-full text-left text-sm flex items-center px-2 py-1.5 rounded-lg transition-colors ${selectedCategory === null ? 'bg-primary text-white font-medium' : 'hover:bg-background/60'}`}
            onClick={() => {
              setSelectedCategory(null);
              playSound('click', 0.05);
            }}
          >
            <span className="w-3 h-3 rounded-full bg-gray-300 mr-2"></span>
            All Skills
          </button>
          {Object.entries(COLORS).map(([category, color]) => (
            <button
              key={category}
              className={`w-full text-left text-sm flex items-center px-2 py-1.5 rounded-lg transition-colors ${selectedCategory === category ? 'bg-primary text-white font-medium' : 'hover:bg-background/60'}`}
              onClick={() => {
                setSelectedCategory(selectedCategory === category ? null : category);
                playSound('click', 0.05);
              }}
            >
              <span 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: color }}
              />
              <span className="capitalize">{category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InteractiveSkillWeb;