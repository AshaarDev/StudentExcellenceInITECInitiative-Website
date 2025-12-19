import { ChevronRight } from 'lucide-react';

export default function WhoItsForSection() {
  return (
    <section id="join" className="section-container bg-gray-50">
      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">Who It's For</h2>
          <div className="section-divider mb-4"></div>
          <p className="section-subtitle">
            SEICI is designed for motivated IT students who seek more than traditional classroom learning.
          </p>
        </div>
        <div className="bg-gradient-to-br from-gray-50 to-white p-10 md:p-12 rounded-2xl shadow-lg max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Ideal Candidates</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-red-700 mb-4 text-lg">Academic Background</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>2nd to 4th year IT students</span>
                </li>
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Strong academic standing</span>
                </li>
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Genuine passion for technology</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-red-700 mb-4 text-lg">Career Interests</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Industry career preparation</span>
                </li>
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Technical skill development</span>
                </li>
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Graduate studies and research</span>
                </li>
                <li className="list-item">
                  <ChevronRight className="w-5 h-5 text-red-700 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Leadership opportunities</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 p-6 bg-red-50 rounded-xl border-l-4 border-red-700">
            <p className="text-gray-800 text-lg leading-relaxed">
              <strong className="text-red-700">Looking for more than lectures?</strong> SEICI members seek practical exposure,
              meaningful discussions, and hands-on experience that prepares them for real-world challenges. If you're ready to
              invest in your growth and be part of a community committed to excellence, SEICI is for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
