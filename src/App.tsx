import Navigation from './components/Navigation';
import HeroBanner from './components/HeroBanner';
import AboutSection from './components/AboutSection';
import MissionVisionSection from './components/MissionVisionSection';
import ActivitiesSection from './components/ActivitiesSection';
import LeadershipSection from './components/LeadershipSection';
import TeamSection from './components/TeamSection';
import WhoItsForSection from './components/WhoItsForSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import SectionDivider from './components/SectionDivider';
import './styles.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroBanner />
      <SectionDivider color="text-white" />
      <AboutSection />
      <SectionDivider color="text-gray-50" />
      <MissionVisionSection />
      <SectionDivider color="text-white" />
      <ActivitiesSection />
      <SectionDivider color="text-gray-50" />
      <LeadershipSection />
      <SectionDivider color="text-white" />
      <TeamSection />
      <SectionDivider color="text-gray-50" />
      <WhoItsForSection />
      <SectionDivider color="text-white" />
      <ContactSection />
      <SectionDivider color="text-gray-950" />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
