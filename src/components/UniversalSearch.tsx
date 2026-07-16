import React, { useState } from 'react';
import { Search as SearchIcon, X, BookOpen, Code, Users, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UniversalSearch: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const suggestions = [
    { type: 'skill', label: 'React Hooks', icon: <Code size={16} /> },
    { type: 'resource', label: 'Official React Documentation', icon: <BookOpen size={16} /> },
    { type: 'mentor', label: 'Sarah Jenkins (Frontend Expert)', icon: <Users size={16} /> },
    { type: 'note', label: 'My useEffect Notes', icon: <FileText size={16} /> },
  ];

  return (
    <div style={{ position: 'relative' }}>
      <button 
        className="btn-icon" 
        onClick={() => setIsOpen(true)}
        aria-label="Universal Search"
      >
        <SearchIcon size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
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
              zIndex: 100,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingTop: '10vh'
            }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              style={{ 
                backgroundColor: 'var(--card-bg)', 
                width: '100%', 
                maxWidth: '600px', 
                borderRadius: 'var(--radius-card)',
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden'
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <SearchIcon size={20} className="text-muted" style={{ marginRight: '0.75rem' }} />
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills, mentors, resources, projects..." 
                  style={{ 
                    flex: 1, 
                    border: 'none', 
                    outline: 'none', 
                    background: 'transparent',
                    fontSize: '1.125rem',
                    color: 'var(--text-main)'
                  }}
                  autoFocus
                />
                <button className="btn-icon" onClick={() => setIsOpen(false)}><X size={20} /></button>
              </div>
              
              <div style={{ padding: '0.5rem' }}>
                {query ? (
                  <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Searching for "{query}"...
                  </div>
                ) : (
                  <>
                    <p style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Suggested</p>
                    {suggestions.map((s, i) => (
                      <div 
                        key={i} 
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.75rem',
                          padding: '0.75rem 1rem', 
                          cursor: 'pointer',
                          borderRadius: '8px',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--border-color)')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                      >
                        <div style={{ color: 'var(--primary-color)' }}>{s.icon}</div>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UniversalSearch;
