import { useEffect, useRef } from 'react';
import { Target, BookOpen, Monitor, TrendingUp, CheckCircle } from 'lucide-react';
import './AcademyVision.css';

export function AcademyVision() {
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
      { threshold: 0.2, rootMargin: '-50px' }
    );

    const revealElements = section.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      icon: BookOpen,
      title: 'NEP 2020 Aligned',
      description: 'Curriculum designed in accordance with the National Education Policy 2020, emphasizing holistic development and skill-based learning.',
    },
    {
      icon: Target,
      title: 'AVGC-XR Policy',
      description: 'Direct alignment with India\'s National AVGC-XR Policy to build a world-class animation, visual effects, gaming, and extended reality ecosystem.',
    },
    {
      icon: Monitor,
      title: 'Digital India',
      description: 'Contributing to the Digital India initiative by creating skilled professionals in emerging digital technologies.',
    },
    {
      icon: TrendingUp,
      title: 'Youth Employment',
      description: 'Focused on creating employment opportunities for youth through industry-relevant training and startup enablement.',
    },
  ];

  const objectives = [
    'Develop world-class AVGC-XR talent pool',
    'Establish India as a global content hub',
    'Foster innovation and entrepreneurship',
    'Bridge academia-industry gap',
    'Promote research in immersive technologies',
    'Create sustainable career pathways',
  ];

  return (
    <section ref={sectionRef} id="academy-vision" className="academy-vision">
      <div className="section-container">
        {/* Section Header */}
        <div className="vision-header reveal">
          <span className="section-label">Our Vision</span>
          <h2 className="section-title">
            Transforming India's Creative
            <span className="title-accent"> Technology Landscape</span>
          </h2>
          <p className="section-description">
            AISA Academy is committed to building a comprehensive ecosystem that nurtures 
            talent, drives innovation, and positions India as a global leader in AVGC-XR 
            and immersive technologies.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <div 
              key={index} 
              className="pillar-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="pillar-icon">
                <pillar.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-description">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Mandate Section */}
        <div className="mandate-section reveal">
          <div className="mandate-content">
            <div className="mandate-text">
              <h3 className="mandate-title">Our Mandate</h3>
              <p className="mandate-description">
                Under the Government of Rajasthan, AISA Academy operates with a clear mandate 
                to transform the state's creative technology sector. We are building a 
                sustainable pipeline of skilled professionals who will drive India's growth 
                in the global AVGC-XR market.
              </p>
              <ul className="objectives-list">
                {objectives.map((objective, index) => (
                  <li key={index} className="objective-item">
                    <CheckCircle size={18} className="objective-icon" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mandate-visual">
              <div className="mandate-image-container">
                <img 
                  src="/academy-classroom.jpg" 
                  alt="AISA Academy Classroom" 
                  className="mandate-image"
                />
                <div className="mandate-overlay">
                  <div className="overlay-stat">
                    <span className="stat-number">₹1000Cr+</span>
                    <span className="stat-text">AVGC Market by 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}