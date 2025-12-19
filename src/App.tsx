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
import './styles.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroBanner />
      <AboutSection />
      <MissionVisionSection />
      <ActivitiesSection />
      <LeadershipSection />
      <TeamSection />
      <WhoItsForSection />
      <ContactSection />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
