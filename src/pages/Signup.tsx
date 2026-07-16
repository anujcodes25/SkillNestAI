import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const Signup = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  
  const calculateStrength = (pass: string) => {
    let strength = 0;
    if (pass.length > 5) strength += 1;
    if (pass.length > 7) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    return Math.min(strength, 4); // Max strength 4
  };

  const strength = calculateStrength(password);
  
  const getStrengthColor = () => {
    if (password.length === 0) return 'var(--border-color)';
    switch (strength) {
      case 0:
      case 1: return 'var(--danger-color)';
      case 2: return 'var(--warning-color)';
      case 3: return 'var(--primary-color)';
      case 4: return 'var(--success-color)';
      default: return 'var(--border-color)';
    }
  };

  return (
    <AuthLayout>
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-6)' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-1)' }}>Create Account</h1>
        <p className="text-muted">Join the SkillNestAI community.</p>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: 'var(--spacing-6)', justifyContent: 'center' }}>
        <div style={{ height: '4px', width: '40px', borderRadius: '2px', backgroundColor: step >= 1 ? 'var(--primary-color)' : 'var(--border-color)', transition: 'background-color 0.3s' }}></div>
        <div style={{ height: '4px', width: '40px', borderRadius: '2px', backgroundColor: step >= 2 ? 'var(--primary-color)' : 'var(--border-color)', transition: 'background-color 0.3s' }}></div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        
        {step === 1 && (
          <div className="step-1" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <div className="floating-label-group">
              <input type="text" id="name" className="floating-input" placeholder=" " required />
              <label htmlFor="name" className="floating-label">Full Name</label>
            </div>

            <div className="floating-label-group">
              <input type="email" id="email" className="floating-input" placeholder=" " required />
              <label htmlFor="email" className="floating-label">Email Address</label>
            </div>

            <div className="floating-label-group" style={{ marginBottom: 0 }}>
              <input 
                type={showPassword ? 'text' : 'password'} 
                id="password" 
                className="floating-input" 
                placeholder=" " 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="password" className="floating-label">Password</label>
              <button type="button" className="btn-icon" style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)' }} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            {/* Password Strength Meter */}
            <div style={{ display: 'flex', gap: '4px', marginTop: '-0.5rem', marginBottom: 'var(--spacing-2)' }}>
              {[1, 2, 3, 4].map((level) => (
                <div 
                  key={level} 
                  style={{ 
                    height: '4px', 
                    flex: 1, 
                    borderRadius: '2px', 
                    backgroundColor: password.length > 0 && strength >= level ? getStrengthColor() : 'var(--border-color)',
                    transition: 'background-color 0.3s ease'
                  }}
                />
              ))}
            </div>

            <div className="floating-label-group">
              <input type={showConfirmPassword ? 'text' : 'password'} id="confirmPassword" className="floating-input" placeholder=" " required />
              <label htmlFor="confirmPassword" className="floating-label">Confirm Password</label>
              <button type="button" className="btn-icon" style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)' }} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button type="button" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setStep(2)}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="step-2" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <div className="floating-label-group">
              <input type="text" id="college" className="floating-input" placeholder=" " required />
              <label htmlFor="college" className="floating-label">College / University</label>
            </div>

            <div className="floating-label-group">
              <input type="text" id="branch" className="floating-input" placeholder=" " required />
              <label htmlFor="branch" className="floating-label">Branch / Major</label>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)' }}>
              <div className="floating-label-group">
                <select id="year" className="floating-input" required style={{ appearance: 'none' }}>
                  <option value="" disabled selected hidden></option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="5">Graduated</option>
                </select>
                <label htmlFor="year" className="floating-label">Academic Year</label>
              </div>

              <div className="floating-label-group">
                <input type="text" id="country" className="floating-input" placeholder=" " required />
                <label htmlFor="country" className="floating-label">Country</label>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)} style={{ padding: '0.75rem' }}>
                <ArrowLeft size={18} />
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                Create Account
              </button>
            </div>
          </div>
        )}

        <div style={{ position: 'relative', textAlign: 'center', margin: 'var(--spacing-2) 0' }}>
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
        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Login</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
