import { useEffect, useRef } from 'react';
import { Linkedin, Mail, Award, Globe, Users, GraduationCap } from 'lucide-react';
import './AcademyFaculty.css';

export function AcademyFaculty() {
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

  const facultyMembers = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Director',
      specialization: 'Computer Graphics & Animation',
      experience: '25+ years',
      education: 'Ph.D. IIT Bombay',
      image: '/academy-faculty.jpg',
      type: 'leadership',
    },
    {
      name: 'Prof. Sarah Mitchell',
      role: 'International Advisor',
      specialization: 'Virtual Production',
      experience: 'Former Pixar, Industrial Light & Magic',
      education: 'MFA CalArts',
      image: '/academy-faculty.jpg',
      type: 'advisor',
    },
    {
      name: 'Dr. Amit Sharma',
      role: 'Head of Research',
      specialization: 'AI in Media',
      experience: '15+ years',
      education: 'Ph.D. MIT Media Lab',
      image: '/academy-faculty.jpg',
      type: 'research',
    },
    {
      name: 'Priya Desai',
      role: 'Industry Expert',
      specialization: 'Game Development',
      experience: 'Former Ubisoft, EA',
      education: 'M.S. Carnegie Mellon',
      image: '/academy-faculty.jpg',
      type: 'industry',
    },
  ];

  const categories = [
    { icon: GraduationCap, label: 'Industry Experts', count: '20+' },
    { icon: Globe, label: 'International Advisors', count: '10+' },
    { icon: Award, label: 'Research Fellows', count: '15+' },
    { icon: Users, label: 'Visiting Faculty', count: '30+' },
  ];

  return (
    <section ref={sectionRef} id="academy-faculty" className="academy-faculty">
      <div className="section-container">
        {/* Section Header */}
        <div className="faculty-header reveal">
          <span className="section-label">Faculty & Mentors</span>
          <h2 className="section-title">
            Learn from the
            <span className="title-accent"> Best in the Industry</span>
          </h2>
          <p className="section-description">
            Our faculty comprises industry veterans, international experts, and renowned 
            researchers who bring real-world experience and cutting-edge knowledge to the classroom.
          </p>
        </div>

        {/* Categories */}
        <div className="faculty-categories reveal">
          {categories.map((category, index) => (
            <div key={index} className="category-item">
              <div className="category-icon">
                <category.icon size={24} strokeWidth={1.5} />
              </div>
              <span className="category-count">{category.count}</span>
              <span className="category-label">{category.label}</span>
            </div>
          ))}
        </div>

        {/* Faculty Grid */}
        <div className="faculty-grid">
          {facultyMembers.map((member, index) => (
            <div 
              key={index} 
              className={`faculty-card reveal ${member.type}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="faculty-image-container">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="faculty-image"
                />
                <div className="faculty-overlay">
                  <div className="faculty-social">
                    <button className="social-btn">
                      <Linkedin size={16} />
                    </button>
                    <button className="social-btn">
                      <Mail size={16} />
                    </button>
                  </div>
                </div>
                <span className={`faculty-badge ${member.type}`}>{member.type}</span>
              </div>
              
              <div className="faculty-info">
                <h3 className="faculty-name">{member.name}</h3>
                <span className="faculty-role">{member.role}</span>
                <p className="faculty-specialization">{member.specialization}</p>
                
                <div className="faculty-meta">
                  <span className="meta-item">
                    <Award size={12} />
                    {member.experience}
                  </span>
                  <span className="meta-item">
                    <GraduationCap size={12} />
                    {member.education}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Faculty CTA */}
        <div className="faculty-cta reveal">
          <div className="cta-box">
            <div className="cta-text">
              <h3>Join Our Faculty</h3>
              <p>
                Are you an industry expert or researcher passionate about shaping the 
                next generation of creative technologists?
              </p>
            </div>
            <button className="cta-button">
              <span>Apply to Teach</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}