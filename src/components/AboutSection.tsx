import { Users, Target, TrendingUp, BookOpen } from 'lucide-react';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: Users,
    title: 'Small Cohort',
    description: 'A deliberately small group where every member is known, challenged, and supported.',
  },
  {
    icon: Target,
    title: 'Career Ready',
    description: 'Industry-aligned preparation — from interviews to the habits top teams expect.',
  },
  {
    icon: TrendingUp,
    title: 'Technical Growth',
    description: 'Hands-on projects and real tooling, not just theory from slides.',
  },
  {
    icon: BookOpen,
    title: 'Faculty Backed',
    description: 'Direct mentorship from School of IT professors invested in your trajectory.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-container bg-white">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">The Program</p>
            <h2 className="section-title">About SEICI</h2>
            <div className="section-divider"></div>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <Reveal>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The Student Excellence in ITEC Initiative (SEICI) is a select, pilot-based
              program within York University's School of Information Technology — built to
              develop the next generation of IT leaders, engineers, and researchers.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Through biweekly sessions and a tightly structured small-cohort model, SEICI
              brings together the most motivated junior and senior IT students for hands-on
              learning, sharp discussion, and collaborative growth.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We choose depth over scale: career readiness, practical skills, industry
              exposure, and clear pathways into research and graduate studies.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {FEATURES.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 100}>
                <div className="feature-card h-full">
                  <div className="icon-chip">
                    <feature.icon className="feature-icon" />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
