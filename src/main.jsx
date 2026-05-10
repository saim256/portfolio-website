import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Mail,
  Menu,
  Send,
  X
} from "lucide-react";
import "./styles.css";

const navItems = ["About", "Projects", "Skills", "Contact"];

const projects = [
  {
    name: "Analytics Dashboard",
    description: "Operational metrics dashboard with real-time filters, saved views, and CSV export.",
    stack: "React / Node / PostgreSQL"
  },
  {
    name: "Booking Workflow",
    description: "Multi-step reservation flow with availability checks and admin review states.",
    stack: "Next.js / Prisma / Stripe"
  },
  {
    name: "Automation Toolkit",
    description: "Internal scripts and UI utilities for recurring data-cleanup and QA tasks.",
    stack: "Python / FastAPI / Playwright"
  }
];

const skills = [
  { name: "Frontend Architecture", level: 92, group: "React, routing, accessibility" },
  { name: "API Design", level: 86, group: "REST, validation, auth flows" },
  { name: "Data Modeling", level: 78, group: "SQL schemas, migrations, reporting" },
  { name: "Testing", level: 82, group: "Unit, integration, browser checks" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    if (!submitted) return {};
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.subject.trim()) next.subject = "Subject is required.";
    if (form.message.trim().length < 20) next.message = "Message must be at least 20 characters.";
    return next;
  }, [form, submitted]);

  const hasErrors = Object.keys(errors).length > 0;

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submitForm(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Portfolio home">
          AM
        </a>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow">Full-stack developer</p>
          <h1>Alex Morgan</h1>
          <p>
            I build practical web applications with clear user flows, reliable data handling, and interfaces that stay fast under real use.
          </p>
          <div className="actions">
            <a className="primary-action" href="#contact">
              <Mail size={18} /> Contact
            </a>
            <a className="secondary-action" href="/resume.pdf">
              <Download size={18} /> Resume
            </a>
          </div>
        </div>
        <div className="profile-panel" aria-label="Profile summary">
          <div className="portrait">AM</div>
          <dl>
            <div>
              <dt>Focus</dt>
              <dd>Product engineering</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Remote</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>Open to projects</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <BriefcaseBusiness size={22} />
          <h2>About</h2>
        </div>
        <p>
          I work across frontend, backend, and deployment details to turn product requirements into maintainable releases. Recent work includes dashboards, booking flows, admin tools, and data-heavy workflow software.
        </p>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <Code2 size={22} />
          <h2>Projects</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span>{project.stack}</span>
              <a href="#contact">
                Discuss <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <Github size={22} />
          <h2>Skills</h2>
        </div>
        <div className="skills-list">
          {skills.map((skill) => (
            <article className="skill-row" key={skill.name}>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.group}</p>
              </div>
              <div className="meter" aria-label={`${skill.name} ${skill.level}%`}>
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <Mail size={22} />
          <h2>Contact</h2>
        </div>
        <form className="contact-form" onSubmit={submitForm} noValidate>
          <label>
            Name
            <input name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} />
            {errors.name && <span>{errors.name}</span>}
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} aria-invalid={Boolean(errors.email)} />
            {errors.email && <span>{errors.email}</span>}
          </label>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={updateField} aria-invalid={Boolean(errors.subject)} />
            {errors.subject && <span>{errors.subject}</span>}
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={updateField} aria-invalid={Boolean(errors.message)} />
            {errors.message && <span>{errors.message}</span>}
          </label>
          <button type="submit">
            <Send size={18} /> Submit
          </button>
          {submitted && !hasErrors && <p className="success">Message is ready to send when backend integration is added.</p>}
        </form>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
