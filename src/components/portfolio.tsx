"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { Github, Linkedin } from "./social-icons";
import { profile, projects, skillGroups, type Project } from "@/lib/portfolio";
import { HeroVisual } from "./hero-visual";
import { ProjectArt } from "./project-art";

const navigation = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];
const filters = [
  "All projects",
  "AI Systems",
  "Machine Learning",
  "Data Analytics",
];
const skillIcons = [Code2, BrainCircuit, ChartNoAxesCombined, Terminal];

function SectionLabel({
  children,
  index,
}: {
  children: React.ReactNode;
  index: string;
}) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <i />
      {children}
    </div>
  );
}

function SocialLink({
  kind,
  compact = false,
}: {
  kind: "github" | "linkedin";
  compact?: boolean;
}) {
  const Icon = kind === "github" ? Github : Linkedin;
  const label = kind === "github" ? "GitHub" : "LinkedIn";
  const url = profile[kind];
  return url ? (
    <a
      className={compact ? "social-icon" : "social-link"}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} profile (opens in a new tab)`}
    >
      <Icon size={17} />
      {!compact && (
        <>
          {label}
          <ArrowUpRight size={15} />
        </>
      )}
    </a>
  ) : (
    <span
      role="img"
      className={
        compact ? "social-icon pending-social" : "social-link pending-social"
      }
      title={`${label} profile link to be added`}
      aria-label={`${label} profile link to be added`}
    >
      <Icon size={17} />
      {!compact && (
        <>
          {label}
          <span className="pending-label">Coming soon</span>
        </>
      )}
    </span>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project) return;
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [project]);
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="dialog-content">
          <button
            className="dialog-close icon-button"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={20} />
          </button>
          <ProjectArt variant={project.visual} />
          <div className="dialog-body">
            <span className="eyebrow">
              {project.category} · PROJECT {project.number}
            </span>
            <h2 id="project-title">{project.title}</h2>
            <p>{project.context}</p>
            <div className="tags">
              {project.focus.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-details-grid">
              {[
                "Technology stack",
                "My role & process",
                "Results & evaluation",
                "Repository & live demo",
              ].map((label) => (
                <div key={label}>
                  <h3>{label}</h3>
                  <p>Details to be added</p>
                </div>
              ))}
            </div>
            <p className="disclosure">
              <BookOpen size={16} /> The illustration is conceptual. No metrics
              or implementation results are claimed.
            </p>
            <a
              href="#contact"
              className="button button-primary"
              onClick={onClose}
            >
              Discuss this project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }
    const draft = `Hi Ram Sai Jeevan,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
    setBusy(true);
    try {
      if (profile.email) {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(draft)}`;
        setStatus(
          "Email draft prepared. Review and send it in your email app.",
        );
      } else {
        await navigator.clipboard.writeText(draft);
        setStatus(
          "Message copied. Nothing has been sent; contact details will be added soon.",
        );
      }
    } catch {
      setStatus(
        "Clipboard access is unavailable. You can select and copy your message manually; nothing has been sent.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="contact-form">
      <div className="form-top">
        <h3>Have something in mind?</h3>
        <span>LET’S TALK</span>
      </div>
      <div className="form-row">
        <label htmlFor="contact-name">
          Your name
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            required
            maxLength={100}
          />
        </label>
        <label htmlFor="contact-email">
          Email address
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label htmlFor="contact-message">
        Your message
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me about your idea, project, or opportunity…"
          rows={4}
          required
          maxLength={5000}
        />
      </label>
      <div className="form-bottom">
        <p>
          {profile.email
            ? "Opens a draft in your email app."
            : "Email coming soon. Copy a draft to keep for later."}
        </p>
        <button className="button button-primary" type="submit" disabled={busy}>
          {profile.email ? "Prepare email" : "Copy message"}
          {profile.email ? <Send size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}

export function Portfolio() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [filter, setFilter] = useState("All projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    navigation.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  const visibleProjects = projects.filter(
    (project) => filter === "All projects" || project.category === filter,
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#home" aria-label="Ram Sai Jeevan home">
            r<span className="wordmark-letter">s</span>j
            <span className="wordmark-dot">.</span>
          </a>
          <nav
            className={mobileOpen ? "main-nav is-open" : "main-nav"}
            id="main-navigation"
            aria-label="Main navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMobileOpen(false);
                mobileToggle.current?.focus();
              }
            }}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  active === item.href ? "nav-link active" : "nav-link"
                }
                aria-current={active === item.href ? "location" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="header-resume"
            href={profile.resume}
            download="Paluvadi-Ram-Sai-Jeevan-Resume.pdf"
            aria-label="Download Resume PDF"
          >
            <Download size={15} /> Resume
          </a>
          <button
            className="menu-toggle icon-button"
            ref={mobileToggle}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="main-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <main id="main">
        <section
          className="hero container"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="live-dot" /> A CURIOUS MIND. A DATA-DRIVEN WORLD.
            </div>
            <p className="hero-intro">
              Hi, I’m <span>Ram Sai Jeevan</span>
              <span className="intro-dash"> —</span>
            </p>
            <h1 id="hero-title">
              Turning data into
              <br />
              <span className="gradient-text">meaningful</span>
              <br />
              intelligence<span className="heading-dot">.</span>
            </h1>
            <p className="hero-description">
              Exploring the possibilities of AI & Data Science.
              <br className="desktop-break" /> A portfolio of ideas,
              experiments, and intelligent solutions.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="button button-secondary">
                Let’s connect <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-actions resume-hero-actions">
              <a
                href={profile.resume}
                className="button button-secondary"
                download="Paluvadi-Ram-Sai-Jeevan-Resume.pdf"
              >
                Download Resume <Download size={17} />
              </a>
              <a
                href={profile.resume}
                className="button button-secondary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Resume (opens PDF in a new tab)"
              >
                View Resume <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="hero-socials">
              <SocialLink kind="github" compact />
              <SocialLink kind="linkedin" compact />
              <span className="social-divider" />
              <span>DRIVEN BY CURIOSITY. BUILT WITH PURPOSE.</span>
            </div>
          </div>
          <HeroVisual />
          <div className="hero-footer">
            <a href="#about">
              <span className="scroll-icon">
                <ArrowDown size={12} />
              </span>{" "}
              SCROLL TO EXPLORE
            </a>
            <span>
              AI <i /> DATA <i /> POSSIBILITIES
            </span>
          </div>
        </section>

        <div className="discipline-strip">
          <div className="container">
            <span>
              <BrainCircuit size={20} /> Artificial Intelligence
            </span>
            <i />
            <span>
              <ChartNoAxesCombined size={20} /> Data Science
            </span>
            <i />
            <span>
              <Layers3 size={20} /> Machine Learning
            </span>
            <i />
            <span>
              <Code2 size={20} /> Thoughtful Engineering
            </span>
          </div>
        </div>

        <section
          className="section container about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-visual">
            <div className="profile-monogram" aria-hidden="true">
              <span>R</span>
              <span>J</span>
              <div className="monogram-cross cross-one">+</div>
              <div className="monogram-cross cross-two">+</div>
            </div>
            <div className="profile-caption">
              <span className="live-dot" />
              <span>THE PERSON BEHIND THE PROJECTS</span>
            </div>
            <div className="name-card">
              <span>PALUVADI</span>
              <strong>Ram Sai Jeevan</strong>
              <p>AI & Data Science</p>
            </div>
          </div>
          <div className="about-copy">
            <SectionLabel index="01">A LITTLE ABOUT ME</SectionLabel>
            <h2 id="about-title">
              Curiosity is the start.
              <br />
              <span className="muted-heading">
                Possibility is the direction.
              </span>
            </h2>
            <p>
              This is my space to bring together work in artificial intelligence
              and data science — from understanding patterns to exploring how
              intelligent systems can solve practical problems.
            </p>
            <p>
              The projects below explore commerce, predictive maintenance,
              customer behavior, and expense forecasting. Each represents a
              different question that data can help us investigate.
            </p>
            <div className="about-note">
              <Sparkles size={18} />
              <p>
                A more personal introduction is on its way.
                <br />
                <span>
                  Background, interests, and career goals to be added.
                </span>
              </p>
            </div>
            <a href="#experience" className="text-link">
              Explore my journey <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section
          className="section section-tinted"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel index="02">THE TECHNICAL TOOLBOX</SectionLabel>
                <h2 id="skills-title">
                  Ideas need the right tools
                  <span className="heading-dot">.</span>
                </h2>
              </div>
              <p>
                A place for the technologies and techniques
                <br /> behind the work.
              </p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, i) => {
                const Icon = skillIcons[i];
                return (
                  <article className="skill-card" key={group.name}>
                    <span className="card-icon">
                      <Icon size={23} strokeWidth={1.5} />
                    </span>
                    <h3>{group.name}</h3>
                    <div className="skill-pills">
                      {group.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                    <span className="skill-caption">SUGGESTED TOOLBOX</span>
                  </article>
                );
              })}
            </div>
            <p className="section-note">
              <span className="note-dot" /> Skills shown are placeholders to
              confirm. No proficiency levels or experience claims are implied.
            </p>
          </div>
        </section>

        <section
          className="section container"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="section-heading">
            <div>
              <SectionLabel index="03">SELECTED WORK</SectionLabel>
              <h2 id="projects-title">
                From curiosity to creation<span className="heading-dot">.</span>
              </h2>
            </div>
            <p>
              Four projects. Different questions.
              <br /> One thread: finding possibilities in data.
            </p>
          </div>
          <div className="project-filter-row">
            <div className="project-filters" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  className={filter === item ? "filter active" : "filter"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  {item === "All projects" && <span>04</span>}
                </button>
              ))}
            </div>
            <span className="project-count" aria-live="polite">
              {String(visibleProjects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className={`project-card project-${project.color}`}
              >
                <button
                  className="project-image-button"
                  aria-label={`View ${project.title} details`}
                  onClick={() => setSelected(project)}
                >
                  <ProjectArt variant={project.visual} />
                  <span className="image-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
                <div className="project-body">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>/{project.number}</span>
                  </div>
                  <h3>
                    <button onClick={() => setSelected(project)}>
                      {project.title}
                    </button>
                  </h3>
                  <p>{project.description}</p>
                  <div className="project-bottom">
                    <div className="tags">
                      {project.focus.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <button
                      className="project-open"
                      aria-label={`Read about ${project.title}`}
                      onClick={() => setSelected(project)}
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="section-note">
            <span className="note-dot" /> Project overviews are based on titles.
            Implementation details, repositories, and verified outcomes are
            coming soon.
          </p>
        </section>

        <section
          className="section section-tinted"
          id="experience"
          aria-labelledby="journey-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel index="04">LEARNING & EXPERIENCE</SectionLabel>
                <h2 id="journey-title">
                  The journey behind the work
                  <span className="heading-dot">.</span>
                </h2>
              </div>
              <p>
                Building a foundation.
                <br /> Making room for what comes next.
              </p>
            </div>
            <div className="journey-grid">
              <article className="journey-card" id="education">
                <div className="journey-card-heading">
                  <span className="card-icon">
                    <GraduationCap size={23} />
                  </span>
                  <h3>Education</h3>
                  <span className="small-index">01</span>
                </div>
                <div className="timeline-entry">
                  <span className="timeline-dot" />
                  <span className="placeholder-badge">DETAILS TO BE ADDED</span>
                  <h4>Degree & specialization</h4>
                  <p>Institution name</p>
                  <span className="timeline-meta">Study period · Location</span>
                  <p className="journey-description">
                    A space for academic background, relevant coursework, and
                    verified achievements.
                  </p>
                </div>
              </article>
              <article className="journey-card" id="internships">
                <div className="journey-card-heading">
                  <span className="card-icon">
                    <BriefcaseBusiness size={23} />
                  </span>
                  <h3>Internships</h3>
                  <span className="small-index">02</span>
                </div>
                <div className="timeline-entry">
                  <span className="timeline-dot" />
                  <span className="placeholder-badge">DETAILS TO BE ADDED</span>
                  <h4>Internship role</h4>
                  <p>Organization name</p>
                  <span className="timeline-meta">
                    Duration · Work arrangement
                  </span>
                  <p className="journey-description">
                    A space for hands-on experience, responsibilities, and work
                    contributed during internships.
                  </p>
                </div>
              </article>
            </div>
            <div className="certifications" id="certifications">
              <div className="cert-heading">
                <span className="card-icon">
                  <Award size={23} />
                </span>
                <div>
                  <h3>Certifications</h3>
                  <p>Continued learning, documented.</p>
                </div>
              </div>
              <div className="cert-placeholder">
                <span className="certificate-icon">
                  <Check size={16} />
                </span>
                <div>
                  <h4>Credential details coming soon</h4>
                  <p>
                    Certification name, issuing organization, date, and
                    verification link.
                  </p>
                </div>
                <span className="placeholder-badge">TO BE ADDED</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="container resume-section"
          id="resume"
          aria-labelledby="resume-title"
        >
          <div className="resume-card">
            <div className="resume-symbol">
              <FileText size={34} strokeWidth={1.25} />
            </div>
            <div className="resume-copy">
              <span className="eyebrow">THE BIGGER PICTURE</span>
              <h2 id="resume-title">My story, in one document.</h2>
              <p>
                Download my resume for a closer look at my background and work.
              </p>
            </div>
            <div className="resume-actions">
              <a
                className="button button-secondary"
                href={profile.resume}
                download="Paluvadi-Ram-Sai-Jeevan-Resume.pdf"
              >
                Download Resume <Download size={17} />
              </a>
              <a
                className="button button-secondary"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Resume (opens PDF in a new tab)"
              >
                View Resume <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section
          className="section container contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-copy">
            <SectionLabel index="05">LET’S CONNECT</SectionLabel>
            <h2 id="contact-title">
              Good things start
              <br />
              with a <span className="gradient-text">conversation.</span>
            </h2>
            <p>
              A thoughtful idea, an interesting challenge, or a simple hello —
              there’s always room for a conversation.
            </p>
            <div className="email-card">
              <span className="card-icon">
                <Mail size={20} />
              </span>
              <div>
                <span>REACH OUT DIRECTLY</span>
                {profile.email ? (
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                ) : (
                  <p>Email address to be added</p>
                )}
              </div>
              {profile.email && <ArrowUpRight size={18} />}
            </div>
            <div className="contact-socials">
              <SocialLink kind="github" />
              <SocialLink kind="linkedin" />
            </div>
            <span className="contact-footnote">
              A LITTLE CURIOSITY CAN GO A LONG WAY.
            </span>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a className="wordmark" href="#home" aria-label="Back to home">
              rsj<span className="wordmark-dot">.</span>
            </a>
            <p>Always curious. Always exploring.</p>
            <a href="#home" className="back-to-top">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <div>
              <a href="#education">Education</a>
              <a href="#internships">Internships</a>
              <a href="#certifications">Certifications</a>
            </div>
            <div>
              <SocialLink kind="github" compact />
              <SocialLink kind="linkedin" compact />
            </div>
            <span>
              CRAFTED WITH INTENTION <span className="footer-spark">✦</span>
            </span>
          </div>
        </div>
      </footer>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
