import { useEffect, useRef, useState } from 'react';
import { MonitorPlay, Move3d, Scan, AudioLines, Clapperboard, Server, Glasses, ArrowRight, Check } from 'lucide-react';
import './StudiosInfrastructure.css';

interface Facility {
  id: string;
  title: string;
  description: string;
  specs: string[];
  useCases: string[];
  image: string;
  icon: React.ElementType;
}

export function StudiosInfrastructure() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFacility, setActiveFacility] = useState<string>('led-volume');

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

  const facilities: Facility[] = [
    {
      id: 'led-volume',
      title: 'Virtual Production LED Stage',
      description: 'World-class curved LED volume for in-camera VFX, enabling real-time virtual production with Unreal Engine integration.',
      specs: [
        '40ft x 20ft curved LED wall',
        '2.6mm pixel pitch',
        'HDR10+ capable',
        'Real-time camera tracking',
        'Unreal Engine integration',
      ],
      useCases: ['Film Production', 'Commercials', 'Live Events', 'Music Videos'],
      image: '/studios-led-volume.jpg',
      icon: MonitorPlay,
    },
    {
      id: 'mocap',
      title: 'Motion Capture Volume',
      description: 'High-precision optical motion capture system for character animation, biomechanics, and virtual production.',
      specs: [
        '1000 sq ft capture space',
        '48 Vicon cameras',
        'Real-time streaming',
        'Facial capture ready',
        'Finger tracking capable',
      ],
      useCases: ['Game Animation', 'Film VFX', 'Virtual Production', 'Research'],
      image: '/studios-mocap.jpg',
      icon: Move3d,
    },
    {
      id: 'photogrammetry',
      title: 'Photogrammetry Lab',
      description: 'Advanced 3D scanning facility for creating high-fidelity digital assets and environments.',
      specs: [
        '120-camera array',
        'Sub-millimeter accuracy',
        'Texture capture system',
        'Automated processing',
        '4D capture capable',
      ],
      useCases: ['Asset Creation', 'Digital Humans', 'Heritage Preservation', 'Product Visualization'],
      image: '/studios-photogrammetry.jpg',
      icon: Scan,
    },
    {
      id: 'post-production',
      title: 'Post-Production & Dolby Atmos Suites',
      description: 'Professional editing, color grading, and audio post-production facilities with Dolby Atmos certification.',
      specs: [
        '4K HDR grading suite',
        'Dolby Atmos certified',
        'Pro Tools HDX',
        'DaVinci Resolve',
        'Nuke & After Effects',
      ],
      useCases: ['Film Finishing', 'Color Grading', 'Sound Design', 'Mastering'],
      image: '/studios-post-production.jpg',
      icon: AudioLines,
    },
    {
      id: 'greenscreen',
      title: 'Green Screen & VFX Lab',
      description: 'Large chroma key stage with professional lighting for VFX shoots and compositing work.',
      specs: [
        '50ft x 30ft green screen',
        'Pre-lit cyclorama',
        'Motion control rig',
        'High-speed cameras',
        'Live keying system',
      ],
      useCases: ['VFX Plates', 'Commercials', 'Training Videos', 'Virtual Sets'],
      image: '/studios-greenscreen.jpg',
      icon: Clapperboard,
    },
    {
      id: 'render-farm',
      title: 'Render Farm & HPC',
      description: 'High-performance computing cluster for rendering, simulation, and AI/ML workloads.',
      specs: [
        '500+ GPU nodes',
        'Cloud rendering ready',
        'Redshift & Octane',
        'AI/ML training cluster',
        '24/7 operations',
      ],
      useCases: ['3D Rendering', 'Simulation', 'AI Training', 'Batch Processing'],
      image: '/studios-render-farm.jpg',
      icon: Server,
    },
    {
      id: 'xr-studio',
      title: 'XR & Immersive Experience Studio',
      description: 'Dedicated space for AR/VR/MR development and immersive experience creation.',
      specs: [
        '20ft x 20ft tracking space',
        'Multi-headset support',
        'Haptic feedback systems',
        'Spatial audio setup',
        'Rapid prototyping tools',
      ],
      useCases: ['VR Training', 'AR Applications', 'Mixed Reality', 'Interactive Installations'],
      image: '/studios-xr.jpg',
      icon: Glasses,
    },
  ];

  const activeFacilityData = facilities.find(f => f.id === activeFacility);

  return (
    <section ref={sectionRef} id="studios-infrastructure" className="studios-infrastructure">
      <div className="section-container">
        {/* Section Header */}
        <div className="infrastructure-header reveal">
          <span className="section-label">Infrastructure</span>
          <h2 className="section-title">
            World-Class Production
            <span className="title-accent"> Facilities</span>
          </h2>
          <p className="section-description">
            Seven specialized production facilities equipped with cutting-edge technology 
            to handle projects of any scale and complexity.
          </p>
        </div>

        {/* Facilities Navigation */}
        <div className="facilities-nav reveal">
          {facilities.map((facility) => (
            <button
              key={facility.id}
              className={`facility-nav-btn ${activeFacility === facility.id ? 'active' : ''}`}
              onClick={() => setActiveFacility(facility.id)}
            >
              <facility.icon size={18} strokeWidth={1.5} />
              <span>{facility.title}</span>
            </button>
          ))}
        </div>

        {/* Active Facility Display */}
        {activeFacilityData && (
          <div className="facility-display reveal">
            <div className="facility-image-section">
              <img 
                src={activeFacilityData.image} 
                alt={activeFacilityData.title}
                className="facility-image"
              />
              <div className="facility-image-overlay">
                <button className="book-btn">
                  <span>Book This Facility</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            
            <div className="facility-info-section">
              <div className="facility-header">
                <div className="facility-icon-large">
                  <activeFacilityData.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="facility-title">{activeFacilityData.title}</h3>
              </div>
              
              <p className="facility-description">{activeFacilityData.description}</p>
              
              <div className="facility-specs">
                <h4 className="specs-title">Technical Specifications</h4>
                <ul className="specs-list">
                  {activeFacilityData.specs.map((spec, index) => (
                    <li key={index} className="spec-item">
                      <Check size={14} />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="facility-use-cases">
                <h4 className="use-cases-title">Industry Applications</h4>
                <div className="use-cases-tags">
                  {activeFacilityData.useCases.map((useCase, index) => (
                    <span key={index} className="use-case-tag">{useCase}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}