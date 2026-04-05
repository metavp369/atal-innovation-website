import { useEffect, useRef } from 'react';
import { Clock, Cloud, Cpu, Zap, ArrowRight, Globe, Server, Monitor } from 'lucide-react';
import './StudiosGlobal.css';

export function StudiosGlobal() {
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

  const features = [
    {
      icon: Clock,
      title: '24/7 Operations',
      description: 'Round-the-clock production support with teams working across time zones to ensure continuous project progress.',
    },
    {
      icon: Cloud,
      title: 'Hybrid Cloud Rendering',
      description: 'Seamless integration of on-premise render farm with cloud resources for elastic scaling during peak demands.',
    },
    {
      icon: Cpu,
      title: 'Scalable Compute',
      description: 'On-demand compute resources that scale with your project needs, from small teams to enterprise workloads.',
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Optimized workflows and parallel processing capabilities ensure rapid delivery without compromising quality.',
    },
  ];

  const stats = [
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '<50ms', label: 'Latency' },
    { value: '10Gbps', label: 'Bandwidth' },
    { value: '∞', label: 'Scalability' },
  ];

  return (
    <section ref={sectionRef} id="studios-global" className="studios-global">
      <div className="section-container">
        {/* Section Header */}
        <div className="global-header reveal">
          <span className="section-label">Global Delivery Model</span>
          <h2 className="section-title">
            Scale Without
            <span className="title-accent"> Limits</span>
          </h2>
          <p className="section-description">
            Our hybrid infrastructure combines on-premise capabilities with cloud elasticity, 
            enabling us to handle projects of any scale with consistent quality and reliability.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="global-stats-bar reveal">
          {stats.map((stat, index) => (
            <div key={index} className="global-stat-item">
              <span className="global-stat-value">{stat.value}</span>
              <span className="global-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="global-features">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="global-feature-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Infrastructure Visual */}
        <div className="infrastructure-visual reveal">
          <div className="visual-content">
            <div className="visual-text">
              <h3 className="visual-title">
                <Globe size={28} />
                Global Infrastructure
              </h3>
              <p className="visual-description">
                Multi-region deployment with edge locations ensuring low-latency access 
                and data sovereignty compliance for clients worldwide.
              </p>
              <div className="visual-features">
                <div className="visual-feature">
                  <Server size={18} />
                  <span>On-Premise Render Farm</span>
                </div>
                <div className="visual-feature">
                  <Cloud size={18} />
                  <span>Multi-Cloud Integration</span>
                </div>
                <div className="visual-feature">
                  <Monitor size={18} />
                  <span>Remote Collaboration Tools</span>
                </div>
              </div>
            </div>
            <div className="visual-graphic">
              <div className="globe-container">
                <div className="globe">
                  <div className="globe-ring ring-1"></div>
                  <div className="globe-ring ring-2"></div>
                  <div className="globe-ring ring-3"></div>
                  <div className="globe-core">
                    <Globe size={48} strokeWidth={1} />
                  </div>
                </div>
                <div className="connection-lines">
                  <div className="line line-1"></div>
                  <div className="line line-2"></div>
                  <div className="line line-3"></div>
                </div>
                <div className="node node-1">IN</div>
                <div className="node node-2">UAE</div>
                <div className="node node-3">EU</div>
                <div className="node node-4">US</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="global-cta reveal">
          <div className="cta-content">
            <h3 className="cta-title">Ready to Scale Your Production?</h3>
            <p className="cta-description">
              Get in touch to discuss how our global infrastructure can support your 
              next project with unmatched reliability and performance.
            </p>
            <button className="cta-button">
              <span>Start a Project</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}