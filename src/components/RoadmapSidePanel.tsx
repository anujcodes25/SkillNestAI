import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Code, BrainCircuit, Users, CheckCircle, ExternalLink } from 'lucide-react';
import ResourceCard from './ResourceCard';

interface RoadmapSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  nodeData: any; // We'll type this properly later or assume it has title, desc, resources etc
}

const RoadmapSidePanel: React.FC<RoadmapSidePanelProps> = ({ isOpen, onClose, nodeData }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              zIndex: 100
            }}
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '500px',
              backgroundColor: 'var(--bg-color)',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 101,
              overflowY: 'auto',
              borderLeft: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {nodeData && (
              <>
                <div style={{ padding: 'var(--spacing-4)', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, backgroundColor: 'rgba(var(--bg-color-rgb), 0.9)', backdropFilter: 'blur(8px)', zIndex: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-2)' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Module 4</span>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{nodeData.title}</h2>
                    </div>
                    <button className="btn-icon" onClick={onClose}><X size={20} /></button>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--spacing-3)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <span>Est. 2 Hours</span>
                    <span>•</span>
                    <span>150 XP</span>
                    <span>•</span>
                    <span>Intermediate</span>
                  </div>
                </div>

                <div style={{ padding: 'var(--spacing-4)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
                  {/* AI Explanation */}
                  <div className="card" style={{ backgroundColor: 'rgba(37, 99, 235, 0.05)', borderColor: 'var(--primary-color)' }}>
                    <div className="flex items-center gap-2 mb-2" style={{ marginBottom: 'var(--spacing-2)', color: 'var(--primary-color)', fontWeight: 600 }}>
                      <BrainCircuit size={20} /> AI Overview
                    </div>
                    <p style={{ fontSize: '0.9375rem', lineHeight: 1.6 }}>
                      {nodeData.description || 'This module introduces the core concepts. Understanding this is crucial for building dynamic applications. You will learn how state manages data over time and how components re-render when state changes.'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-2)' }}>
                    <button className="btn btn-primary flex flex-col items-center justify-center py-3" style={{ padding: '0.75rem' }}>
                      <CheckCircle size={20} style={{ marginBottom: '4px' }} />
                      <span>Mark Complete</span>
                    </button>
                    <button className="btn btn-secondary flex flex-col items-center justify-center py-3" style={{ padding: '0.75rem' }}>
                      <Users size={20} style={{ marginBottom: '4px' }} />
                      <span>Ask a Mentor</span>
                    </button>
                  </div>

                  {/* Resources */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--spacing-3)' }}>Recommended Resources</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                      <ResourceCard 
                        title={`Best practices for ${nodeData.title}`}
                        type="Video"
                        difficulty="Beginner"
                        duration="15m"
                        creator="CodeAcademy"
                        rating={4.8}
                        thumbnailUrl="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80"
                        language="English"
                      />
                      <ResourceCard 
                        title={`Official Documentation`}
                        type="Documentation"
                        difficulty="Intermediate"
                        duration="30m"
                        creator="React Team"
                        rating={4.9}
                        thumbnailUrl="https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=500&q=80"
                        language="English"
                      />
                    </div>
                  </div>

                  {/* Practice */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--spacing-3)' }}>Practice & Projects</h3>
                    <div className="card hover-lift cursor-pointer">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <Code size={18} className="text-primary" />
                          <h4 style={{ fontWeight: 600 }}>Mini Project: Todo App</h4>
                        </div>
                        <ExternalLink size={16} className="text-muted" />
                      </div>
                      <p className="text-muted" style={{ fontSize: '0.875rem' }}>Apply what you've learned by building a simple interactive application.</p>
                    </div>
                  </div>

                  {/* Quiz */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--spacing-3)' }}>Knowledge Check</h3>
                    <div className="card hover-lift cursor-pointer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>AI Generated Quiz</h4>
                        <p className="text-muted" style={{ fontSize: '0.875rem' }}>5 questions • 50 XP</p>
                      </div>
                      <button className="btn-icon" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                        <Play size={18} style={{ marginLeft: '2px' }} />
                      </button>
                    </div>
                  </div>

                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RoadmapSidePanel;
