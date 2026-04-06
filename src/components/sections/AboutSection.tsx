import { Mail, Phone, MapPin, CheckCircle, Download } from "lucide-react";
import type { AboutProfile } from "@/types";

export default function AboutSection({ profile }: { profile: AboutProfile | null }) {
  if (!profile) return null;

  const details = [
    { icon: Mail,        value: profile.email,    href: `mailto:${profile.email}` },
    { icon: Phone,       value: profile.phone,    href: `tel:${profile.phone}` },
    { icon: MapPin,      value: profile.location, href: null },
    { icon: CheckCircle, value: `${profile.years_of_experience}+ Years Experience`, href: null },
  ].filter((d) => d.value);

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__inner">
          {/* Avatar */}
          <div className="about__avatar-wrap">
            <div className="about__avatar">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} />
              ) : (
                <div className="about__avatar-placeholder">
                  {profile.name.charAt(0)}
                </div>
              )}
            </div>
            {profile.is_available && (
              <div className="about__available">
                <span className="about__available-dot" />
                Open to work
              </div>
            )}
          </div>

          {/* Content */}
          <div className="about__content">
            <span className="section-tag">// About Me</span>
            <h2 className="section-heading">WHO I AM</h2>

            <p className="about__bio">{profile.bio}</p>

            <div className="about__details">
              {details.map(({ icon: Icon, value, href }) => (
                <div key={value} className="about__detail">
                  <span className="about__detail-icon">
                    <Icon size={15} />
                  </span>
                  {href ? (
                    <a href={href}>{value}</a>
                  ) : (
                    <span>{value}</span>
                  )}
                </div>
              ))}
            </div>

            {profile.resume_url && (
              <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Download size={15} />
                Download Resume
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
