"use client";
import { useState } from "react";
import { Send, Mail, MapPin, Github, Linkedin } from "lucide-react";
import toast from "react-hot-toast";
import { sendContactMessage } from "@/lib/api";
import type { ContactFormData, AboutProfile } from "@/types";

const EMPTY: ContactFormData = { name: "", email: "", subject: "", message: "" };

export default function ContactSection({ profile }: { profile: AboutProfile | null }) {
  const [form, setForm]     = useState<ContactFormData>(EMPTY);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await sendContactMessage(form);
      toast.success(res.message || "Message sent successfully!");
      setForm(EMPTY);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__header">
          <span className="section-tag">// Let&apos;s Talk</span>
          <h2 className="section-heading">GET IN TOUCH</h2>
        </div>
        <p className="contact__subtitle">
          Have a project in mind or just want to say hi? My inbox is always open.
        </p>

        <div className="contact__grid">
          {/* ── Left: Info ────────────────────────────────────────── */}
          <div className="contact__info">
            <div>
              <p className="contact__info-title">Contact Details</p>
              <div className="contact__items">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: profile?.email || "your@email.com",
                    href: `mailto:${profile?.email || "your@email.com"}`,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: profile?.location || "Your City, Country",
                    href: null,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="contact__item">
                    <div className="contact__item-icon">
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="contact__item-label">{label}</p>
                      <p className="contact__item-value">
                        {href ? <a href={href}>{value}</a> : value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="contact__info-title">Find Me Online</p>
              <div className="contact__socials">
                {[
                  { icon: Github,   href: profile?.github_url   || "#", label: "GitHub" },
                  { icon: Linkedin, href: profile?.linkedin_url || "#", label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-btn"
                  >
                    <Icon size={15} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact__note">
              <strong>⚡ Quick response:</strong> I typically reply within 24–48 hours.
              For urgent matters, email me directly.
            </div>
          </div>

          {/* ── Right: Form ───────────────────────────────────────── */}
          <div className="contact__form-wrap">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">Your Name <span>*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email Address <span>*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="subject">Subject <span>*</span></label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Project Collaboration / Freelance Work..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">Message <span>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project, timeline, and any specific requirements..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="form-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="form-spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
