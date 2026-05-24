import { useState, useEffect } from 'react';
import myImage from './assets/unnamed.jpg';
import cert1 from "./assets/cert1.png";
import cert2 from "./assets/cert2.png";
import cert3 from "./assets/cert3.png";
import cert4 from "./assets/cert4.png";
import cert5 from "./assets/cert5.png";
import './App.css';
import { supabase } from './lib/supabase';

const Icons = {
  github: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  twitter: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>,
  email: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  location: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  code: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  design: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/></svg>,
  mobile: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  sparkles: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3L14 8L19 9L15 13L16 18L12 15.5L8 18L9 13L5 9L10 8L12 3Z"/></svg>,
  arrowRight: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  download: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  certificate: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16v16H4V4z"/><path d="M9 9h6M9 13h6M9 17h4"/><path d="M15 4v6l2-2 2 2V4z"/></svg>,
  imagePlaceholder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="2" y="2" width="20" height="20" rx="2.18"/><circle cx="8.5" cy="8.5" r="2.5"/><path d="M21 15l-5-4-3 3-4-4-5 6"/></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  arrowUp: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>,
  resume: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  print: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9V3h12v6"/><path d="M6 21h12v-6H6z"/><path d="M18 9H6a2 2 0 0 0-2 2v6h4"/><path d="M20 13v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"/><circle cx="17" cy="12" r="0.5" fill="currentColor"/></svg>,
};

function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedCert, setSelectedCert] = useState<null | {
    title: string;
    desc: string;
    tags: string[];
    imageUrl: string;
  }>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCert]);

  // Close mobile menu when window is resized to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const openResume = () => {
    window.open('/resume.html', '_blank');
  };

  const openCertificate = (cert: typeof certificates[0]) => {
    setSelectedCert(cert);
  };

  const closeCertificate = () => {
    setSelectedCert(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }
        ]);

      if (error) throw error;

      setSubmitStatus({
        type: 'success',
        message: `Thank you ${formData.name}! I'll get back to you soon.`
      });
      
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus({ type: null, message: '' });
      }, 5000);
      
    } catch (error) {
      console.error('Error saving message:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Oops! Something went wrong. Please try again later.'
      });
      
      setTimeout(() => {
        setSubmitStatus({ type: null, message: '' });
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Navigation */}
      <nav className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          <button className="logo-btn" onClick={() => scrollToSection('home')}>
            <span className="logo-text">JV</span>
          </button>
          
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {Icons.menu}
          </button>
          
          <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            {['home', 'about', 'certificates', 'skills', 'contact'].map((item) => (
              <button
                key={item}
                className={`nav-link ${activeNav === item ? 'active' : ''}`}
                onClick={() => scrollToSection(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
            <button className="nav-link resume-nav-btn" onClick={openResume}>
              Resume
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content fade-in-up">
              <div className="badge">
                {Icons.sparkles}
                <span>Available for work</span>
              </div>
              <h1 className="hero-title">
                Crafting digital<br />
                <span className="gradient-text">experiences</span><br />
                that matter
              </h1>
              <p className="hero-text">
                I'm Jann Norfil P. Visitacion, a front-end architect specializing in building exceptional
                digital experiences with React, TypeScript, and modern web technologies.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => scrollToSection('contact')}>
                  Get in touch {Icons.arrowRight}
                </button>
                <button className="btn-secondary" onClick={openResume}>
                  {Icons.resume} My Resume
                </button>
              </div>
            </div>
            <div className="hero-visual fade-in-up">
              <div className="floating-shape shape-1"></div>
              <div className="floating-shape shape-2"></div>  
              <div className="floating-shape shape-3"></div>
              <div className="profile-ring">
                <div className="profile-inner">
                  <img 
                    src={myImage} 
                    alt="Profile" 
                    className="profile-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="section-header fade-in-up">
            <h2>About me</h2>
            <p>Get to know the person behind the code</p>
          </div>
          <div className="about-grid">
            <div className="about-content fade-in-up">
              <h3>Who am I?</h3>
              <p>
                I'm Jann Norfil P. Visitacion, a passionate front-end developer based in Maslog, Sibulan, Negros Oriental. 
                I thrive on turning complex problems into elegant, intuitive digital solutions. My journey in tech started 
                with a curiosity for how things work, and that curiosity has evolved into a career dedicated to crafting 
                exceptional user experiences.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                or mentoring aspiring developers. I believe in continuous learning and pushing the boundaries of what's 
                possible on the web.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat">
                  <span className="stat-number">10+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
              </div>
            </div>
            <div className="about-highlights fade-in-up">
              <div className="highlight-card">
                <div className="highlight-icon">🎯</div>
                <h4>Mission</h4>
                <p>To build accessible, performant web applications that make a positive impact on users' lives.</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">💡</div>
                <h4>Philosophy</h4>
                <p>Write clean code, embrace minimalism, and always prioritize the user experience.</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">🚀</div>
                <h4>Goal</h4>
                <p>Continuously grow as a developer and contribute to meaningful projects that challenge my skills.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="section work-section">
        <div className="container">
          <div className="section-header fade-in-up">
            <h2>Certificates</h2>
            <p>Professional certifications and achievements</p>
          </div>
          <div className="work-grid">
            {certificates.map((cert, idx) => (
              <div key={idx} className={`work-card fade-in-up`} style={{animationDelay: `${idx * 0.1}s`}}>
                <div className="cert-img-container">
                  {cert.imageUrl ? (
                    <img src={cert.imageUrl} alt={cert.title} className="cert-image" />
                  ) : (
                    <div className="cert-placeholder">
                      {Icons.imagePlaceholder}
                      <span>Paste certificate image here</span>
                    </div>
                  )}
                  <div className="work-overlay">
                    <button className="view-project" onClick={() => openCertificate(cert)}>
                      View certificate
                    </button>
                  </div>
                </div>
                <div className="work-info">
                  <div className="work-tags">
                    {cert.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="modal-overlay" onClick={closeCertificate}>
          <div className="modal-content maximized-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeCertificate}>
              {Icons.close}
            </button>
            <div className="modal-image-container maximized-image-container">
              <img src={selectedCert.imageUrl} alt={selectedCert.title} className="modal-image maximized-image" />
            </div>
            <div className="modal-info">
              <h3>{selectedCert.title}</h3>
              <p>{selectedCert.desc}</p>
              <div className="modal-tags">
                {selectedCert.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <div className="section-header fade-in-up">
            <h2>Expertise & tools</h2>
            <p>Technologies I work with daily</p>
          </div>
          <div className="skills-grid">
            <div className="skills-category fade-in-up">
              <div className="category-icon">{Icons.code}</div>
              <h3>Frontend</h3>
              <ul>
                <li>
                  React / Next.js
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '90%' }}></div>
                    <span className="skill-percentage">90%</span>
                  </div>
                </li>
                <li>
                  TypeScript
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '85%' }}></div>
                    <span className="skill-percentage">85%</span>
                  </div>
                </li>
                <li>
                  Tailwind / CSS-in-JS
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '88%' }}></div>
                    <span className="skill-percentage">88%</span>
                  </div>
                </li>
                <li>
                  State management
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '82%' }}></div>
                    <span className="skill-percentage">82%</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="skills-category fade-in-up">
              <div className="category-icon">{Icons.design}</div>
              <h3>Design</h3>
              <ul>
                <li>
                  Figma
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '85%' }}></div>
                    <span className="skill-percentage">85%</span>
                  </div>
                </li>
                <li>
                  Adobe XD
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '75%' }}></div>
                    <span className="skill-percentage">75%</span>
                  </div>
                </li>
                <li>
                  UI/UX principles
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '80%' }}></div>
                    <span className="skill-percentage">80%</span>
                  </div>
                </li>
                <li>
                  Design systems
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '78%' }}></div>
                    <span className="skill-percentage">78%</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="skills-category fade-in-up">
              <div className="category-icon">{Icons.mobile}</div>
              <h3>Mobile</h3>
              <ul>
                <li>
                  React Native
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '85%' }}></div>
                    <span className="skill-percentage">85%</span>
                  </div>
                </li>
                <li>
                  Expo
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '80%' }}></div>
                    <span className="skill-percentage">80%</span>
                  </div>
                </li>
                <li>
                  Cross-platform
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '82%' }}></div>
                    <span className="skill-percentage">82%</span>
                  </div>
                </li>
                <li>
                  App Store deploy
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '70%' }}></div>
                    <span className="skill-percentage">70%</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-card fade-in-up">
            <div className="contact-left">
              <h2>Let's work together</h2>
              <p>I'm always excited to collaborate on interesting projects. Whether you have a question or just want to say hi, I'll get back to you as soon as possible.</p>
              <div className="contact-info">
                <div className="contact-item">
                  {Icons.email}
                  <a href="mailto:jpvisitacion.student@asiancollege.edu.ph">jpvisitacion.student@asiancollege.edu.ph</a>
                </div>
                <div className="contact-item">
                  {Icons.location}
                  <span>Maslog, Sibulan, NegOr</span>
                </div>
              </div>
              <div className="social-links">
                <a href="https://github.com/BigTwoToys" target="_blank" rel="noopener noreferrer" className="social-icon">{Icons.github}</a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">{Icons.linkedin}</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">{Icons.twitter}</a>
              </div>
            </div>
            <div className="contact-right">
              <form className="contact-form" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
                <textarea 
                  name="message"
                  rows={4} 
                  placeholder="Your message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                ></textarea>
                
                {submitStatus.type && (
                  <div className={`status-message ${submitStatus.type}`}>
                    {submitStatus.message}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  className="btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Sending... </>
                  ) : (
                    <>Send message {Icons.arrowRight}</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 Jann Norfil Visitacion — Built with React & TypeScript</p>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          {Icons.arrowUp}
        </button>
      )}
    </>
  );
}

const certificates = [
  {
    title: "Introduction to CSS",
    desc: "Verified proficiency in responsive CSS layout, visual design systems, and modern styling techniques for polished web interfaces.",
    tags: ["Responsive Design", "Flexbox & Grid", "Visual Styling"],
    imageUrl: cert1,
  },
  {
    title: "Installing and Configuraring Computer System",
    desc: "Practical certification in hardware setup, OS installation, and system configuration to ensure stable, high-performing desktop environments.",
    tags: ["Hardware Setup", "OS Installation", "System Optimization"],
    imageUrl: cert2,
  },
  {
    title: "Setting Up Computer Networks",
    desc: "Hands-on certification focused on network architecture, router and switch configuration, and secure connectivity for reliable IT infrastructure.",
    tags: ["Network Architecture", "Router Configuration", "Security"],
    imageUrl: cert3,
  },
  {
    title: "Setting Up Computer Servers",
    desc: "Professional certification in server deployment, service configuration, and maintenance for scalable, production-ready system infrastructure.",
    tags: ["Server Deployment", "Service Configuration"],
    imageUrl: cert4,
  },
  {
    title: "Maintaining Computer Systems and Networks",
    desc: "Comprehensive certification in ongoing system maintenance, network monitoring, and security updates to support reliable IT operations.",
    tags: ["System Maintenance", "Network Monitoring", "Security Patching"],
    imageUrl: cert5,
  },
];

export default App;