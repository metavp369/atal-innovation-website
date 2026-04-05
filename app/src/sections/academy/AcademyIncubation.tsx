import { useEffect, useRef } from 'react';
import { Rocket, DollarSign, Building2, Users2, ArrowRight, Lightbulb, Handshake } from 'lucide-react';
import './AcademyIncubation.css';

export function AcademyIncubation() {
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

  const benefits = [
    {
      icon: Building2,
      title: 'Studio Access',
      description: 'Full access to state-of-the-art production facilities including LED volume, motion capture, and render farm.',
    },
    {
      icon: DollarSign,
      title: 'Funding Support',
      description: 'Seed funding opportunities, grants, and connections to venture capital for promising startups.',
    },
    {
      icon: Users2,
      title: 'Mentorship',
      description: 'Guidance from industry experts, successful entrepreneurs, and technical specialists.',
    },
    {
      icon: Handshake,
      title: 'Industry Connect',
      description: 'Direct access to our network of 50+ industry partners for projects and collaborations.',
    },
  ];

  const startups = [
    { name: 'PixelForge Studios', focus: 'Virtual Production', stage: 'Growth' },
    { name: 'NeuralCanvas AI', focus: 'AI-Powered Animation', stage: 'Seed' },
    { name: 'ImmersiveEd', focus: 'XR Education', stage: 'Series A' },
    { name: 'GameCraft India', focus: 'Indie Game Dev', stage: 'Early' },
  ];

  const stats = [
    { value: '25+', label: 'AVGC Startups' },
    { value: '₹15Cr', label: 'Funding Raised' },
    { value: '150+', label: 'Jobs Created' },
    { value: '85%', label: 'Success Rate' },
  ];

  return (
    <section ref={sectionRef} id="academy-incubation" className="academy-incubation">
      <div className="section-container">
        {/* Section Header */}
        <div className="incubation-header reveal">
          <span className="section-label">Incubation & Startups</span>
          <h2 className="section-title">
            Building the Next Generation of
            <span className="title-accent"> AVGC Unicorns</span>
          </h2>
          <p className="section-description">
            Our incubation program provides comprehensive support for AVGC-XR startups, 
            from ideation to scale, with access to world-class infrastructure and mentorship.
          </p>
        </div>

        {/* Stats */}
        <div className="incubation-stats reveal">
          {stats.map((stat, index) => (
            <div key={index} className="incubation-stat">
              <span className="incubation-stat-value">{stat.value}</span>
              <span className="incubation-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="benefit-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="benefit-icon">
                <benefit.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Portfolio Section */}
        <div className="portfolio-section reveal">
          <div className="portfolio-header">
            <h3 className="portfolio-title">
              <Rocket size={24} />
              Our Startup Portfolio
            </h3>
            <button className="portfolio-link">
              <span>View All Startups</span>
              <ArrowRight size={16} />
            </button>
          </div>
          
          <div className="startups-grid">
            {startups.map((startup, index) => (
              <div key={index} className="startup-card">
                <div className="startup-avatar">
                  {startup.name.charAt(0)}
                </div>
                <div className="startup-info">
                  <h4 className="startup-name">{startup.name}</h4>
                  <span className="startup-focus">{startup.focus}</span>
                </div>
                <span className={`startup-stage ${startup.stage.toLowerCase().replace(' ', '-')}`}>
                  {startup.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="incubation-cta reveal">
          <div className="cta-content">
            <div className="cta-icon">
              <Lightbulb size={32} strokeWidth={1.5} />
            </div>
            <div className="cta-text">
              <h3>Have a Game-Changing Idea?</h3>
              <p>
                Join our incubation program and transform your vision into a successful 
                AVGC-XR venture with our comprehensive support ecosystem.
              </p>
            </div>
            <button className="cta-button">
              <span>Apply for Incubation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}