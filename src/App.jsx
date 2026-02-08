import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Globe, ChevronDown, Phone, MapPin, Award, Briefcase, Youtube } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: "CampusTech Store",
      subtitle: "Full-Stack E-Commerce Platform",
      description: "A production-ready e-commerce web application with complete user authentication, shopping cart, checkout flow, and admin dashboard. Built with MERN stack following enterprise-level architecture patterns.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Docker", "JWT", "Multer", "bcrypt"],
      features: [
        "RESTful API with 15+ endpoints for complete e-commerce operations",
        "JWT authentication with secure password hashing and role-based access control",
        "Real-time inventory management with atomic operations to prevent race conditions",
        "Persistent shopping cart supporting both guest users (localStorage) and authenticated users (MongoDB)",
        "Admin dashboard with sales analytics, user management, and inventory control",
        "File upload system for product images with validation and size limits",
        "Docker containerized deployment for consistent environments"
      ],
      highlights: {
        architecture: "MVC pattern with DAO layer for clean separation of concerns",
        challenge: "Implemented cart synchronization between guest and logged-in states with automatic merge on login",
        performance: "Designed atomic database operations to handle concurrent inventory updates safely",
        security: "JWT tokens, bcrypt password hashing, protected routes, input validation"
      },
      github: "https://github.com/manav154/campustech-store",
      demo: null,
      tags: ["Full-Stack", "E-Commerce", "REST API", "Authentication"],
      course: "EECS 4413 - Building E-Business Systems"
    },
    {
      title: "TaskFlow",
      subtitle: "Real-Time Collaborative Project Management Platform",
      description: "A sophisticated project management platform with WebSocket-powered real-time updates, supporting multiple teams and projects simultaneously. Features live collaboration, task assignments, team communication, and analytics dashboard.",
      tech: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express", "PostgreSQL", "Socket.io", "Redis", "Bull", "Docker"],
      features: [
        "Real-time collaboration with WebSocket connections (Socket.io) for instant updates across all users",
        "Kanban boards with drag-and-drop functionality and Gantt chart timeline visualization",
        "Advanced state management using Redux Toolkit for global state and React Query for server state",
        "PostgreSQL database with normalized schema supporting teams, projects, tasks, and comments",
        "Redis caching layer for session management and pub/sub for scaling WebSocket connections",
        "Background job processing with Bull queue for email notifications and automated tasks",
        "Role-based permissions (Owner, Admin, Member, Viewer) with team collaboration features",
        "Analytics dashboard with project insights, sprint tracking, and time tracking"
      ],
      highlights: {
        architecture: "Event-driven microservices architecture with WebSocket rooms for team isolation",
        realtime: "Implemented Operational Transformation (OT) algorithm for conflict resolution in simultaneous edits",
        stateManagement: "Complex state with Redux Toolkit + React Query, optimistic updates with rollback on failure",
        scaling: "Redis pub/sub enables horizontal scaling across multiple server instances",
        security: "JWT access tokens (15min) + refresh tokens (7 days), HTTP-only cookies, rate limiting (100 req/15min)"
      },
      github: "https://github.com/manav154/taskflow",
      demo: null,
      tags: ["Real-Time", "WebSockets", "TypeScript", "Microservices"],
      metrics: {
        "API Response": "<200ms average",
        "WebSocket Latency": "<50ms",
        "Concurrent Users": "100+ supported",
        "Database Queries": "<10ms with indexes"
      }
    },
    {
      title: "DataInsight Pro",
      subtitle: "Interactive Data Analytics & ML Dashboard",
      description: "A comprehensive data visualization and analytics platform that democratizes data analysis. Users can upload datasets, perform automated exploratory data analysis, create interactive visualizations, and generate insights using statistical analysis and machine learning models.",
      tech: ["React", "TypeScript", "Python", "FastAPI", "Pandas", "Scikit-learn", "D3.js", "PostgreSQL", "Redis", "Celery", "Docker", "Kubernetes"],
      features: [
        "Data upload supporting CSV, Excel, JSON, Parquet files up to 500MB with automatic type detection",
        "Automated exploratory data analysis: summary statistics, correlation matrix, outlier detection, missing value analysis",
        "15+ interactive visualizations (bar, line, scatter, heatmap, box plot, violin plot) with drag-and-drop interface",
        "Machine learning models: linear regression, time series forecasting (ARIMA), clustering (K-means, DBSCAN), classification (Random Forest)",
        "SQL query interface with syntax highlighting, auto-completion, and query history",
        "Customizable dashboards with drag-and-drop widgets and shareable view-only links",
        "Background processing with Celery workers for handling large datasets without blocking UI",
        "Microservices architecture with separate services for API, data processing, file storage, and caching"
      ],
      highlights: {
        dataProcessing: "Chunked uploads with streaming processing handle 500MB files in <30 seconds, 50% size reduction with Parquet",
        mlPipeline: "Complete ML workflow: feature engineering, train/test split, cross-validation, hyperparameter tuning, model evaluation",
        performance: "Virtual scrolling for 100K+ rows, canvas rendering for large scatter plots, debounced updates, memoization",
        architecture: "Microservices with API Gateway, worker pool, PostgreSQL metadata, MinIO file storage, Redis cache/queue",
        algorithms: "Implemented IQR/Z-score outlier detection, KNN imputation, K-means with elbow method, ARIMA forecasting"
      },
      github: "https://github.com/manav154/datainsight-pro",
      demo: null,
      tags: ["Data Science", "Machine Learning", "Python", "Microservices"],
      metrics: {
        "Upload Speed": "10MB/second",
        "Processing Time": "5-30 seconds for ML models",
        "Max Dataset": "500MB supported",
        "Visualization": "<500ms for 10K points"
      }
    }
  ];

  const skills = {
    "Languages & Fundamentals": ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "C", "HTML5", "CSS3", "SQL"],
    "Frontend Development": ["React", "Redux Toolkit", "Context API", "React Router", "React Query", "D3.js", "Recharts"],
    "Backend Development": ["Node.js", "Express", "FastAPI", "RESTful APIs", "WebSockets", "Socket.io", "JWT Auth"],
    "Databases": ["MongoDB", "PostgreSQL", "Redis", "Mongoose ODM", "Sequelize ORM", "Database Design"],
    "Data Science & ML": ["Pandas", "NumPy", "Scikit-learn", "Data Analysis", "Machine Learning", "Jupyter Notebooks"],
    "DevOps & Tools": ["Docker", "Docker Compose", "Git/GitHub", "Linux", "Nginx"],
    "Architecture & Patterns": ["MVC Architecture", "DAO Pattern", "Microservices", "Event-Driven", "State Management"]
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #020617 100%)',
      color: '#f1f5f9',
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          overflow-x: hidden;
        }

        .gradient-text {
          background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .card-gradient {
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(51, 65, 85, 0.3) 100%);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(148, 163, 184, 0.1);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-gradient:hover {
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(51, 65, 85, 0.5) 100%);
          border-color: rgba(148, 163, 184, 0.2);
          transform: translateY(-8px);
        }

        .tech-tag {
          background: rgba(96, 165, 250, 0.1);
          border: 1px solid rgba(96, 165, 250, 0.3);
          padding: 6px 12px;
          border-radius: 9999px;
          font-size: 0.75rem;
          display: inline-block;
          margin: 4px;
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: rgba(96, 165, 250, 0.2);
          border-color: rgba(96, 165, 250, 0.5);
          transform: translateY(-2px);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .stagger-1 { animation-delay: 0.1s; opacity: 0; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; }
        .stagger-4 { animation-delay: 0.4s; opacity: 0; }
        .stagger-5 { animation-delay: 0.5s; opacity: 0; }

        .nav-blur {
          backdrop-filter: blur(12px);
          background: rgba(2, 6, 23, 0.8);
          border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }

        .highlight-box {
          background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
          border-left: 3px solid #60a5fa;
          padding: 16px;
          border-radius: 8px;
          margin: 8px 0;
        }

        .button-primary {
          padding: 16px 32px;
          background: linear-gradient(to right, #3b82f6, #a855f7);
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          color: white;
          display: inline-block;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .button-primary:hover {
          box-shadow: 0 20px 25px -5px rgba(59, 130, 246, 0.5);
          transform: scale(1.05);
        }

        .button-secondary {
          padding: 16px 32px;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(51, 65, 85, 0.3) 100%);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(148, 163, 184, 0.1);
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          color: white;
          display: inline-block;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .button-secondary:hover {
          box-shadow: 0 20px 25px -5px rgba(148, 163, 184, 0.3);
          transform: scale(1.05);
        }

        a {
          color: inherit;
          text-decoration: none;
        }
      `}</style>

      {/* Navigation */}
      <nav className="nav-blur" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1152px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div className="gradient-text" style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: '1.5rem',
            fontWeight: 700
          }}>
            Manav Pal
          </div>
          <div style={{ display: 'flex', gap: '32px' }}>
            {['About', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '1rem',
                  transition: 'color 0.3s',
                  fontFamily: 'inherit'
                }}
                onMouseOver={(e) => e.target.style.color = '#f1f5f9'}
                onMouseOut={(e) => e.target.style.color = '#94a3b8'}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: '0 24px'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent, rgba(15, 23, 42, 0.5), #020617)'
        }}></div>
        
        <div style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '896px'
        }}>
          <div className="animate-fade-in-up stagger-1" style={{
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#60a5fa',
            marginBottom: '16px',
            fontWeight: 600
          }}>
            Full-Stack Developer & Computer Science Student
          </div>
          
          <h1 className="animate-fade-in-up stagger-2" style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 700,
            marginBottom: '24px'
          }}>
            Manav <span className="gradient-text">Pal</span>
          </h1>
          
          <p className="animate-fade-in-up stagger-3" style={{
            fontSize: 'clamp(1.125rem, 3vw, 1.5rem)',
            color: '#94a3b8',
            marginBottom: '32px',
            maxWidth: '672px',
            margin: '0 auto 32px'
          }}>
            Building production-ready web applications with modern technologies. 
            Specializing in full-stack development, real-time systems, and data analytics.
          </p>

          <p className="animate-fade-in-up stagger-3" style={{
            fontSize: '1.125rem',
            color: '#64748b',
            marginBottom: '48px'
          }}>
            York University • BS Computer Science • Graduating April 2026
          </p>

          <div className="animate-fade-in-up stagger-4" style={{
            display: 'flex',
            gap: '24px',
            justifyContent: 'center',
            marginBottom: '48px',
            flexWrap: 'wrap'
          }}>
            <a href="#contact" className="button-primary">
              Get In Touch
            </a>
            <a href="#projects" className="button-secondary">
              View Projects
            </a>
          </div>

          <div className="animate-fade-in-up stagger-5" style={{
            display: 'flex',
            gap: '24px',
            justifyContent: 'center'
          }}>
            <a href="https://github.com/manav154" target="_blank" rel="noopener noreferrer" style={{
              color: '#94a3b8',
              transition: 'color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#60a5fa'}
            onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/manav-pal-43875a225/" target="_blank" rel="noopener noreferrer" style={{
              color: '#94a3b8',
              transition: 'color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#60a5fa'}
            onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
              <Linkedin size={24} />
            </a>
            <a href="mailto:manavpal9019@gmail.com" style={{
              color: '#94a3b8',
              transition: 'color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#60a5fa'}
            onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="animate-float" style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)'
        }}>
          <ChevronDown style={{ color: '#475569' }} size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{
        padding: '128px 24px',
        transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isVisible.about ? 1 : 0,
        transform: isVisible.about ? 'translateY(0)' : 'translateY(40px)'
      }}>
        <div style={{ maxWidth: '896px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: 'clamp(2.5rem, 5vw, 3rem)',
            fontWeight: 700,
            marginBottom: '48px'
          }}>
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px'
          }}>
            <div>
              <p style={{
                color: '#cbd5e1',
                fontSize: '1.125rem',
                lineHeight: 1.7,
                marginBottom: '24px'
              }}>
                I'm a Computer Science student at York University, graduating in April 2026. I specialize in building 
                full-stack web applications with modern JavaScript and Python technologies, with a focus on real-time systems, 
                data analytics, and scalable architectures.
              </p>
              <p style={{
                color: '#cbd5e1',
                fontSize: '1.125rem',
                lineHeight: 1.7,
                marginBottom: '24px'
              }}>
                My experience spans from crafting responsive React frontends with complex state management, to designing 
                RESTful and WebSocket APIs with Node.js and Python, implementing secure authentication systems, building 
                machine learning pipelines, and deploying containerized microservices.
              </p>
              <p style={{
                color: '#cbd5e1',
                fontSize: '1.125rem',
                lineHeight: 1.7
              }}>
                I'm passionate about writing clean, maintainable code and solving complex technical challenges. Currently 
                seeking full-time opportunities in full-stack development, backend engineering, or software development roles 
                starting April 2026.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card-gradient" style={{
                padding: '24px',
                borderRadius: '12px'
              }}>
                <h3 style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                  color: '#60a5fa'
                }}>Education</h3>
                <p style={{ color: '#cbd5e1', fontWeight: 600 }}>York University</p>
                <p style={{ color: '#94a3b8' }}>Honors Bachelor of Science - Computer Science</p>
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Expected Graduation: April 2026</p>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '8px' }}>North York, ON</p>
              </div>

              <div className="card-gradient" style={{
                padding: '24px',
                borderRadius: '12px'
              }}>
                <h3 style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                  color: '#a78bfa'
                }}>Recent Achievements</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                    <Award style={{ color: '#60a5fa', marginTop: '4px', flexShrink: 0 }} size={20} />
                    <div>
                      <p style={{ color: '#cbd5e1', fontWeight: 500 }}>3rd Place Hackathon</p>
                      <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Workforce Readiness (Feb 2025)</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                    <Award style={{ color: '#a78bfa', marginTop: '4px', flexShrink: 0 }} size={20} />
                    <div>
                      <p style={{ color: '#cbd5e1', fontWeight: 500 }}>Employee of the Month</p>
                      <p style={{ color: '#64748b', fontSize: '0.875rem' }}>The Mobile Shop (Nov 2023)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-gradient" style={{
                padding: '24px',
                borderRadius: '12px'
              }}>
                <h3 style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                  color: '#ec4899'
                }}>Contact Info</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                    <MapPin size={16} />
                    <span style={{ fontSize: '0.875rem' }}>Markham, ON</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                    <Phone size={16} />
                    <span style={{ fontSize: '0.875rem' }}>519-404-6164</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                    <Mail size={16} />
                    <a href="mailto:manavpal9019@gmail.com" style={{
                      fontSize: '0.875rem',
                      transition: 'color 0.3s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#60a5fa'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
                      manavpal9019@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{
        padding: '128px 24px',
        background: 'rgba(15, 23, 42, 0.5)',
        transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isVisible.projects ? 1 : 0,
        transform: isVisible.projects ? 'translateY(0)' : 'translateY(40px)'
      }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: 'clamp(2.5rem, 5vw, 3rem)',
            fontWeight: 700,
            marginBottom: '16px'
          }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '1.125rem',
            marginBottom: '64px'
          }}>
            Production-ready applications demonstrating full-stack development, real-time systems, and data science expertise
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="card-gradient"
                style={{
                  borderRadius: '16px',
                  padding: 'clamp(32px, 5vw, 48px)'
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
                  fontWeight: 700,
                  marginBottom: '8px'
                }}>{project.title}</h3>
                <p style={{ color: '#60a5fa', fontSize: '1.125rem', marginBottom: '8px' }}>{project.subtitle}</p>
                {project.course && (
                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '24px', fontStyle: 'italic' }}>{project.course}</p>
                )}
                
                <p style={{
                  color: '#cbd5e1',
                  fontSize: '1.125rem',
                  lineHeight: 1.7,
                  marginBottom: '32px'
                }}>
                  {project.description}
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '32px',
                  marginBottom: '32px'
                }}>
                  <div>
                    <h4 style={{
                      fontWeight: 600,
                      color: '#e2e8f0',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        borderRadius: '50%',
                        display: 'inline-block',
                        marginRight: '12px'
                      }}></span>
                      Key Features
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {project.features.map((feature, i) => (
                        <li key={i} style={{
                          color: '#94a3b8',
                          display: 'flex',
                          alignItems: 'start',
                          fontSize: '0.875rem',
                          marginBottom: '8px'
                        }}>
                          <span style={{ color: '#60a5fa', marginRight: '8px', marginTop: '4px' }}>▹</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontWeight: 600,
                      color: '#e2e8f0',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        borderRadius: '50%',
                        display: 'inline-block',
                        marginRight: '12px'
                      }}></span>
                      Technologies
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                      {project.tech.map((tech) => (
                        <span key={tech} style={{
                          padding: '6px 12px',
                          background: 'rgba(15, 23, 42, 0.5)',
                          border: '1px solid #334155',
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          color: '#cbd5e1'
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.metrics && (
                      <>
                        <h4 style={{
                          fontWeight: 600,
                          color: '#e2e8f0',
                          marginBottom: '16px',
                          display: 'flex',
                          alignItems: 'center'
                        }}>
                          <span style={{
                            width: '8px',
                            height: '8px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            borderRadius: '50%',
                            display: 'inline-block',
                            marginRight: '12px'
                          }}></span>
                          Performance Metrics
                        </h4>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(2, 1fr)',
                          gap: '8px'
                        }}>
                          {Object.entries(project.metrics).map(([key, value]) => (
                            <div key={key} style={{
                              background: 'rgba(34, 197, 94, 0.1)',
                              border: '1px solid rgba(34, 197, 94, 0.3)',
                              color: '#4ade80',
                              padding: '12px',
                              borderRadius: '8px'
                            }}>
                              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{key}</div>
                              <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{value}</div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {Object.keys(project.highlights).length > 0 && (
                  <div style={{ marginBottom: '32px' }}>
                    <h4 style={{
                      fontWeight: 600,
                      color: '#e2e8f0',
                      marginBottom: '16px'
                    }}>Technical Highlights</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {Object.entries(project.highlights).map(([key, value]) => (
                        <div key={key} className="highlight-box">
                          <span style={{ color: '#60a5fa', fontWeight: 600 }}>
                            {key.replace(/([A-Z])/g, ' $1').trim().charAt(0).toUpperCase() + key.replace(/([A-Z])/g, ' $1').trim().slice(1)}:{' '}
                          </span>
                          <span style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px 24px',
                      background: '#1e293b',
                      borderRadius: '8px',
                      transition: 'background 0.3s',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = '#334155'}
                    onMouseOut={(e) => e.currentTarget.style.background = '#1e293b'}
                  >
                    <Github size={20} />
                    View Code
                  </a>
                  {project.demo && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 24px',
                        background: 'linear-gradient(to right, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        borderRadius: '8px',
                        transition: 'all 0.3s',
                        cursor: 'pointer'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(to right, rgba(59, 130, 246, 0.3), rgba(168, 85, 247, 0.3))';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(to right, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))';
                      }}
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{
        padding: '128px 24px',
        transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isVisible.skills ? 1 : 0,
        transform: isVisible.skills ? 'translateY(0)' : 'translateY(40px)'
      }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: 'clamp(2.5rem, 5vw, 3rem)',
            fontWeight: 700,
            marginBottom: '16px'
          }}>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '1.125rem',
            marginBottom: '64px'
          }}>
            Technologies and tools I use to build modern, scalable applications
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card-gradient" style={{
                padding: '24px',
                borderRadius: '12px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  {category.includes('Frontend') && <Globe style={{ color: '#60a5fa', marginRight: '12px' }} size={24} />}
                  {category.includes('Backend') && <Code2 style={{ color: '#a78bfa', marginRight: '12px' }} size={24} />}
                  {category.includes('Database') && <Database style={{ color: '#ec4899', marginRight: '12px' }} size={24} />}
                  {category.includes('Data') && <Database style={{ color: '#22c55e', marginRight: '12px' }} size={24} />}
                  <h3 style={{
                    fontFamily: "'Crimson Pro', serif",
                    fontSize: '1.125rem',
                    fontWeight: 600
                  }}>{category}</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {items.map((skill) => (
                    <span key={skill} className="tech-tag" style={{ fontSize: '0.75rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{
        padding: '128px 24px',
        textAlign: 'center',
        transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isVisible.contact ? 1 : 0,
        transform: isVisible.contact ? 'translateY(0)' : 'translateY(40px)'
      }}>
        <div style={{ maxWidth: '896px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Crimson Pro', serif",
            fontSize: 'clamp(2.5rem, 5vw, 3rem)',
            fontWeight: 700,
            marginBottom: '24px'
          }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '1.25rem',
            marginBottom: '48px',
            maxWidth: '672px',
            margin: '0 auto 48px'
          }}>
            I'm actively seeking full-time opportunities starting April 2026 in full-stack development, 
            backend engineering, or software development roles. Let's connect!
          </p>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxWidth: '448px',
            margin: '0 auto'
          }}>
            <a 
              href="mailto:manavpal9019@gmail.com"
              className="card-gradient"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px',
                borderRadius: '12px',
                textAlign: 'left',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <Mail style={{ color: '#60a5fa' }} size={24} />
              <div>
                <div style={{ fontWeight: 600 }}>Email</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>manavpal9019@gmail.com</div>
              </div>
            </a>

            <a 
              href="tel:5194046164"
              className="card-gradient"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px',
                borderRadius: '12px',
                textAlign: 'left',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <Phone style={{ color: '#60a5fa' }} size={24} />
              <div>
                <div style={{ fontWeight: 600 }}>Phone</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>519-404-6164</div>
              </div>
            </a>

            <a 
              href="https://www.linkedin.com/in/manav-pal-43875a225/"
              target="_blank"
              rel="noopener noreferrer"
              className="card-gradient"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px',
                borderRadius: '12px',
                textAlign: 'left',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <Linkedin style={{ color: '#60a5fa' }} size={24} />
              <div>
                <div style={{ fontWeight: 600 }}>LinkedIn</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>linkedin.com/in/manav-pal-43875a225</div>
              </div>
            </a>

            <a 
              href="https://github.com/manav154"
              target="_blank"
              rel="noopener noreferrer"
              className="card-gradient"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px',
                borderRadius: '12px',
                textAlign: 'left',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
            >
              <Github style={{ color: '#60a5fa' }} size={24} />
              <div>
                <div style={{ fontWeight: 600 }}>GitHub</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>github.com/manav154</div>
              </div>
            </a>

            <div className="card-gradient" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '24px',
              borderRadius: '12px',
              textAlign: 'left'
            }}>
              <MapPin style={{ color: '#60a5fa' }} size={24} />
              <div>
                <div style={{ fontWeight: 600 }}>Location</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Markham, ON, Canada</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '48px 24px',
        borderTop: '1px solid #1e293b',
        textAlign: 'center',
        color: '#64748b'
      }}>
        <p style={{ marginBottom: '16px' }}>Designed & Built by Manav Pal</p>
        <p style={{ fontSize: '0.875rem' }}>© 2026 All rights reserved</p>
      </footer>
    </div>
  );
}
