import { ArrowRight, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

export default function WhoItsForSection() {
  return (
    <section id="join" className="section-container bg-gray-50">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">Is This You?</p>
            <h2 className="section-title">Who It's For</h2>
            <div className="section-divider mb-4"></div>
            <p className="section-subtitle">
              Built for IT students who want more than lectures — and are ready to prove it.
            </p>
          </div>
        </Reveal>
        <Reveal>
        <div className="candidate-panel">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Ideal Candidates</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-red-700 mb-4 text-lg">Academic Background</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>2nd to 4th year IT students</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Strong academic standing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Genuine passion for technology</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-red-700 mb-4 text-lg">Career Interests</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Industry career preparation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Technical skill development</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Graduate studies and research</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-red-700 mt-1.5 flex-shrink-0" />
                  <span>Leadership opportunities</span>
                </li>
              </ul>
            </div>
          </div>
          {/* Strong closing CTA — gradient banner within the brand palette */}
          <div className="cta-banner">
            <h4 className="font-display text-xl md:text-2xl font-bold mb-3">
              Ready to invest in your growth?
            </h4>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6">
              SEICI members want practical exposure, sharp discussion, and hands-on
              experience that holds up in the real world. If that's you, we want to hear
              from you.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-red-800 font-semibold rounded-full transition-transform duration-300 hover:-translate-y-0.5"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
