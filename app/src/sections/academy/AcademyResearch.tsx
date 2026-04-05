import { useEffect, useRef } from 'react';
import { Brain, Cpu, Glasses, Box, Scale, ArrowUpRight, FileText, Beaker } from 'lucide-react';
import './AcademyResearch.css';

export function AcademyResearch() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const revealElements = section.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const researchAreas = [
    {
      icon: Brain,
      title: 'AI in Media & Animation',
      description: 'Exploring machine learning applications in content creation, automated animation, and intelligent media processing.',
      projects: ['Generative AI for Animation', 'Neural Style Transfer', 'AI-Assisted Compositing'],
      publications: 12,
    },
    {
      icon: Cpu,
      title: 'Real-Time Rendering Systems',
      description: 'Advancing the state of real-time graphics for gaming, virtual production, and interactive experiences.',
      projects: ['Ray Tracing Optimization', 'Cloud Rendering', 'Mobile Graphics'],
      publications: 8,
    },
    {
      icon: Glasses,
      title: 'XR for Education & Industry',
      description: 'Developing immersive solutions for learning, training, and industrial applications using AR/VR/MR technologies.',
      projects: ['VR Training Simulators', 'AR Maintenance Guides', 'Mixed Reality Classrooms'],
      publications: 15,
    },
    {
      icon: Box,
      title: 'Digital Twins & Simulation',
      description: 'Creating virtual replicas of physical systems for monitoring, analysis, and predictive maintenance.',
      projects: ['Smart City Digital Twins', 'Manufacturing Simulation', 'Healthcare Modeling'],
      publications: 6,
    },
    {
      icon: Scale,
      title: 'Media Policy & Ethics',
      description: 'Researching frameworks for responsible AI, content moderation, and ethical guidelines in digital media.',
      projects: ['AI Governance', 'Content Authenticity', 'Privacy in XR'],
      publications: 9,
    },
  ];

  const stats = [
    { value: '50+', label: 'Research Projects' },
    { value: '25', label: 'Patents Filed' },
    { value: '100+', label: 'Publications' },
    { value: '15', label: 'Industry Partners' },
  ];

  return (
    <section ref={sectionRef} id="academy-research" className="academy-research">
      <div className="section-container">
        {/* Section Header */}
        <div className="research-header reveal">
          <span className="section-label">Research & Innovation</span>
          <h2 className="section-title">
            Pushing the Boundaries of
            <span className="title-accent"> Creative Technology</span>
          </h2>
          <p className="section-description">
            Our research verticals focus on cutting-edge technologies that will define 
            the future of media, entertainment, and immersive experiences.
          </p>
        </div>

        {/* Research Stats */}
        <div className="research-stats reveal">
          {stats.map((stat, index) => (
            <div key={index} className="research-stat-item">
              <span className="research-stat-value">{stat.value}</span>
              <span className="research-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Research Areas Grid */}
        <div className="research-grid">
          {researchAreas.map((area, index) => (
            <div 
              key={index} 
              className="research-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="research-card-header">
                <div className="research-icon">
                  <area.icon size={24} strokeWidth={1.5} />
                </div>
                <div className="research-publications">
                  <FileText size={14} />
                  <span>{area.publications} papers</span>
                </div>
              </div>
              
              <h3 className="research-title">{area.title}</h3>
              <p className="research-description">{area.description}</p>
              
              <div className="research-projects">
                <span className="projects-label">Active Projects</span>
                <div className="projects-list">
                  {area.projects.map((project, pIndex) => (
                    <span key={pIndex} className="project-tag">
                      <Beaker size={12} />
                      {project}
                    </span>
                  ))}
                </div>
              </div>
              
              <button className="research-link">
                <span>Explore Research</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="research-cta reveal">
          <div className="cta-content">
            <h3 className="cta-title">Join Our Research Community</h3>
            <p className="cta-description">
              Collaborate with leading researchers and industry experts on groundbreaking 
              projects in AVGC-XR and immersive technologies.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn-primary">
                <span>Apply for Fellowship</span>
                <ArrowUpRight size={16} />
              </button>
              <button className="cta-btn-secondary">
                <span>View Publications</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}