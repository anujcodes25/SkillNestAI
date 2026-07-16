import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, Play, Star } from 'lucide-react';
import RoadmapSidePanel from '../components/RoadmapSidePanel';

interface NodeData {
  id: string;
  title: string;
  status: 'completed' | 'current' | 'locked';
  type: string;
}

const Roadmap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);

  const roadmapData: NodeData[] = [
    { id: '1', title: 'HTML & Semantic Web', status: 'completed', type: 'Foundation' },
    { id: '2', title: 'CSS Styling & Layouts', status: 'completed', type: 'Foundation' },
    { id: '3', title: 'JavaScript Fundamentals', status: 'completed', type: 'Core' },
    { id: '4', title: 'React Basics & Components', status: 'current', type: 'Framework' },
    { id: '5', title: 'State & Props', status: 'locked', type: 'Framework' },
    { id: '6', title: 'React Hooks (useEffect, etc)', status: 'locked', type: 'Advanced' },
    { id: '7', title: 'API Integration', status: 'locked', type: 'Advanced' },
    { id: '8', title: 'Routing & Navigation', status: 'locked', type: 'Ecosystem' },
    { id: '9', title: 'Portfolio Project', status: 'locked', type: 'Project' },
  ];

  return (
    <div className="container" style={{ padding: 'var(--spacing-6) var(--spacing-3)', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-2)' }}>React Developer Journey</h1>
        <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '500px', margin: '0 auto' }}>
          Your AI-personalized path to mastering React. Progress through the nodes to unlock new skills, projects, and mentors.
        </p>
      </div>

      <div style={{ position: 'relative', padding: 'var(--spacing-4) 0' }}>
        {/* Connecting Line */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          bottom: 0, 
          left: '50%', 
          width: '4px', 
          backgroundColor: 'var(--border-color)', 
          transform: 'translateX(-50%)',
          zIndex: 0
        }} />
        
        {/* Progress Line */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          height: '45%', 
          left: '50%', 
          width: '4px', 
          backgroundColor: 'var(--primary-color)', 
          transform: 'translateX(-50%)',
          zIndex: 1,
          boxShadow: '0 0 10px var(--primary-color)'
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', position: 'relative', zIndex: 2 }}>
          {roadmapData.map((node, index) => {
            const isCompleted = node.status === 'completed';
            const isCurrent = node.status === 'current';
            const isLocked = node.status === 'locked';
            const isLeft = index % 2 === 0;

            return (
              <motion.div 
                key={node.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                style={{ 
                  display: 'flex', 
                  justifyContent: isLeft ? 'flex-start' : 'flex-end',
                  width: '100%',
                  position: 'relative'
                }}
              >
                {/* Center Node Marker */}
                <div style={{ 
                  position: 'absolute', 
                  left: '50%', 
                  top: '50%', 
                  transform: 'translate(-50%, -50%)',
                  width: isCurrent ? '32px' : '24px',
                  height: isCurrent ? '32px' : '24px',
                  borderRadius: '50%',
                  backgroundColor: isCompleted ? 'var(--primary-color)' : isCurrent ? 'var(--bg-color)' : 'var(--card-bg)',
                  border: isCurrent ? '4px solid var(--primary-color)' : `4px solid ${isCompleted ? 'var(--primary-color)' : 'var(--border-color)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isCompleted ? 'white' : 'var(--text-muted)',
                  boxShadow: isCurrent || isCompleted ? '0 0 15px rgba(37, 99, 235, 0.4)' : 'none',
                  zIndex: 10,
                  transition: 'all 0.3s ease'
                }}>
                  {isCompleted && <Check size={14} strokeWidth={3} />}
                  {isCurrent && (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 2 }}
                      style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--primary-color)' }}
                    />
                  )}
                  {isLocked && <Lock size={12} />}
                </div>

                {/* Card */}
                <div style={{ width: 'calc(50% - 3rem)' }}>
                  <motion.div 
                    whileHover={!isLocked ? { scale: 1.02, y: -2 } : {}}
                    onClick={() => !isLocked && setSelectedNode(node)}
                    className="card"
                    style={{ 
                      padding: 'var(--spacing-4)',
                      cursor: isLocked ? 'not-allowed' : 'pointer',
                      opacity: isLocked ? 0.6 : 1,
                      filter: isLocked ? 'blur(0.5px)' : 'none',
                      border: isCurrent ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                      boxShadow: isCurrent ? '0 4px 20px rgba(37, 99, 235, 0.15)' : 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-2)' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: isCompleted ? 'var(--success-color)' : isCurrent ? 'var(--primary-color)' : 'var(--text-muted)' }}>
                        {node.type}
                      </span>
                      {isCompleted && <div style={{ display: 'flex', color: 'var(--warning-color)' }}><Star size={14} fill="currentColor" /></div>}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-2)' }}>{node.title}</h3>
                    
                    {!isLocked && (
                      <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginTop: 'var(--spacing-3)' }}>
                        {isCurrent ? (
                          <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', flex: 1 }}>
                            Continue <Play size={14} />
                          </button>
                        ) : (
                          <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', flex: 1 }}>
                            Review
                          </button>
                        )}
                      </div>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <RoadmapSidePanel 
        isOpen={selectedNode !== null} 
        onClose={() => setSelectedNode(null)} 
        nodeData={selectedNode} 
      />
    </div>
  );
};

export default Roadmap;
