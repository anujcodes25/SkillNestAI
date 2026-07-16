import { motion } from 'framer-motion';
import { ArrowRight, Play, BookOpen, Users, BrainCircuit, Code, Terminal, Database, Server, Smartphone, Layout, Shield, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const skills = [
    { name: 'React', icon: <Code /> },
    { name: 'Python', icon: <Terminal /> },
    { name: 'Java', icon: <Server /> },
    { name: 'Machine Learning', icon: <BrainCircuit /> },
    { name: 'UI/UX', icon: <Layout /> },
    { name: 'Flutter', icon: <Smartphone /> },
    { name: 'Node.js', icon: <Server /> },
    { name: 'Cyber Security', icon: <Shield /> },
    { name: 'C++', icon: <Code /> },
    { name: 'Data Structures', icon: <Database /> },
  ];

  const features = [
    {
      title: 'AI Learning',
      description: 'Receive personalized learning roadmaps tailored exactly to your goals and pace.',
      icon: <BrainCircuit size={32} className="text-primary" />
    },
    {
      title: 'Mentor Network',
      description: 'Connect with experienced learners and industry professionals to guide your journey.',
      icon: <Users size={32} className="text-primary" />
    },
    {
      title: 'Community Learning',
      description: 'Grow together through collaboration, shared resources, and peer support.',
      icon: <BookOpen size={32} className="text-primary" />
    }
  ];

  const steps = [
    { num: '01', title: 'Create Your Profile', desc: 'Tell us what you want to learn.' },
    { num: '02', title: 'Receive AI Roadmap', desc: 'Get personalized recommendations.' },
    { num: '03', title: 'Learn & Practice', desc: 'Access curated resources.' },
    { num: '04', title: 'Connect with Mentors', desc: 'Collaborate and grow.' }
  ];

  const stats = [
    { label: 'Students Learning', value: '10,000+' },
    { label: 'Mentors', value: '500+' },
    { label: 'Roadmaps Generated', value: '25,000+' },
    { label: 'Resources Shared', value: '100,000+' }
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Frontend Developer',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'SkillNestAI completely transformed how I learn. The AI roadmap gave me exactly what I needed to land my first React job.',
      rating: 5
    },
    {
      name: 'David Chen',
      role: 'Computer Science Student',
      image: 'https://i.pravatar.cc/150?img=11',
      text: 'Having a platform that not only tells you what to learn but connects you with mentors is a game-changer. The community is amazing.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'UI/UX Designer',
      image: 'https://i.pravatar.cc/150?img=5',
      text: 'The UI is stunning and the personalized learning paths keep me motivated. It feels like having a personal tutor 24/7.',
      rating: 5
    }
  ];

  const faqs = [
    {
      question: 'Is SkillNestAI free to use?',
      answer: 'Yes! Our core features including AI roadmaps, free curated resources, and community access are completely free. We also offer premium mentorship options.'
    },
    {
      question: 'How do the AI Learning Paths work?',
      answer: 'Our AI analyzes your current skill level, goals, and learning style to generate a customized step-by-step roadmap with the best available resources on the internet.'
    },
    {
      question: 'Can I become a mentor?',
      answer: 'Absolutely. Once you reach an advanced level in a specific skill or have industry experience, you can apply to become a mentor and help guide other students.'
    },
    {
      question: 'Are the recommended resources paid?',
      answer: 'We prioritize the highest quality free resources (like YouTube playlists, official docs, and open-source projects) to make learning accessible to everyone.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '2rem', backgroundColor: 'var(--border-color)', marginBottom: 'var(--spacing-4)', fontSize: '0.875rem', fontWeight: 500 }}>
              <span style={{ color: 'var(--primary-color)' }}>New</span> AI-Powered Learning Paths
            </div>
            <h1>Master Skills with AI.<br />Learn Together. <span className="text-primary">Grow Smarter.</span></h1>
            <p>SkillNestAI combines AI-powered learning paths, curated free resources, expert mentors, and a collaborative student community into one seamless platform.</p>
            
            <div className="flex justify-center items-center gap-3" style={{ flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn btn-primary">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="btn btn-secondary">
                ✨ Explore as Guest
              </Link>
              <button className="btn btn-ghost">
                <Play size={18} /> Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="section bg-alt" style={{ backgroundColor: 'rgba(var(--text-main-rgb), 0.02)' }}>
        <div className="container">
          <h2 className="section-title">Popular Skills</h2>
          <p className="section-subtitle">Discover learning paths for top industry skills</p>
          
          <div className="grid grid-cols-5 sm:grid-cols-2 md:grid-cols-3" style={{ gap: 'var(--spacing-3)' }}>
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, borderColor: 'var(--primary-color)' }}
                className="card flex items-center gap-3 cursor-pointer"
                style={{ padding: 'var(--spacing-3)', cursor: 'pointer' }}
              >
                <div style={{ color: 'var(--primary-color)' }}>{skill.icon}</div>
                <span style={{ fontWeight: 500 }}>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SkillNestAI */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Why SkillNestAI</h2>
          <p className="section-subtitle">Everything you need to accelerate your learning journey</p>
          
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--spacing-4)' }}>
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                viewport={{ once: true }}
                className="card"
              >
                <div style={{ marginBottom: 'var(--spacing-3)' }}>{feature.icon}</div>
                <h3 style={{ marginBottom: 'var(--spacing-2)', fontSize: '1.25rem' }}>{feature.title}</h3>
                <p className="text-muted">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Your path to mastery in four simple steps</p>
          
          <div className="grid grid-cols-4 sm:grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--spacing-4)' }}>
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{ position: 'relative' }}
              >
                <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--border-color)', marginBottom: 'var(--spacing-2)', lineHeight: 1 }}>
                  {step.num}
                </div>
                <h4 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-1)' }}>{step.title}</h4>
                <p className="text-muted">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-hover))', color: 'white' }}>
            <div className="grid grid-cols-4 sm:grid-cols-2" style={{ gap: 'var(--spacing-4)', textAlign: 'center' }}>
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-1)' }}>
                    {stat.value}
                  </div>
                  <div style={{ opacity: 0.8, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-alt" style={{ backgroundColor: 'rgba(var(--text-main-rgb), 0.02)' }}>
        <div className="container">
          <h2 className="section-title">What Our Students Say</h2>
          <p className="section-subtitle">Join thousands of learners accelerating their careers</p>
          
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--spacing-4)' }}>
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="card flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4" style={{ marginBottom: 'var(--spacing-2)' }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="var(--warning-color)" color="var(--warning-color)" />
                    ))}
                  </div>
                  <p style={{ fontSize: '1rem', lineHeight: 1.6, marginBottom: 'var(--spacing-4)' }}>"{testimonial.text}"</p>
                </div>
                <div className="flex items-center gap-3">
                  <img src={testimonial.image} alt={testimonial.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                  <div>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>{testimonial.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about SkillNestAI</p>
          
          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ padding: 'var(--spacing-3)', cursor: 'pointer', transition: 'all 0.3s' }}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="flex justify-between items-center">
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{faq.question}</h3>
                  <button className="btn-icon" style={{ padding: 0 }}>
                    {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>
                {openFaq === idx && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ marginTop: 'var(--spacing-2)', color: 'var(--text-muted)' }}
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
