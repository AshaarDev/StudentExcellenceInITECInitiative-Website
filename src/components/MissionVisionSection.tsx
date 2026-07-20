import { Target, Lightbulb, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

export default function MissionVisionSection() {
  return (
    <section id="mission" className="section-container bg-gray-50">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">Why We Exist</p>
            <h2 className="section-title">Mission & Vision</h2>
            <div className="section-divider"></div>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Reveal>
          <div className="mission-card h-full">
            <div className="icon-container">
              <Target className="w-8 h-8 text-red-700" />
            </div>
            <h3 className="card-title">Our Mission</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Equip IT students with real-world skills that extend beyond the classroom</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Bridge the gap between academic learning and industry expectations</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Build confidence, competence, and professionalism in every member</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Foster a culture of continuous learning and collaborative excellence</span>
              </li>
            </ul>
          </div>
          </Reveal>
          <Reveal delay={150}>
          <div className="vision-card h-full">
            <div className="icon-container-white">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <h3 className="card-title-white">Our Vision</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Create a tight-knit community of high-performing IT students committed to excellence</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Prepare members for successful careers in industry, research, and leadership roles</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Establish SEICI as a flagship excellence initiative within the School of IT</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 mt-1.5 flex-shrink-0" />
                <span>Set a new standard for student-led initiatives in technology education</span>
              </li>
            </ul>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
