import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout>
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-6)' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-1)' }}>Welcome Back 👋</h1>
        <p className="text-muted">Enter your details to access your account.</p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        
        <div className="floating-label-group">
          <input 
            type="email" 
            id="email"
            className="floating-input" 
            placeholder=" "
            required 
          />
          <label htmlFor="email" className="floating-label">Email Address</label>
        </div>

        <div className="floating-label-group" style={{ marginBottom: 'var(--spacing-1)' }}>
          <input 
            type={showPassword ? 'text' : 'password'}
            id="password" 
            className="floating-input" 
            placeholder=" "
            required 
          />
          <label htmlFor="password" className="floating-label">Password</label>
          <button 
            type="button"
            className="btn-icon" 
            style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)' }}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="flex justify-between items-center" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-2)' }}>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} />
            <span>Remember Me</span>
          </label>
          <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 500 }}>Forgot Password?</a>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Login
        </button>

        <div style={{ position: 'relative', textAlign: 'center', margin: 'var(--spacing-4) 0' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: 'var(--border-color)', zIndex: 0 }}></div>
          <span style={{ backgroundColor: 'var(--card-bg)', padding: '0 1rem', position: 'relative', zIndex: 1, color: 'var(--text-muted)', fontSize: '0.875rem' }}>or</span>
        </div>

        <div className="flex gap-3" style={{ flexDirection: 'column' }}>
          <button type="button" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" style={{ width: '18px', height: '18px', marginRight: '8px' }} />
            Continue with Google
          </button>
          
          <button type="button" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            Continue with GitHub
          </button>

          <Link to="/explore" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--spacing-2)' }}>
            ✨ Explore as Guest
          </Link>
        </div>
      </form>

      <p style={{ textAlign: 'center', marginTop: 'var(--spacing-6)', fontSize: '0.875rem' }}>
        Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Create Account</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
