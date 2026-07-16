import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

const GuestBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, height: 0, padding: 0 }}
        style={{
          backgroundColor: 'rgba(37, 99, 235, 0.05)',
          borderBottom: '1px solid var(--border-color)',
          padding: 'var(--spacing-2) 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
            <Sparkles size={18} className="text-primary" />
            <span style={{ fontSize: '0.875rem' }}>
              You're exploring as a guest. <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: 500 }}>Create an account</Link> to save your progress, chat with mentors, and earn XP.
            </span>
          </div>
          <button 
            onClick={() => setIsVisible(false)} 
            className="btn-icon" 
            style={{ padding: '0.25rem' }}
            aria-label="Close banner"
          >
            <X size={16} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GuestBanner;
