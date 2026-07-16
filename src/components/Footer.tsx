import { Link } from 'react-router-dom';
import { Mail, Globe, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', padding: 'var(--spacing-12) 0 var(--spacing-6)', marginTop: 'auto' }}>
      <div className="container">
        <div className="grid grid-cols-4 sm:grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--spacing-8)', marginBottom: 'var(--spacing-8)' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: 'var(--spacing-3)' }}>
              SkillNestAI
            </div>
            <p className="text-muted" style={{ marginBottom: 'var(--spacing-4)' }}>
              Learn Together. Grow Smarter.
            </p>
            <div className="flex gap-2">
              <a href="#" className="btn-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="#" className="btn-icon"><MessageSquare size={20} /></a>
              <a href="#" className="btn-icon"><Globe size={20} /></a>
              <a href="#" className="btn-icon"><Mail size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 style={{ marginBottom: 'var(--spacing-3)' }}>Product</h4>
            <ul className="flex flex-col gap-2 text-muted">
              <li><Link to="/explore">Explore</Link></li>
              <li><Link to="/roadmaps">Roadmaps</Link></li>
              <li><Link to="/mentors">Mentors</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: 'var(--spacing-3)' }}>Company</h4>
            <ul className="flex flex-col gap-2 text-muted">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: 'var(--spacing-3)' }}>Legal</h4>
            <ul className="flex flex-col gap-2 text-muted">
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 'var(--spacing-6)', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>&copy; {new Date().getFullYear()} SkillNestAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
