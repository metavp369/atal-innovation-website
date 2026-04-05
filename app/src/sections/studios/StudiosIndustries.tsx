import { useEffect, useRef } from 'react';
import { Film, Gamepad2, GraduationCap, Building2, Landmark, Globe2, ArrowUpRight } from 'lucide-react';
import './StudiosIndustries.css';

export function StudiosIndustries() {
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

  const industries = [
    {
      icon: Film,
      title: 'Film & OTT',
      description: 'Full-service production support for feature films, web series, and streaming content with virtual production capabilities.',
      clients: ['Netflix', 'Amazon Prime', 'Disney+ Hotstar'],
      services: ['Virtual Production', 'VFX', 'Color Grading', 'Mastering'],
    },
    {
      icon: Gamepad2,
      title: 'Gaming',
      description: 'Motion capture, 3D asset creation, and cinematics for AAA and indie game developers.',
      clients: ['Ubisoft', 'EA', 'Indie Studios'],
      services: ['Motion Capture', 'Character Animation', 'Environment Art', 'Cinematics'],
    },
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Immersive learning solutions, VR training simulations, and educational content production.',
      clients: ['Universities', 'EdTech Companies', 'Corporate L&D'],
      services: ['VR Training', 'Interactive Content', '3D Visualization', 'Simulations'],
    },
    {
      icon: Building2,
      title: 'Corporate Training',
      description: 'Enterprise training solutions using XR technologies for safety, skills, and compliance training.',
      clients: ['Fortune 500', 'Manufacturing', 'Healthcare'],
      services: ['Safety Training', 'Skill Simulation', 'VR Onboarding', 'Assessment'],
    },
    {
      icon: Landmark,
      title: 'Government',
      description: 'Digital content creation for government initiatives, public awareness, and training programs.',
      clients: ['Central Govt', 'State Govts', 'PSUs'],
      services: ['Public Content', 'Training Modules', 'Digital Twins', 'Visualization'],
    },
    {
      icon: Globe2,
      title: 'International Clients',
      description: 'Global delivery model serving clients across UAE, GCC, Europe, and North America.',
      clients: ['UAE Media', 'European Studios', 'US Production'],
      services: ['24/7 Support', 'Cloud Rendering', 'Remote Collaboration', 'Global Delivery'],
    },
  ];

  return (
    <section ref={sectionRef} id="studios-industries" className="studios-industries">
      <div className="section-container">
        {/* Section Header */}
        <div className="industries-header reveal">
          <span className="section-label">Industries Served</span>
          <h2 className="section-title">
            Trusted by Leading
            <span className="title-accent"> Organizations Worldwide</span>
          </h2>
          <p className="section-description">
            We serve diverse industries with tailored solutions, from entertainment 
            giants to government organizations and international clients.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="industries-grid">
          {industries.map((industry, index) => (
            <div 
              key={index} 
              className="industry-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="industry-header">
                <div className="industry-icon">
                  <industry.icon size={28} strokeWidth={1.5} />
                </div>
                <button className="industry-link">
                  <ArrowUpRight size={18} />
                </button>
              </div>
              
              <h3 className="industry-title">{industry.title}</h3>
              <p className="industry-description">{industry.description}</p>
              
              <div className="industry-services">
                <span className="services-label">Services</span>
                <div className="services-tags">
                  {industry.services.map((service, sIndex) => (
                    <span key={sIndex} className="service-tag">{service}</span>
                  ))}
                </div>
              </div>
              
              <div className="industry-clients">
                <span className="clients-label">Key Clients</span>
                <div className="clients-list">
                  {industry.clients.map((client, cIndex) => (
                    <span key={cIndex} className="client-name">{client}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Reach Banner */}
        <div className="global-banner reveal">
          <div className="global-content">
            <div className="global-icon">
              <Globe2 size={40} strokeWidth={1.5} />
            </div>
            <div className="global-text">
              <h3>Global Delivery, Local Excellence</h3>
              <p>
                Serving clients across 15+ countries with our 24/7 operations model, 
                ensuring seamless project delivery regardless of timezone.
              </p>
            </div>
            <div className="global-stats">
              <div className="global-stat">
                <span className="global-stat-value">15+</span>
                <span className="global-stat-label">Countries</span>
              </div>
              <div className="global-stat">
                <span className="global-stat-value">24/7</span>
                <span className="global-stat-label">Operations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}