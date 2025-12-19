import bannerImage from '../images/variflag2.jpg';

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-overlay"></div>
      <img
        src={bannerImage}
        alt="York University Campus"
        className="hero-image"
      />
      <div className="hero-content">
        <div className="text-center text-white px-6">
          <div className="hero-badge">
            <span className="text-white font-semibold text-sm">School of Information Technology</span>
          </div>
          <h1 className="hero-title">
            Student Excellence in<br />
            ITEC Initiative
          </h1>
          <p className="hero-description">
            A student-led, faculty-supported excellence initiative at York University
          </p>
        </div>
      </div>
    </section>
  );
}
