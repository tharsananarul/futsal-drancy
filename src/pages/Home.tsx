import { useEffect, useRef } from 'react';
import { inView } from 'motion';
import { animate } from 'motion/mini';
import { useReducedMotion } from 'motion/react';
import Hero from '../components/home/Hero';
import CalendarSection from '../components/home/CalendarSection';
import LatestNews from '../components/home/LatestNews';
import RecruitmentSection from '../components/home/RecruitmentSection';
import ClubInfoSection from '../components/home/ClubInfoSection';
import PartnersSection from '../components/home/PartnersSection';

export default function Home() {
  const home = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !home.current) return;
    const sections = home.current.querySelectorAll<HTMLElement>('.match-heading, .fixture, .standings, .news-story, .teams-photo, .values-grid article, .partner-logo');
    return inView(sections, section => {
      const entrance = animate(section, {
        opacity: [0.65, 1], transform: ['translateY(22px)', 'translateY(0)'],
      }, { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] });
      return () => entrance.complete();
    });
  }, [reduced]);

  return (
    <div ref={home} className="home-sections flex flex-col bg-navy-dark">
      <Hero />
      <CalendarSection />
      <LatestNews />
      <RecruitmentSection />
      <ClubInfoSection />
      <PartnersSection />
    </div>
  );
}
