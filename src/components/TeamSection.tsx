import { Linkedin, Users, GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import ashaarPhoto from '../images/pfps/normalpfp.jpg';
import diegoImage from '../images/pfps/diegoimage.jpg';
import zoePhoto from '../images/pfps/zoe.jpg';
import arikPhoto from '../images/pfps/arik.jpg';
import stephenPhoto from '../images/pfps/stephenPhoto.jpg';

export default function TeamSection() {
  const presidents = [
    {
      name: 'Ashaar Naqvi',
      role: 'President',
      email: 'naqvi21@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/ashaar-naqvi/',
      photo: ashaarPhoto
    },
    {
      name: 'Diego Andre Gomez Ruiz',
      role: 'Co-President',
      email: 'diangoru@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/diego-andre-gomez-ruiz-531287313/',
      photo: diegoImage
    },
    {
      name: 'Zoe Kim',
      role: 'Vice President',
      email: 'mkim1211@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/zoe-kim12/',
      photo: zoePhoto
    }
  ];

  const advisors = [
    {
      name: 'Arik Senderovich',
      role: 'Faculty Advisor',
      email: 'sariks@yorku.ca',
      linkedin: 'https://www.linkedin.com/in/arik-senderovich-a6305960/',
      photo: arikPhoto
    },
    {
      name: 'Stephen Chen',
      role: 'Faculty Advisor',
      email: 'sychen@yorku.ca',
      linkedin: 'https://www.linkedin.com/in/stephen-c-55037356/',
      photo: stephenPhoto
    }
  ];

  const renderMember = (member: typeof presidents[0], index: number) => (
    <Reveal key={member.name} delay={index * 100}>
      <div className="team-card h-full">
        {/* Aspect-ratio wrapper keeps photos uniform; lazy-loaded (below the fold) */}
        <div className="team-photo-wrap">
          <img
            src={member.photo}
            alt={member.name}
            className="team-photo"
            loading="lazy"
            decoding="async"
          />
          <div className="team-photo-overlay"></div>
        </div>
        <div className="team-info">
          <h3 className="team-name">{member.name}</h3>
          <p className="team-role">{member.role}</p>
          <a href={`mailto:${member.email}`} className="team-email">
            {member.email}
          </a>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="team-linkedin"
          >
            <Linkedin className="w-4 h-4 mr-1" />
            LinkedIn
          </a>
        </div>
      </div>
    </Reveal>
  );

  return (
    <section id="team" className="section-container bg-white">
      <div className="content-container">
        <Reveal>
          <div className="section-header">
            <p className="section-eyebrow">Our People</p>
            <h2 className="section-title">Meet the Team</h2>
            <div className="section-divider mb-4"></div>
            <p className="section-subtitle">
              The leaders and mentors driving SEICI forward — reach out to any of us directly.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="team-group-label">
            <span className="team-group-line" />
            <span className="team-group-badge">
              <Users className="w-4 h-4" />
              Student Leadership
            </span>
            <span className="team-group-line" />
          </div>
          <p className="team-group-subtitle">
            Student-run and student-led — the team behind every decision, event, and initiative.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {presidents.map((member, index) => renderMember(member, index))}
        </div>

        <Reveal>
          <div className="team-group-label">
            <span className="team-group-line" />
            <span className="team-group-badge">
              <GraduationCap className="w-4 h-4" />
              Faculty &amp; Mentorship
            </span>
            <span className="team-group-line" />
          </div>
          <p className="team-group-subtitle">
            Available on-call for guidance, support, and expertise whenever we need it.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-2xl mx-auto">
          {advisors.map((member, index) => renderMember(member, index))}
        </div>
      </div>
    </section>
  );
}
