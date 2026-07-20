import { Briefcase, Code, MessageSquare, Users, BookOpen, Lightbulb, Target, TrendingUp } from 'lucide-react';
import Reveal from './Reveal';

export default function ActivitiesSection() {
  const activities = [
    {
      icon: Briefcase,
      title: 'Industry Workshops',
      description: 'Hands-on workshops focused on job readiness, resume building, interview prep, and professional development.'
    },
    {
      icon: Code,
      title: 'Technical Skill Sessions',
      description: 'Learn practical development tools and industry-standard workflows used by IT professionals.'
    },
    {
      icon: MessageSquare,
      title: 'Tech Debates',
      description: 'Engaging discussions on ethical issues in technology, emerging trends, and critical industry challenges.'
    },
    {
      icon: Users,
      title: 'Guest Speakers',
      description: 'Learn from professors, alumni, and industry leaders who share insights on career paths and real-world experiences.'
    },
    {
      icon: BookOpen,
      title: 'Research Discussions',
      description: 'Explore cutting-edge research papers, academic methodologies, and pathways to graduate studies in IT.'
    },
    {
      icon: Lightbulb,
      title: 'Peer Tech Talks',
      description: 'Student-led presentations on projects, technologies, and innovations, fostering knowledge sharing and public speaking skills.'
    },
    {
      icon: Target,
      title: 'Tech Workshops',
      description: 'Practical workshops on professional tools, resume crafting, portfolio building, and other essential career skills.'
    },
    {
      icon: TrendingUp,
      title: 'Networking Events',
      description: 'Connect with industry professionals, attend conferences, and build relationships that extend beyond campus.'
    }
  ];

  return (
    <section id="activities" className="section-container bg-white">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">Inside the Cohort</p>
            <h2 className="section-title">What Members Do</h2>
            <div className="section-divider mb-4"></div>
            <p className="section-subtitle">
              Structured sessions engineered for growth — every meeting sharpens a skill,
              a perspective, or a professional edge.
            </p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {activities.map((activity, index) => (
            <Reveal key={activity.title} delay={(index % 3) * 100}>
              <div className="activity-card h-full">
                <div className="activity-icon-container">
                  <activity.icon className="activity-icon" />
                </div>
                <h3 className="activity-title">{activity.title}</h3>
                <p className="activity-description">{activity.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
