import { useEffect, useRef } from 'react';
import { Shield, Lock, FileCheck, Eye, Server, Fingerprint, CheckCircle } from 'lucide-react';
import './StudiosSecurity.css';

export function StudiosSecurity() {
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

  const securityFeatures = [
    {
      icon: FileCheck,
      title: 'NDA Workflow',
      description: 'Comprehensive non-disclosure agreements and legal frameworks to protect your intellectual property from day one.',
    },
    {
      icon: Lock,
      title: 'Encrypted File Transfer',
      description: 'End-to-end encrypted file transfer systems with AES-256 encryption for secure data movement.',
    },
    {
      icon: Shield,
      title: 'Data Compliance',
      description: 'Full compliance with GDPR, ISO 27001, and industry-specific data protection standards.',
    },
    {
      icon: Eye,
      title: 'Controlled Access',
      description: 'Biometric access control, CCTV monitoring, and restricted zone management for physical security.',
    },
  ];

  const certifications = [
    'ISO 27001 Certified',
    'GDPR Compliant',
    'MPAA Security Standards',
    'TPN Certified',
    'SOC 2 Type II',
  ];

  return (
    <section ref={sectionRef} id="studios-security" className="studios-security">
      <div className="section-container">
        {/* Section Header */}
        <div className="security-header reveal">
          <span className="section-label">Secure Operations</span>
          <h2 className="section-title">
            Enterprise-Grade
            <span className="title-accent"> Security</span>
          </h2>
          <p className="section-description">
            Your intellectual property is protected by military-grade security protocols, 
            compliance frameworks, and strict access controls at every level.
          </p>
        </div>

        {/* Security Features Grid */}
        <div className="security-grid">
          {securityFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="security-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="security-icon">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="security-title">{feature.title}</h3>
              <p className="security-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Security Infrastructure */}
        <div className="security-infrastructure reveal">
          <div className="infrastructure-content">
            <div className="infrastructure-visual">
              <div className="security-shield">
                <Shield size={64} strokeWidth={1} />
                <div className="shield-ring ring-1"></div>
                <div className="shield-ring ring-2"></div>
                <div className="shield-ring ring-3"></div>
              </div>
            </div>
            
            <div className="infrastructure-details">
              <h3 className="infrastructure-title">Security Infrastructure</h3>
              <p className="infrastructure-description">
                Our multi-layered security approach ensures your content remains protected 
                throughout the production lifecycle, from ingestion to final delivery.
              </p>
              
              <div className="security-layers">
                <div className="layer-item">
                  <div className="layer-icon">
                    <Fingerprint size={18} />
                  </div>
                  <div className="layer-info">
                    <span className="layer-name">Physical Security</span>
                    <span className="layer-desc">Biometric access, 24/7 monitoring</span>
                  </div>
                </div>
                
                <div className="layer-item">
                  <div className="layer-icon">
                    <Server size={18} />
                  </div>
                  <div className="layer-info">
                    <span className="layer-name">Network Security</span>
                    <span className="layer-desc">Air-gapped systems, VPN access</span>
                  </div>
                </div>
                
                <div className="layer-item">
                  <div className="layer-icon">
                    <Lock size={18} />
                  </div>
                  <div className="layer-info">
                    <span className="layer-name">Data Security</span>
                    <span className="layer-desc">Encryption at rest and in transit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="certifications reveal">
          <h3 className="certifications-title">Certifications & Compliance</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-item">
                <CheckCircle size={18} />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}