import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Bell, User, Menu, X, Sun } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UniversalSearch from './UniversalSearch';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Roadmaps', path: '/roadmaps' },
    { name: 'Mentors', path: '/mentors' },
    { name: 'Community', path: '/community' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Logo */}
        <Link to="/" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
          SkillNestAI
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links" style={{ display: 'none' }} >
          {/* We'll use CSS to show this on desktop */}
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="nav-link">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="nav-actions">
          <UniversalSearch />
          
          <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button aria-label="Notifications" style={{ display: 'none' }} className="md-flex btn-icon">
            <Bell size={20} />
          </button>
          
          <Link to="/login" aria-label="Profile" style={{ display: 'none' }} className="md-flex btn-icon">
            <User size={20} />
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button className="btn-icon mobile-only" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="mobile-menu"
          >
            <div className="mobile-menu-header">
              <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>SkillNestAI</span>
              <button className="btn-icon" onClick={() => setMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="mobile-menu-links">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mobile-menu-divider"></div>
              <Link to="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Login / Signup
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Some inline styles for Navbar specifics since we use vanilla CSS and want to avoid cluttering index.css if it's component specific, 
          though it's better to put it in index.css. I will update index.css next to add these specific classes. */}
    </nav>
  );
};

export default Navbar;
