import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Target, Trophy, Clock, Play, BookOpen, Users, ArrowRight, MessageSquare, Plus, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const MissionControl: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="container" style={{ padding: 'var(--spacing-6) var(--spacing-3)' }}>
      {/* Top Section - Greeting & Stats */}
      <motion.div {...fadeInUp} style={{ marginBottom: 'var(--spacing-8)' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-1)' }}>
          {getGreeting()}, <span className="text-primary">Anuj</span> 👋
        </h1>
        <p className="text-muted" style={{ fontSize: '1.125rem' }}>
          Welcome back. You’re 68% through your React roadmap. Complete one lesson today to maintain your 12-day streak.
        </p>
        
        <div className="grid grid-cols-4 sm:grid-cols-2" style={{ gap: 'var(--spacing-4)', marginTop: 'var(--spacing-6)' }}>
          <div className="card flex items-center gap-3">
            <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)', padding: '0.75rem', borderRadius: '50%' }}>
              <Flame size={24} />
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Learning Streak</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>12 Days</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--success-color)', padding: '0.75rem', borderRadius: '50%' }}>
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>XP Earned</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>2,450 XP</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <div style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary-color)', padding: '0.75rem', borderRadius: '50%' }}>
              <Target size={24} />
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Today's Mission</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>2 / 4</p>
            </div>
          </div>
          <div className="card flex items-center gap-3">
            <div style={{ backgroundColor: 'rgba(107, 114, 128, 0.1)', color: 'var(--secondary-color)', padding: '0.75rem', borderRadius: '50%' }}>
              <Clock size={24} />
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Next Milestone</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>React Hooks</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-1" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-6)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          {/* Continue Learning */}
          <motion.section {...fadeInUp} transition={{ delay: 0.1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Continue Learning</h2>
              <Link to="/roadmap" className="text-primary flex items-center gap-1" style={{ fontWeight: 500 }}>
                View Roadmap <ArrowRight size={16} />
              </Link>
            </div>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-2)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>React Development</h3>
                <span className="text-primary" style={{ fontWeight: 600 }}>68% Complete</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '4px', marginBottom: 'var(--spacing-4)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '68%', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Next up: Understanding useEffect Hook (Est. 45 mins)</p>
                <Link to="/roadmap" className="btn btn-primary">
                  Resume <Play size={16} />
                </Link>
              </div>
            </div>
          </motion.section>

          {/* AI Recommendations */}
          <motion.section {...fadeInUp} transition={{ delay: 0.2 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-4)' }}>Today's AI Recommendations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-1" style={{ gap: 'var(--spacing-3)' }}>
              <div className="card hover-lift cursor-pointer" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div style={{ color: 'var(--primary-color)', marginBottom: 'var(--spacing-2)' }}><Play size={24} /></div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>React Hooks Explained</h4>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>A quick 15-minute primer before you start the next module.</p>
              </div>
              <div className="card hover-lift cursor-pointer" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div style={{ color: 'var(--success-color)', marginBottom: 'var(--spacing-2)' }}><Code size={24} /></div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Practice: Counter App</h4>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Reinforce useState with this mini practice problem.</p>
              </div>
              <div className="card hover-lift cursor-pointer" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div style={{ color: 'var(--warning-color)', marginBottom: 'var(--spacing-2)' }}><BookOpen size={24} /></div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>React Docs: useEffect</h4>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Official documentation recommended for deep dive.</p>
              </div>
              <div className="card hover-lift cursor-pointer" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div style={{ color: 'var(--secondary-color)', marginBottom: 'var(--spacing-2)' }}><Users size={24} /></div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Mentor: Sarah Jenkins</h4>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Expert in React. Available for 1:1 doubt clearing.</p>
              </div>
            </div>
          </motion.section>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          {/* Daily Mission */}
          <motion.section {...fadeInUp} transition={{ delay: 0.3 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-3)' }}>Today's Mission</h2>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
              <div className="flex items-center gap-3">
                <input type="checkbox" checked readOnly style={{ accentColor: 'var(--primary-color)' }} />
                <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>Watch React Components (20m)</span>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" checked readOnly style={{ accentColor: 'var(--primary-color)' }} />
                <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>Solve 3 JS Questions</span>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} />
                <span>Complete Mini Project</span>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} />
                <span>Take AI Quiz</span>
              </div>
              
              <div style={{ marginTop: 'var(--spacing-2)', paddingTop: 'var(--spacing-2)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Reward: +150 XP</span>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>50% Complete</span>
              </div>
            </div>
          </motion.section>

          {/* Upcoming Sessions */}
          <motion.section {...fadeInUp} transition={{ delay: 0.4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Mentor Sessions</h2>
              <button className="btn-icon"><Plus size={18} /></button>
            </div>
            <div className="card">
              <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>TUE</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>24</span>
                </div>
                <div style={{ flex: 1, borderLeft: '2px solid var(--border-color)', paddingLeft: 'var(--spacing-3)' }}>
                  <h4 style={{ fontWeight: 600 }}>Code Review: React Portfolio</h4>
                  <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>with David Chen</p>
                  <p className="text-muted" style={{ fontSize: '0.75rem', marginBottom: 'var(--spacing-2)' }}>10:00 AM - 10:30 AM</p>
                  <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Join Link</button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Community */}
          <motion.section {...fadeInUp} transition={{ delay: 0.5 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-3)' }}>Community Activity</h2>
            <div className="card flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div style={{ backgroundColor: 'var(--border-color)', padding: '0.5rem', borderRadius: '50%' }}>
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>Best state management for 2026?</h4>
                  <p className="text-muted" style={{ fontSize: '0.75rem' }}>14 replies · 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ backgroundColor: 'var(--border-color)', padding: '0.5rem', borderRadius: '50%' }}>
                  <BookOpen size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>Shared: Ultimate TypeScript Cheatsheet</h4>
                  <p className="text-muted" style={{ fontSize: '0.75rem' }}>by @sarah_j · 5 hours ago</p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
      
      {/* Weekly Analytics - Elegant Charts (Mocked) */}
      <motion.section {...fadeInUp} transition={{ delay: 0.6 }} style={{ marginTop: 'var(--spacing-8)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-4)' }}>Weekly Analytics</h2>
        <div className="card">
          <div className="grid grid-cols-4 sm:grid-cols-2" style={{ gap: 'var(--spacing-4)' }}>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-1)' }}>Learning Hours</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>14.5 hrs</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '40px', marginTop: 'var(--spacing-2)' }}>
                <div style={{ width: '12%', height: '30%', backgroundColor: 'var(--border-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '50%', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '40%', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '80%', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '60%', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '2px' }} />
                <div style={{ width: '12%', height: '40%', backgroundColor: 'var(--border-color)', borderRadius: '2px' }} />
              </div>
            </div>
            
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-1)' }}>Quizzes Completed</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>8</p>
              <p className="text-success" style={{ fontSize: '0.75rem', marginTop: 'var(--spacing-1)' }}>+3 from last week</p>
            </div>
            
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-1)' }}>Projects Completed</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>2</p>
              <p className="text-muted" style={{ fontSize: '0.75rem', marginTop: 'var(--spacing-1)' }}>Portfolio, Todo App</p>
            </div>

            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-1)' }}>Avg. Accuracy</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>92%</p>
              <div style={{ height: '4px', backgroundColor: 'var(--border-color)', borderRadius: '2px', marginTop: 'var(--spacing-2)' }}>
                <div style={{ width: '92%', height: '100%', backgroundColor: 'var(--success-color)', borderRadius: '2px' }} />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

    </div>
  );
};

export default MissionControl;
