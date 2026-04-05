import { useState, useEffect } from 'react';
import { GraduationCap, Film, Menu, X, ChevronLeft, ArrowRightLeft } from 'lucide-react';
import './Navigation.css';

interface NavigationProps {
  currentMode: 'academy' | 'studios';
  onModeChange: () => void;
  onSwitchMode: () => void;
}

export function Navigation({ currentMode, onModeChange, onSwitchMode }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAcademy = currentMode === 'academy';
  const accentColor = isAcademy ? '#1F3C88' : '#00F0FF';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const academyLinks = [
    { label: 'Vision', id: 'academy-vision' },
    { label: 'Programs', id: 'academy-programs' },
    { label: 'Research', id: 'academy-research' },
    { label: 'Faculty', id: 'academy-faculty' },
    { label: 'Incubation', id: 'academy-incubation' },
  ];

  const studiosLinks = [
    { label: 'Infrastructure', id: 'studios-infrastructure' },
    { label: 'Industries', id: 'studios-industries' },
    { label: 'Security', id: 'studios-security' },
    { label: 'Global', id: 'studios-global' },
  ];

  const navLinks = isAcademy ? academyLinks : studiosLinks;

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''} ${currentMode}`}>
      <div className="nav-container">
        {/* Logo */}
        <button onClick={onModeChange} className="nav-logo">
          <span className="logo-main" style={{ color: accentColor }}>AISA</span>
          <span className="logo-divider">|</span>
          <span className="logo-sub">{isAcademy ? 'Academy' : 'Studios'}</span>
        </button>

        {/* Desktop Navigation */}
        <div className="nav-links desktop">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="nav-link"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mode Switcher */}
        <div className="nav-actions">
          <button 
            onClick={onSwitchMode}
            className="mode-switcher"
            style={{ 
              borderColor: accentColor,
              color: accentColor 
            }}
          >
            <ArrowRightLeft size={14} />
            <span>Switch to {isAcademy ? 'Studios' : 'Academy'}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <button onClick={onModeChange} className="nav-logo">
            <span className="logo-main" style={{ color: accentColor }}>AISA</span>
          </button>
          <button 
            className="mobile-menu-close"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="mobile-nav-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="mobile-nav-link"
            >
              {link.label}
            </button>
          ))}
        </div>

        <button 
          onClick={onSwitchMode}
          className="mobile-mode-switcher"
          style={{ background: accentColor }}
        >
          {isAcademy ? <Film size={18} /> : <GraduationCap size={18} />}
          <span>Switch to {isAcademy ? 'Studios' : 'Academy'}</span>
        </button>

        <button 
          onClick={onModeChange}
          className="mobile-back-btn"
        >
          <ChevronLeft size={18} />
          <span>Back to Gateway</span>
        </button>
      </div>
    </nav>
  );
}