import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import bannerImage from '../images/variflag2.jpg';

/**
 * Cinematic full-viewport hero. The old blur filter was replaced
 * with a layered dark gradient — visually richer and cheaper to render.
 */
export default function HeroBanner() {
  return (
    <section id="top" className="hero-banner">
      <img src={bannerImage} alt="York University campus" className="hero-image" />
      <div className="hero-overlay"></div>

      {/* Ambient glow orbs for depth */}
      <div className="hero-glow w-72 h-72 sm:w-96 sm:h-96 bg-red-600/25 -top-16 -left-16 animate-float"></div>
      <div className="hero-glow w-80 h-80 sm:w-[480px] sm:h-[480px] bg-red-500/15 bottom-0 -right-24"></div>

      <div className="hero-content">
        <div className="hero-badge animate-fade-up">
          <Sparkles className="w-4 h-4 text-red-300" />
          <span className="text-white/90 font-semibold text-xs sm:text-sm tracking-wide">
            York University · School of Information Technology
          </span>
        </div>

        <h1 className="hero-title animate-fade-up" style={{ animationDelay: '100ms' }}>
          Student Excellence in
          <br />
          <span className="hero-title-accent animate-gradient-shift">ITEC Initiative</span>
        </h1>

        <p className="hero-description animate-fade-up" style={{ animationDelay: '200ms' }}>
          Where York's most driven IT students train for industry, research, and
          leadership — a select, faculty-backed cohort built on depth over scale.
        </p>

        <div className="hero-cta-row animate-fade-up" style={{ animationDelay: '300ms' }}>
          <a href="#contact" className="btn-primary">
            Join the Cohort
            <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#about" className="btn-ghost">
            Explore the Program
          </a>
        </div>

        {/* Credibility stat strip */}
        <div className="hero-stats animate-fade-up" style={{ animationDelay: '400ms' }}>
          <div>
            <div className="hero-stat-value">Select</div>
            <div className="hero-stat-label">Small Cohort</div>
          </div>
          <div>
            <div className="hero-stat-value">Biweekly</div>
            <div className="hero-stat-label">Sessions</div>
          </div>
          <div>
            <div className="hero-stat-value">Faculty</div>
            <div className="hero-stat-label">Backed</div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to About section">
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
