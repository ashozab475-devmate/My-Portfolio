"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const mailto = `mailto:ashozab475@gmail.com?subject=${encodeURIComponent(
      form.subject || "Portfolio contact"
    )}&body=${encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )}`;
    window.location.href = mailto;
    setStatus("sent");
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="sec-head" style={{ justifyContent: "center" }}>
          <span className="sec-num">05</span>
          <h2 className="sec-title" style={{ width: "100%", textAlign: "center" }}>
            Get In Touch
          </h2>
        </div>

        <div className="contact-grid">
          {/* Left: contact info */}
          <div className="contact-info">
            <h3>Contact Information</h3>

            <p className="contact-row">
              <span className="contact-label">Email:</span>
              <a href="mailto:ashozab475@gmail.com" className="contact-link">
                ashozab475@gmail.com
              </a>
            </p>
            <p className="contact-row">
              <span className="contact-label">Phone:</span>
              <span>+92-3264848003</span>
            </p>

            <h4>Connect with me</h4>
            <div className="social-row">
              <a
                href="https://github.com/ashozab475-devmate/My-Real-Estate-Project"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.28 5.68.42.36.78 1.07.78 2.16 0 1.56-.02 2.82-.02 3.2 0 .31.21.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ali-shozab-73001b334/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.5-2.26 3.09V21h-4V9Z" />
                </svg>
              </a>
              <a
                href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                className="social-icon"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.1L19.8 6H4.2ZM4 8.2V18h16V8.2l-8 6.27L4 8.2Z" />
                </svg>
              </a>
            </div>

            <h4>Languages</h4>
            <p className="lang-row">English: Professional working proficiency</p>
            <p className="lang-row">Urdu: Native</p>
          </div>

          {/* Right: contact form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn primary send-btn">
              {status === "sent" ? "Opening your email…" : "Send Message"}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M2 21 23 12 2 3l0 7 15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
