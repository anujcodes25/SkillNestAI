import React from 'react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="empty-state card flex flex-col items-center justify-center text-center py-12"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--spacing-10) var(--spacing-4)',
        minHeight: '300px'
      }}
    >
      <div 
        style={{ 
          color: 'var(--primary-color)',
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          padding: 'var(--spacing-3)',
          borderRadius: '50%',
          marginBottom: 'var(--spacing-4)'
        }}
      >
        {icon}
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-1)' }}>{title}</h3>
      <p className="text-muted" style={{ maxWidth: '400px', marginBottom: 'var(--spacing-4)' }}>
        {description}
      </p>
      {action && <div>{action}</div>}
    </motion.div>
  );
};

export default EmptyState;
