import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BackgroundBrushMarks } from './components/BackgroundBrushMarks';
import { NawazHeader } from './components/NawazHeader';
import { NawazLanding } from './components/NawazLanding';
import { ServicesPage } from './components/ServicesPage';
import { SubPages } from './components/SubPages';
import { WorkPage } from './components/WorkPage';
import type { PageId } from './data/nawazContent';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'testimonials',
  'work',
  'contact',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      setActivePage(VALID_PAGES.includes(hash) ? hash : 'home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const nextHash = page === 'home' ? '#home' : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (activePage === 'about') {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#FEF4E4] text-[#313030]">
        <main id="main-content">
          <AboutPage onNavigate={handleNavigate} />
        </main>
      </div>
    );
  }

  if (activePage === 'work') {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#FEF4E4] text-[#313030]">
        <main id="main-content">
          <WorkPage onNavigate={handleNavigate} />
        </main>
      </div>
    );
  }

  if (activePage === 'services') {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#FEF4E4] text-[#313030]">
        <main id="main-content">
          <ServicesPage onNavigate={handleNavigate} />
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FEF4E4] text-[#313030]">
      <BackgroundBrushMarks />

      <NawazHeader activePage={activePage} onNavigate={handleNavigate} />

      <main id="main-content">
        {activePage === 'home' ? (
          <NawazLanding onNavigate={handleNavigate} />
        ) : (
          <SubPages activePage={activePage} onNavigate={handleNavigate} />
        )}
      </main>
    </div>
  );
}
