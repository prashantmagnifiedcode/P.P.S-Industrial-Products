'use client';

import React from 'react';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';

/** Fixed TopBar + Header with scroll-aware shadow. Isolated as the only client piece so pages can stay server-rendered. */
export default function SiteChrome() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <TopBar />
      <Header isScrolled={isScrolled} />
    </div>
  );
}
