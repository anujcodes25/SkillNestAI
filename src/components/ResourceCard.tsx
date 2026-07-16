import React from 'react';
import { Bookmark, Share2, ExternalLink, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export interface ResourceCardProps {
  title: string;
  type: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  creator: string;
  rating: number;
  thumbnailUrl: string;
  language: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, type, difficulty, duration, creator, rating, thumbnailUrl, language }) => {
  return (
    <motion.div 
      className="card hover-lift"
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
      style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}
    >
      <div style={{ height: '140px', width: '100%', position: 'relative' }}>
        <img src={thumbnailUrl} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.7)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
          {duration}
        </div>
      </div>
      
      <div style={{ padding: 'var(--spacing-3)', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-2)' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-color)', textTransform: 'uppercase' }}>{type}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.875rem', fontWeight: 600 }}>
            <Star size={14} fill="var(--warning-color)" color="var(--warning-color)" /> {rating}
          </div>
        </div>
        
        <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--spacing-1)', lineHeight: 1.4 }}>{title}</h4>
        <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-3)' }}>by {creator}</p>
        
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)', marginTop: 'auto' }}>
          <span style={{ fontSize: '0.75rem', padding: '2px 8px', backgroundColor: 'var(--border-color)', borderRadius: '12px' }}>{difficulty}</span>
          <span style={{ fontSize: '0.75rem', padding: '2px 8px', backgroundColor: 'var(--border-color)', borderRadius: '12px' }}>{language}</span>
        </div>
        
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--spacing-3)' }}>
          <button className="btn btn-primary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>
            Open <ExternalLink size={14} />
          </button>
          <button className="btn-icon" style={{ backgroundColor: 'var(--border-color)' }}>
            <Bookmark size={16} />
          </button>
          <button className="btn-icon" style={{ backgroundColor: 'var(--border-color)' }}>
            <Share2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ResourceCard;
