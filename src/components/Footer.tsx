import logo from '../images/transparent-logo.png';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="content-container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo-section">
              <img
                src={logo}
                alt="SEICI Logo"
                className="footer-logo"
              />
              <div>
                <h3 className="footer-title">SEICI</h3>
                <p className="footer-subtitle">Student Excellence in ITEC Initiative</p>
              </div>
            </div>
            <p className="footer-description">
              Empowering IT students through excellence, collaboration, and practical learning.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#about" className="footer-link">About SEICI</a></li>
              <li><a href="#mission" className="footer-link">Mission & Vision</a></li>
              <li><a href="#activities" className="footer-link">Activities</a></li>
              <li><a href="#team" className="footer-link">Meet the Team</a></li>
              <li><a href="#contact" className="footer-link">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="footer-subtitle mb-2">School of Information Technology</p>
            <p className="footer-subtitle mb-2">York University</p>
            <a href="mailto:studentexcellenceit@gmail.com" className="text-red-500 hover:text-red-400 transition-colors text-sm">
              studentexcellenceit@gmail.com
            </a>
          </div>
        </div>
        <div className="footer-divider">
          <p>A student-led initiative at York University's School of Information Technology. Building excellence together since {new Date().getFullYear()}.</p>
        </div>
      </div>
    </footer>
  );
}
