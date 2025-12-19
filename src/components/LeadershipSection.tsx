import { Users, GraduationCap, Award } from 'lucide-react';

export default function LeadershipSection() {
  return (
    <section className="section-container bg-gray-50">
      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">Leadership & Support</h2>
          <div className="section-divider"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="leadership-card">
            <div className="leadership-icon-container">
              <Users className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Student Leadership</h3>
            <p className="text-gray-600">
              Driven by passionate student leaders who organize events, facilitate discussions, and guide initiative direction.
            </p>
          </div>
          <div className="leadership-card">
            <div className="leadership-icon-container">
              <GraduationCap className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Faculty Involvement</h3>
            <p className="text-gray-600">
              Expert guidance from School of IT faculty who provide mentorship, resources, and academic perspective.
            </p>
          </div>
          <div className="leadership-card">
            <div className="leadership-icon-container">
              <Award className="leadership-icon" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Guest Contributors</h3>
            <p className="text-gray-600">
              Industry professionals and alumni who share expertise and provide real-world insights to enrich learning.
            </p>
          </div>
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            SEICI operates on principles of mentorship and collaborative guidance. Our leadership structure emphasizes
            support and development rather than hierarchy, ensuring every member has the opportunity to contribute and grow.
          </p>
        </div>
      </div>
    </section>
  );
}
