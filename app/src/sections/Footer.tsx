import { MapPin, Phone, Mail, Linkedin, Twitter, Youtube, Instagram, ExternalLink } from 'lucide-react';
import './Footer.css';

interface FooterProps {
  mode: 'academy' | 'studios';
}

export function Footer({ mode }: FooterProps) {
  const isAcademy = mode === 'academy';
  const accentColor = isAcademy ? '#1F3C88' : '#00F0FF';

  const quickLinks = isAcademy 
    ? [
        { label: 'Programs', href: '#academy-programs' },
        { label: 'Research', href: '#academy-research' },
        { label: 'Faculty', href: '#academy-faculty' },
        { label: 'Incubation', href: '#academy-incubation' },
        { label: 'Apply Now', href: '#' },
      ]
    : [
        { label: 'Infrastructure', href: '#studios-infrastructure' },
        { label: 'Industries', href: '#studios-industries' },
        { label: 'Security', href: '#studios-security' },
        { label: 'Global Delivery', href: '#studios-global' },
        { label: 'Book Studio', href: '#' },
      ];

  const resources = [
    { label: 'About AISA', href: '#' },
    { label: 'News & Events', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Kit', href: '#' },
    { label: 'Contact Us', href: '#' },
  ];

  return (
    <footer className={`footer ${mode}`}>
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text" style={{ color: accentColor }}>AISA</span>
              <span className="logo-divider">|</span>
              <span className="logo-sub">{isAcademy ? 'Academy' : 'Studios'}</span>
            </div>
            <p className="footer-tagline">
              {isAcademy 
                ? 'Building India\'s next generation of creative technologists.'
                : 'Global content processing and immersive technology hub.'}
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-column-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-column">
            <h4 className="footer-column-title">Resources</h4>
            <ul className="footer-links">
              {resources.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-column-title">Contact</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <MapPin size={16} />
                <span>Jaipur, Rajasthan, India</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+91 141 XXX XXXX</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@aisa.rajasthan.gov.in</span>
              </div>
            </div>
            <a href="#" className="footer-cta">
              <span>Get Directions</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Government Banner */}
        <div className="footer-government">
          <div className="gov-content">
            <div className="gov-emblem">
              <div className="emblem-placeholder">GoR</div>
            </div>
            <div className="gov-text">
              <span className="gov-label">An Initiative of</span>
              <span className="gov-name">Government of Rajasthan</span>
            </div>
          </div>
          <div className="gov-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Accessibility</a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Atal Innovation Studio & Accelerator (AISA). 
            All rights reserved.
          </p>
          <p className="credits">
            Designed with excellence for the future of AVGC-XR in India.
          </p>
        </div>
      </div>
    </footer>
  );
}