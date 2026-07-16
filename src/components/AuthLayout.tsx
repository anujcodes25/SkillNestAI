import React from 'react';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const chips = ['React', 'Python', 'Java', 'AI', 'UI/UX', 'Node.js'];

  return (
    <div className="auth-container">
      {/* Left Sidebar */}
      <div className="auth-sidebar" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '500px', margin: '0 auto' }}>
          <div style={{ fontWeight: 700, fontSize: '2rem', marginBottom: 'var(--spacing-2)' }}>
            SkillNestAI
          </div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-3)' }}>
            Learn Together.<br />Grow Smarter.
          </h2>
          <p className="text-muted" style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-8)' }}>
            Discover mentors, AI-powered learning paths, curated free resources, and a thriving student community—all in one place.
          </p>
          
          <div className="chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)', marginTop: 'var(--spacing-8)' }}>
            {chips.map((chip, idx) => (
              <motion.div
                key={chip}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 + 0.5, type: 'spring' }}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'var(--bg-color)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '2rem',
                  fontWeight: 500,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {chip}
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Abstract decorative elements */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary-color) 0%, transparent 100%)',
          opacity: 0.1,
          filter: 'blur(40px)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'linear-gradient(45deg, var(--primary-color) 0%, transparent 100%)',
          opacity: 0.1,
          filter: 'blur(60px)',
          zIndex: 0
        }} />
      </div>
      
      {/* Right Content */}
      <div className="auth-content">
        <motion.div 
          className="auth-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
