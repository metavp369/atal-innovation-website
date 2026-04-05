import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Users, Award, Sparkles } from 'lucide-react';
import './AcademyHero.css';

export function AcademyHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const content = contentRef.current;
    if (!hero || !content) return;

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      if (scrollY < heroHeight) {
        const parallaxElements = hero.querySelectorAll('.parallax');
        parallaxElements.forEach((el, i) => {
          const speed = 0.1 * (i + 1);
          (el as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: BookOpen, value: '15+', label: 'Programs' },
    { icon: Users, value: '500+', label: 'Students' },
    { icon: Award, value: '50+', label: 'Industry Partners' },
    { icon: Sparkles, value: '100%', label: 'Placement Rate' },
  ];

  return (
    <section ref={heroRef} className="academy-hero">
      {/* Background Elements */}
      <div className="academy-hero-bg">
        <div className="hero-gradient parallax"></div>
        <div className="hero-grid parallax"></div>
        <div className="hero-blob blob-1 parallax"></div>
        <div className="hero-blob blob-2 parallax"></div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="academy-hero-content">
        <div className="section-container">
          {/* Badge */}
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Government of Rajasthan Initiative</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-heading">
            <span className="heading-line">Building India's</span>
            <span className="heading-line">Next Generation of</span>
            <span className="heading-line accent">Creative Technologists</span>
          </h1>

          {/* Subtext */}
          <p className="hero-subtext">
            A state-of-the-art AVGC-XR and immersive technology center under the 
            Government of Rajasthan, aligned with National AVGC-XR Policy and NEP 2020.
          </p>

          {/* CTAs */}
          <div className="hero-ctas">
            <button className="hero-btn hero-btn-primary">
              <span>Explore Programs</span>
              <ArrowRight size={18} />
            </button>
            <button className="hero-btn hero-btn-secondary">
              <span>Apply Now</span>
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">
                  <stat.icon size={20} strokeWidth={1.5} />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}