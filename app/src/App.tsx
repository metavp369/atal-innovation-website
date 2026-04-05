import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Gateway } from './sections/Gateway';
import { AcademyHero } from './sections/academy/AcademyHero';
import { AcademyVision } from './sections/academy/AcademyVision';
import { AcademyPrograms } from './sections/academy/AcademyPrograms';
import { AcademyResearch } from './sections/academy/AcademyResearch';
import { AcademyFaculty } from './sections/academy/AcademyFaculty';
import { AcademyIncubation } from './sections/academy/AcademyIncubation';
import { StudiosHero } from './sections/studios/StudiosHero';
import { StudiosInfrastructure } from './sections/studios/StudiosInfrastructure';
import { StudiosIndustries } from './sections/studios/StudiosIndustries';
import { StudiosSecurity } from './sections/studios/StudiosSecurity';
import { StudiosGlobal } from './sections/studios/StudiosGlobal';
import { Footer } from './sections/Footer';
import './App.css';

type Mode = 'gateway' | 'academy' | 'studios';

function App() {
  const [mode, setMode] = useState<Mode>('gateway');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleModeSelect = (selectedMode: 'academy' | 'studios') => {
    setMode(selectedMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToGateway = () => {
    setMode('gateway');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-logo">
          <svg viewBox="0 0 200 80" className="logo-svg">
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="logo-text">
              AISA
            </text>
          </svg>
        </div>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`app ${mode}`}>
      {mode !== 'gateway' && (
        <Navigation 
          currentMode={mode} 
          onModeChange={handleBackToGateway}
          onSwitchMode={() => handleModeSelect(mode === 'academy' ? 'studios' : 'academy')}
        />
      )}
      
      <main className="main-content">
        {mode === 'gateway' && (
          <Gateway onSelect={handleModeSelect} />
        )}
        
        {mode === 'academy' && (
          <>
            <AcademyHero />
            <AcademyVision />
            <AcademyPrograms />
            <AcademyResearch />
            <AcademyFaculty />
            <AcademyIncubation />
          </>
        )}
        
        {mode === 'studios' && (
          <>
            <StudiosHero />
            <StudiosInfrastructure />
            <StudiosIndustries />
            <StudiosSecurity />
            <StudiosGlobal />
          </>
        )}
      </main>
      
      {mode !== 'gateway' && <Footer mode={mode} />}
    </div>
  );
}

export default App;