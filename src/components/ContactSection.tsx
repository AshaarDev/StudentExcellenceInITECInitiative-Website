import { Mail, GraduationCap, ChevronRight, Users } from 'lucide-react';

export default function ContactSection() {
  const scrollToTeam = () => {
    const teamSection = document.getElementById('team');
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="section-container bg-white">
      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">Contact Us</h2>
          <div className="section-divider mb-4"></div>
          <p className="section-subtitle">
            Have questions about SEICI? We'd love to hear from you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="contact-card">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
            <div className="space-y-6">
              <div className="contact-info-item">
                <div className="contact-icon-container">
                  <Mail className="contact-icon" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <a href="mailto:studentexcellenceit@gmail.com" className="text-red-700 hover:text-red-800 transition-colors">
                    studentexcellenceit@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon-container">
                  <Users className="contact-icon" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email the Executives Directly</h4>
                  <p className="text-gray-600 mb-3">Connect with our leadership team for specific inquiries</p>
                  <button
                    onClick={scrollToTeam}
                    className="inline-flex items-center px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors"
                  >
                    View Team Contacts
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon-container">
                  <GraduationCap className="contact-icon" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600">School of Information Technology</p>
                  <p className="text-gray-600">York University</p>
                  <p className="text-gray-600">Toronto, Ontario</p>
                </div>
              </div>
            </div>
          </div>
          <div className="faq-card">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Questions</h3>
            <div className="space-y-4">
              <div>
                <h4 className="faq-question">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2" />
                  When do meetings happen?
                </h4>
                <p className="faq-answer">
                  SEICI hosts biweekly meetings throughout the academic year. Specific schedules are shared with members.
                </p>
              </div>
              <div>
                <h4 className="faq-question">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2" />
                  Who can participate?
                </h4>
                <p className="faq-answer">
                  SEICI is open to motivated IT students at York University, typically in their 2nd to 4th year.
                </p>
              </div>
              <div>
                <h4 className="faq-question">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2" />
                  How can I learn more?
                </h4>
                <p className="faq-answer">
                  Send us an email at studentexcellenceit@gmail.com and we'll be happy to provide more information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
