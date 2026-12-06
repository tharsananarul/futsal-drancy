import Hero from '../components/home/Hero';
import CalendarSection from '../components/home/CalendarSection';
import LatestNews from '../components/home/LatestNews';
import RecruitmentSection from '../components/home/RecruitmentSection';
import ClubInfoSection from '../components/home/ClubInfoSection';
import PartnersSection from '../components/home/PartnersSection';

export default function Home() {
  return (
    <div className="home-sections flex flex-col bg-navy-dark">
      <Hero />
      <CalendarSection />
      <LatestNews />
      <RecruitmentSection />
      <ClubInfoSection />
      <PartnersSection />
    </div>
  );
}
