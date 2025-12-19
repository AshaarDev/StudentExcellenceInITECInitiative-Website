import { Linkedin } from 'lucide-react';
import ashaarPhoto from '../images/pfps/normalpfp.jpg';
import pouyaPhoto from '../images/pfps/pouya.jpg';
import zoePhoto from '../images/pfps/zoe.jpg';
import arikPhoto from '../images/pfps/arik.jpg';

export default function TeamSection() {
  const team = [
    {
      name: 'Ashaar Naqvi',
      role: 'President',
      email: 'naqvi21@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/ashaar-naqvi/',
      photo: ashaarPhoto
    },
    {
      name: 'Pouya Farmahini Farahani',
      role: 'Co-President',
      email: 'pouya04@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/pouya-fara/',
      photo: pouyaPhoto
    },
    {
      name: 'Zoe Kim',
      role: 'Vice President',
      email: 'mkim1211@my.yorku.ca',
      linkedin: 'https://www.linkedin.com/in/zoe-kim12/',
      photo: zoePhoto
    },
    {
      name: 'Arik Senderovich',
      role: 'Faculty Advisor',
      email: 'sariks@yorku.ca',
      linkedin: 'https://www.linkedin.com/in/arik-senderovich-a6305960/',
      photo: arikPhoto
    }
  ];

  return (
    <section id="team" className="section-container bg-white">
      <div className="content-container">
        <div className="section-header">
          <h2 className="section-title">Meet the Team</h2>
          <div className="section-divider mb-4"></div>
          <p className="section-subtitle">
            Our dedicated team members bring diverse expertise and passion to drive SEICI forward.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.photo} alt={member.name} className="team-photo" />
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
          ))}
        </div>
      </div>
    </section>
  );
}
