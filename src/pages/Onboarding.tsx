import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Search as SearchIcon, Check, BrainCircuit } from 'lucide-react';

const SKILLS = ['React', 'Python', 'Flutter', 'Java', 'AI', 'Node.js', 'Cyber Security', 'C++', 'Data Science', 'UI/UX', 'Machine Learning'];

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [skillsToLearn, setSkillsToLearn] = useState<string[]>([]);
  const [skillsToTeach, setSkillsToTeach] = useState<string[]>([]);
  const [preferences, setPreferences] = useState({
    language: 'English',
    style: 'Mixed',
    experience: 'Beginner',
    goal: '5 Hours'
  });
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSkill = (skill: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (list.includes(skill)) {
      setList(list.filter(s => s !== skill));
    } else {
      setList([...list, skill]);
    }
  };

  useEffect(() => {
    if (step === 5) {
      const timer = setTimeout(() => {
        navigate('/dashboard');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  const renderStepProgress = () => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-6)' }}>
      <span className="text-muted" style={{ fontSize: '0.875rem' }}>Step {step} of 5</span>
      <div style={{ display: 'flex', gap: '4px' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i} 
            style={{ 
              width: '24px', 
              height: '6px', 
              borderRadius: '3px', 
              backgroundColor: i <= step ? 'var(--primary-color)' : 'var(--border-color)',
              transition: 'background-color 0.3s ease'
            }} 
          />
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: 'var(--spacing-4)' }}>
      {step < 5 && renderStepProgress()}
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        <AnimatePresence mode="wait">
          
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ display: 'inline-flex', backgroundColor: 'rgba(37, 99, 235, 0.1)', padding: 'var(--spacing-4)', borderRadius: '50%', color: 'var(--primary-color)', marginBottom: 'var(--spacing-4)' }}>
                <Sparkles size={48} />
              </div>
              <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-2)' }}>Welcome to SkillNestAI 👋</h1>
              <p className="text-muted" style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-6)' }}>Let's personalize your learning experience.</p>
              
              <div style={{ display: 'flex', gap: 'var(--spacing-3)', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Skip</button>
                <button className="btn btn-primary" onClick={() => setStep(2)}>
                  Get Started <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ width: '100%' }}
            >
              <h2 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-1)', textAlign: 'center' }}>What do you want to learn?</h2>
              <p className="text-muted" style={{ textAlign: 'center', marginBottom: 'var(--spacing-4)' }}>Select multiple skills to build your personalized roadmap.</p>
              
              <div className="input-group" style={{ position: 'relative', marginBottom: 'var(--spacing-4)' }}>
                <SearchIcon size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ paddingLeft: '2.75rem' }} 
                  placeholder="Search skills..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-6)' }}>
                {SKILLS.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill, skillsToLearn, setSkillsToLearn)}
                    className={`btn ${skillsToLearn.includes(skill) ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ borderRadius: '2rem', padding: '0.5rem 1rem' }}
                  >
                    {skill} {skillsToLearn.includes(skill) && <Check size={16} />}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-primary" onClick={() => { setStep(3); setSearchQuery(''); }} disabled={skillsToLearn.length === 0}>
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ width: '100%' }}
            >
              <h2 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-1)', textAlign: 'center' }}>What can you teach?</h2>
              <p className="text-muted" style={{ textAlign: 'center', marginBottom: 'var(--spacing-4)' }}>Share your expertise with the community.</p>
              
              <div className="input-group" style={{ position: 'relative', marginBottom: 'var(--spacing-4)' }}>
                <SearchIcon size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ paddingLeft: '2.75rem' }} 
                  placeholder="Search skills..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-6)' }}>
                {SKILLS.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill, skillsToTeach, setSkillsToTeach)}
                    className={`btn ${skillsToTeach.includes(skill) ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ borderRadius: '2rem', padding: '0.5rem 1rem' }}
                  >
                    {skill} {skillsToTeach.includes(skill) && <Check size={16} />}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
                <button className="btn btn-primary" onClick={() => setStep(4)}>
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ width: '100%' }}
            >
              <h2 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-4)', textAlign: 'center' }}>Learning Preferences</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-6)' }}>
                <div>
                  <label className="input-label" style={{ marginBottom: 'var(--spacing-2)', display: 'block' }}>Experience Level</label>
                  <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                    {['Beginner', 'Intermediate', 'Advanced'].map(lvl => (
                      <button 
                        key={lvl} 
                        className={`btn ${preferences.experience === lvl ? 'btn-primary' : 'btn-secondary'}`} 
                        onClick={() => setPreferences({...preferences, experience: lvl})}
                        style={{ flex: 1 }}
                      >{lvl}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="input-label" style={{ marginBottom: 'var(--spacing-2)', display: 'block' }}>Learning Style</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
                    {['Video First', 'Reading', 'Practice', 'Mixed'].map(style => (
                      <button 
                        key={style} 
                        className={`btn ${preferences.style === style ? 'btn-primary' : 'btn-secondary'}`} 
                        onClick={() => setPreferences({...preferences, style})}
                      >{style}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="input-label" style={{ marginBottom: 'var(--spacing-2)', display: 'block' }}>Weekly Goal</label>
                  <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                    {['2 Hours', '5 Hours', '10 Hours', 'Custom'].map(goal => (
                      <button 
                        key={goal} 
                        className={`btn ${preferences.goal === goal ? 'btn-primary' : 'btn-secondary'}`} 
                        onClick={() => setPreferences({...preferences, goal})}
                        style={{ flex: 1 }}
                      >{goal}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button className="btn btn-ghost" onClick={() => setStep(3)}>Back</button>
                <button className="btn btn-primary" onClick={() => setStep(5)}>
                  Finish <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center' }}
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                style={{ display: 'inline-block', color: 'var(--primary-color)', marginBottom: 'var(--spacing-4)' }}
              >
                <BrainCircuit size={64} />
              </motion.div>
              
              <h2 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-4)' }}>Creating Your Personalized Learning Universe...</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', textAlign: 'left', maxWidth: '300px', margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="flex items-center gap-2">
                  <Check size={20} className="text-primary" /> <span>Understanding Your Goals</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }} className="flex items-center gap-2">
                  <Check size={20} className="text-primary" /> <span>Finding Mentors</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.9 }} className="flex items-center gap-2">
                  <Check size={20} className="text-primary" /> <span>Building Roadmap</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.6 }} className="flex items-center gap-2">
                  <Check size={20} className="text-primary" /> <span>Ranking Resources</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 3.3 }} className="flex items-center gap-2">
                  <Check size={20} className="text-primary" /> <span>Preparing Mission Control</span>
                </motion.div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;
