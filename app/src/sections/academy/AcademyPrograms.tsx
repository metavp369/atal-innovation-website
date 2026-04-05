import { useEffect, useRef, useState } from 'react';
import { Clock, Award, Users, ChevronRight, GraduationCap, BadgeCheck, Zap, BookMarked } from 'lucide-react';
import './AcademyPrograms.css';

interface Program {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  outcomes: string[];
  eligibility: string;
  certification: string;
  icon: React.ElementType;
}

export function AcademyPrograms() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeProgram, setActiveProgram] = useState<string>('advanced-diploma');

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

  const programs: Program[] = [
    {
      id: 'advanced-diploma',
      title: 'Advanced Diploma in AVGC-XR',
      category: 'Advanced Diplomas',
      duration: '2 Years',
      description: 'Comprehensive program covering Animation, VFX, Gaming, and Extended Reality technologies with hands-on industry projects.',
      outcomes: ['3D Animation & Modeling', 'VFX Compositing', 'Game Development', 'XR Application Development'],
      eligibility: '12th Pass or Equivalent',
      certification: 'Government Recognized Diploma',
      icon: GraduationCap,
    },
    {
      id: 'certification-vfx',
      title: 'Professional VFX Certification',
      category: 'Certifications',
      duration: '6 Months',
      description: 'Industry-recognized certification in Visual Effects production for film, television, and digital media.',
      outcomes: ['Compositing Techniques', 'Motion Graphics', 'Particle Systems', 'Color Grading'],
      eligibility: 'Basic Computer Knowledge',
      certification: 'Industry Certification',
      icon: BadgeCheck,
    },
    {
      id: 'bootcamp-unreal',
      title: 'Unreal Engine Bootcamp',
      category: 'Industry Bootcamps',
      duration: '8 Weeks',
      description: 'Intensive hands-on training in Unreal Engine for virtual production, game development, and real-time rendering.',
      outcomes: ['Real-time Rendering', 'Virtual Production', 'Blueprint Scripting', 'Cinematic Workflows'],
      eligibility: 'Basic 3D Knowledge',
      certification: 'Bootcamp Completion',
      icon: Zap,
    },
    {
      id: 'fdp-ai',
      title: 'AI in Media Faculty Development',
      category: 'Faculty Programs',
      duration: '4 Weeks',
      description: 'Specialized program for educators to integrate AI tools and techniques into media and animation curriculum.',
      outcomes: ['AI Tools Mastery', 'Curriculum Design', 'Research Methods', 'Industry Integration'],
      eligibility: 'Teaching Professionals',
      certification: 'FDP Certificate',
      icon: BookMarked,
    },
  ];

  const activeProgramData = programs.find(p => p.id === activeProgram);

  return (
    <section ref={sectionRef} id="academy-programs" className="academy-programs">
      <div className="section-container">
        {/* Section Header */}
        <div className="programs-header reveal">
          <span className="section-label">Academic Programs</span>
          <h2 className="section-title">
            World-Class
            <span className="title-accent"> Learning Pathways</span>
          </h2>
          <p className="section-description">
            Comprehensive programs designed to equip students with cutting-edge skills 
            in AVGC-XR and immersive technologies, aligned with industry demands.
          </p>
        </div>

        {/* Programs Layout */}
        <div className="programs-layout reveal">
          {/* Program List */}
          <div className="program-list">
            {programs.map((program) => (
              <button
                key={program.id}
                className={`program-tab ${activeProgram === program.id ? 'active' : ''}`}
                onClick={() => setActiveProgram(program.id)}
              >
                <div className="tab-icon">
                  <program.icon size={20} strokeWidth={1.5} />
                </div>
                <div className="tab-content">
                  <span className="tab-category">{program.category}</span>
                  <span className="tab-title">{program.title}</span>
                </div>
                <ChevronRight size={18} className="tab-arrow" />
              </button>
            ))}
          </div>

          {/* Program Details */}
          {activeProgramData && (
            <div className="program-details">
              <div className="details-header">
                <span className="details-category">{activeProgramData.category}</span>
                <h3 className="details-title">{activeProgramData.title}</h3>
                <p className="details-description">{activeProgramData.description}</p>
              </div>

              <div className="details-meta">
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{activeProgramData.duration}</span>
                </div>
                <div className="meta-item">
                  <Award size={16} />
                  <span>{activeProgramData.certification}</span>
                </div>
                <div className="meta-item">
                  <Users size={16} />
                  <span>{activeProgramData.eligibility}</span>
                </div>
              </div>

              <div className="details-outcomes">
                <h4 className="outcomes-title">Skill Outcomes</h4>
                <div className="outcomes-grid">
                  {activeProgramData.outcomes.map((outcome, index) => (
                    <div key={index} className="outcome-item">
                      <div className="outcome-dot"></div>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="details-actions">
                <button className="btn-primary">
                  <span>Apply Now</span>
                  <ChevronRight size={16} />
                </button>
                <button className="btn-secondary">
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Program Cards Grid */}
        <div className="programs-grid reveal">
          {programs.map((program, index) => (
            <div key={program.id} className="program-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="card-icon">
                <program.icon size={24} strokeWidth={1.5} />
              </div>
              <span className="card-category">{program.category}</span>
              <h4 className="card-title">{program.title}</h4>
              <div className="card-meta">
                <span className="card-duration">
                  <Clock size={14} />
                  {program.duration}
                </span>
              </div>
              <button className="card-link">
                Learn More
                <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}