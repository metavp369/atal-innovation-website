import { useEffect, useRef } from 'react';
import { ArrowRight, Calendar, FolderKanban, Handshake, Globe } from 'lucide-react';
import './StudiosHero.css';

export function StudiosHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${particle.opacity})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 * (1 - distance / 150)})`;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const stats = [
    { icon: Calendar, value: '24/7', label: 'Operations' },
    { icon: FolderKanban, value: '500+', label: 'Projects Delivered' },
    { icon: Handshake, value: '100+', label: 'Global Clients' },
    { icon: Globe, value: '15+', label: 'Countries Served' },
  ];

  return (
    <section ref={heroRef} className="studios-hero">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="hero-canvas" />
      
      {/* Gradient Overlay */}
      <div className="hero-gradient-overlay"></div>
      
      {/* Grid Pattern */}
      <div className="hero-grid-pattern"></div>

      {/* Content */}
      <div className="studios-hero-content">
        <div className="section-container">
          {/* Badge */}
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            <span>Government of Rajasthan Initiative</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-heading">
            <span className="heading-line">Global Content Processing</span>
            <span className="heading-line accent">& Immersive Technology Hub</span>
          </h1>

          {/* Subtext */}
          <p className="hero-subtext">
            State-of-the-art production facility delivering world-class virtual production, 
            motion capture, VFX, and post-production services to global clients 24/7.
          </p>

          {/* CTAs */}
          <div className="hero-ctas">
            <button className="hero-btn hero-btn-primary">
              <span>Book Studio</span>
              <ArrowRight size={18} />
            </button>
            <button className="hero-btn hero-btn-secondary">
              <span>Submit Project</span>
            </button>
            <button className="hero-btn hero-btn-tertiary">
              <span>Partner With Us</span>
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

      {/* Decorative Elements */}
      <div className="hero-decoration deco-1"></div>
      <div className="hero-decoration deco-2"></div>
      <div className="hero-decoration deco-3"></div>
    </section>
  );
}