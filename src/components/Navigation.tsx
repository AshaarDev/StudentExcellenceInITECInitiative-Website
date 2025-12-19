import logo from '../images/transparent-logo.png';

export default function Navigation() {
  return (
    <nav className="nav-bar">
      <div className="nav-container">
        <div className="nav-logo-section">
          <img
            src={logo}
            alt="SEICI Logo"
            className="nav-logo-image"
          />
          <div>
            <h1 className="nav-title">Student Excellence in ITEC Initiative</h1>
            <p className="nav-subtitle">York University</p>
          </div>
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">
            About
            <span className="nav-link-underline"></span>
          </a>
          <a href="#mission" className="nav-link">
            Mission
            <span className="nav-link-underline"></span>
          </a>
          <a href="#activities" className="nav-link">
            Activities
            <span className="nav-link-underline"></span>
          </a>
          <a href="#team" className="nav-link">
            Team
            <span className="nav-link-underline"></span>
          </a>
          <a href="#contact" className="nav-link">
            Contact
            <span className="nav-link-underline"></span>
          </a>
        </div>
      </div>
    </nav>
  );
}
