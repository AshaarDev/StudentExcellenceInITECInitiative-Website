import { Users, Target, TrendingUp, BookOpen } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section-container bg-white">
      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">About SEICI</h2>
          <div className="section-divider"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The Student Excellence in ITEC Initiative (SEICI) is a select, pilot-based program within York University's
              School of Information Technology designed to cultivate the next generation of IT leaders and professionals.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Through biweekly meetings and a carefully structured small cohort model, SEICI brings together motivated
              junior and senior IT students for hands-on learning, meaningful discussions, and collaborative growth.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We prioritize quality over quantity, focusing on career readiness, practical IT skills, industry exposure,
              and pathways to research and graduate studies.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="feature-card">
              <Users className="feature-icon" />
              <h3 className="feature-title">Small Cohort</h3>
              <p className="feature-description">Focused, intimate learning environment</p>
            </div>
            <div className="feature-card-gray">
              <Target className="feature-icon" />
              <h3 className="feature-title">Career Ready</h3>
              <p className="feature-description">Industry-aligned skills and preparation</p>
            </div>
            <div className="feature-card-gray">
              <TrendingUp className="feature-icon" />
              <h3 className="feature-title">Technical Growth</h3>
              <p className="feature-description">Hands-on projects and skill development</p>
            </div>
            <div className="feature-card">
              <BookOpen className="feature-icon" />
              <h3 className="feature-title">Faculty Support</h3>
              <p className="feature-description">Mentorship from experienced professors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
