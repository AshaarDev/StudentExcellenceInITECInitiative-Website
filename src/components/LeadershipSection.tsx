import { Users, GraduationCap, Award } from 'lucide-react';
import Reveal from './Reveal';

export default function LeadershipSection() {
  return (
    <section className="section-container bg-gray-50">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">How We Operate</p>
            <h2 className="section-title">Leadership & Support</h2>
            <div className="section-divider"></div>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
          <Reveal>
          <div className="leadership-card h-full">
            <div className="leadership-icon-container">
              <Users className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Student Leadership</h3>
            <p className="text-gray-600">
              Driven by passionate student leaders who organize events, facilitate discussions, and guide initiative direction.
            </p>
          </div>
          </Reveal>
          <Reveal delay={100}>
          <div className="leadership-card h-full">
            <div className="leadership-icon-container">
              <GraduationCap className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Faculty Involvement</h3>
            <p className="text-gray-600">
              Expert guidance from School of IT faculty who provide mentorship, resources, and academic perspective.
            </p>
          </div>
          </Reveal>
          <Reveal delay={200}>
          <div className="leadership-card h-full">
            <div className="leadership-icon-container">
              <Award className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Guest Contributors</h3>
            <p className="text-gray-600">
              Industry professionals and alumni who share expertise and provide real-world insights to enrich learning.
            </p>
          </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="pull-quote">
            <p className="text-lg text-gray-700 leading-relaxed">
              SEICI runs on mentorship, not hierarchy. Our structure is built around
              support and development — so every member has real room to contribute,
              lead, and grow.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
