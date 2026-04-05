import { useEffect, useRef } from 'react';
import { GraduationCap, Film, ArrowRight } from 'lucide-react';
import './Gateway.css';

interface GatewayProps {
  onSelect: (mode: 'academy' | 'studios') => void;
}

export function Gateway({ onSelect }: GatewayProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const divider = container.querySelector('.gateway-divider') as HTMLElement;
      if (divider) {
        divider.style.left = `${x * 100}%`;
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="gateway">
      {/* Background Effects */}
      <div className="gateway-bg">
        <div className="gateway-particles"></div>
      </div>

      {/* Top Logo */}
      <div className="gateway-logo">
        <span className="gateway-logo-text">AISA</span>
        <span className="gateway-logo-sub">Atal Innovation Studio & Accelerator</span>
      </div>

      {/* Split Sections */}
      <div className="gateway-sides">
        {/* Academy Side */}
        <div className="gateway-side gateway-academy">
          <div className="gateway-side-bg">
            <div className="gateway-pattern academy-pattern"></div>
          </div>
          <div className="gateway-content">
            <div className="gateway-icon">
              <GraduationCap size={48} strokeWidth={1.5} />
            </div>
            <h2 className="gateway-title">Academy</h2>
            <p className="gateway-description">
              Building India's next generation of creative technologists through 
              world-class education in AVGC-XR and immersive technologies.
            </p>
            <ul className="gateway-features">
              <li>Advanced Diplomas & Certifications</li>
              <li>Research & Innovation Labs</li>
              <li>Industry Bootcamps</li>
              <li>Startup Incubation</li>
            </ul>
            <button 
              onClick={() => onSelect('academy')}
              className="gateway-btn gateway-btn-academy"
            >
              <span>Enter Academy</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="gateway-divider">
          <div className="divider-line"></div>
          <div className="divider-glow"></div>
        </div>

        {/* Studios Side */}
        <div className="gateway-side gateway-studios">
          <div className="gateway-side-bg">
            <div className="gateway-pattern studios-pattern"></div>
          </div>
          <div className="gateway-content">
            <div className="gateway-icon">
              <Film size={48} strokeWidth={1.5} />
            </div>
            <h2 className="gateway-title">Studios</h2>
            <p className="gateway-description">
              Global content processing and immersive technology hub delivering 
              world-class production services to film, gaming, and enterprise.
            </p>
            <ul className="gateway-features">
              <li>Virtual Production LED Stage</li>
              <li>Motion Capture Volume</li>
              <li>Post-Production Suites</li>
              <li>24/7 Global Delivery</li>
            </ul>
            <button 
              onClick={() => onSelect('studios')}
              className="gateway-btn gateway-btn-studios"
            >
              <span>Enter Studios</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="gateway-footer">
        <p>Government of Rajasthan Initiative</p>
      </div>
    </div>
  );
}