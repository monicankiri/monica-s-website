import React, { useState } from "react";
import { createRoot } from "react-dom/client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Mail,
  Menu,
  X,
  Boxes,
  Lightbulb,
  BookOpen
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01",
    type: "BACKEND DEVELOPMENT",
    title: "Payment & Transaction Management API",
    description: "A backend project focused on recording and managing payment transactions with a structured API and relational database.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy"],
    status: "IN DEVELOPMENT",
    link: "https://github.com/monicankiri/payment_transaction_system"
  },
  {
    number: "02",
    type: "WEB APPLICATION",
    title: "Skycast Weather App",
    description: "A weather application using Open-Meteo data and Leaflet maps to make weather information easier to explore.",
    stack: ["JavaScript", "Open-Meteo", "Leaflet"],
    status: "PROJECT",
    link: "https://github.com/monicankiri"
  },
  {
    number: "03",
    type: "BUSINESS TECHNOLOGY",
    title: "SmartOps",
    description: "A developing business technology initiative exploring websites, digital catalogues, business management tools and automation for SMEs.",
    stack: ["Web Development", "Business Systems", "Automation"],
    status: "BUILDING",
    link: null
  }
];

const experience = [
  {
    role: "Frontend Web Development Tutor",
    organisation: "IBS Africa",
    period: "June 2026 — Present",
    detail: "Teach beginner-level frontend web development, breaking concepts into practical lessons and guiding learners through hands-on projects."
  },
  {
    role: "IT Support",
    organisation: "Nigerian Broadcasting Company (NBC)",
    period: "2023 — 2024",
    detail: "Provided IT support in a workplace environment. Add specific systems, responsibilities and measurable outcomes before publishing."
  },
  {
    role: "Data Entry",
    organisation: "CRIRS",
    period: "May 2022 — October 2022",
    detail: "Supported data-entry activities. Add the tools used and any relevant achievements before publishing."
  }
];

const focusAreas = [
  { icon: Code2, title: "Software development", text: "Building web applications, APIs and practical software solutions." },
  { icon: Boxes, title: "Business technology", text: "Connecting business needs with useful digital systems and workflows." },
  { icon: Lightbulb, title: "AI & intelligent systems", text: "Exploring how AI and connected systems can solve real-world problems." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="topline"><span>MONICA NKIRI</span><span>COMPUTER ENGINEER · SOFTWARE DEVELOPER</span><span className="availability"><i /> OPEN TO OPPORTUNITIES</span></div>
      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">MN</span><span>Monica Nkiri<small>PERSONAL PORTFOLIO</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Experience", "Projects", "Writing", "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#projects" onClick={closeMenu}>Explore my work <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> ENGINEERING · SOFTWARE · INNOVATION</p>
            <h1>I build technology<br/>for <em>real-world</em><br/>problems<span className="period">.</span></h1>
            <p className="hero-intro">I’m Monica Nkiri, a Computer Engineering graduate and software developer interested in building practical digital solutions across software, business and intelligent systems.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#about">A little about me <ArrowDownRight size={16}/></a>
            </div>
            <div className="hero-meta"><span>BASED IN NIGERIA</span><span>BUILDING · LEARNING · DOCUMENTING</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract geometric illustration">
            <div className="art-grid"></div>
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="art-core"><span>IDEAS</span><b>→</b><span>IMPACT</span></div>
            <div className="art-label label-top">01 / THINK</div><div className="art-label label-bottom">02 / BUILD</div>
            <div className="art-stamp">CURIOUS<br/>BY DESIGN</div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band">
          <p>I’m interested in the space where <strong>engineering, technology and human needs</strong> meet — understanding a problem, designing a useful solution and improving it through practice.</p>
          <span>01 — THE APPROACH</span>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Curiosity with<br/><em>a practical direction.</em></h2></div>
          <div className="about-content">
            <p className="lead">My foundation is in Computer Engineering. I’m developing my skills in software engineering, with a growing interest in backend systems, AI and robotics integration.</p>
            <p>I enjoy looking at everyday challenges and asking how technology could make the process clearer, faster or more reliable. That curiosity shapes the projects I build and the subjects I continue to explore.</p>
            <p>I value learning by doing: understanding the problem, breaking it into components, building a working solution, testing it and documenting what I learn.</p>
            <div className="education-card"><span className="mini-label">EDUCATION</span><div><strong>B.Sc. Computer Engineering</strong><small>Caritas University, Enugu · Second Class Upper · CGPA 3.76/5.00</small></div></div>
          </div>
        </section>

        <section className="focus-section section">
          <div className="section-topline"><p className="eyebrow">02 / AREAS OF INTEREST</p><span>WHERE I’M FOCUSED</span></div>
          <div className="focus-grid">
            {focusAreas.map((item, i) => <article className="focus-card" key={item.title}><div className="focus-number">0{i+1}</div><item.icon size={25} strokeWidth={1.5}/><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading"><p className="eyebrow">03 / EXPERIENCE</p><h2>Where I’ve<br/><em>learned by doing.</em></h2></div>
          <div className="timeline">
            {experience.map((job, i) => <article className="timeline-item" key={job.organisation}><div className="timeline-index">0{i+1}</div><div className="timeline-main"><h3>{job.role}</h3><p className="organisation">{job.organisation}</p><p className="job-detail">{job.detail}</p></div><span className="period">{job.period}</span></article>)}
          </div>
          <p className="edit-note">Experience descriptions are starter copy. Add your exact responsibilities, tools and measurable achievements before publishing.</p>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-topline"><div><p className="eyebrow">04 / SELECTED WORK</p><h2>Ideas made<br/><em>tangible.</em></h2></div><span>A SELECTION OF PROJECTS<br/>AND WORK IN PROGRESS</span></div>
          <div className="project-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <div className="project-end"><span className="status">{project.status}</span>{project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowUpRight/></a>}</div>
            </article>)}
          </div>
          <p className="edit-note">Only link to live demos or repositories that are ready for public viewing. Update project status as work progresses.</p>
        </section>

        <section className="writing-section section" id="writing">
          <div className="writing-copy"><p className="eyebrow">05 / NOTES & LEARNING</p><h2>Thinking out loud.<br/><em>Learning in public.</em></h2><p>I use writing to clarify ideas, explain what I’m learning and document the process behind the things I build.</p><a className="text-link" href="https://monicankiri.substack.com" target="_blank" rel="noreferrer">Read my writing <ArrowUpRight size={16}/></a></div>
          <div className="writing-feature"><BookOpen size={25}/><span className="mini-label">A NOTE TO SELF</span><h3>Build with curiosity.<br/>Improve with evidence.</h3><p>Project notes, technical lessons and reflections on technology and innovation.</p><span className="feature-index">MN / JOURNAL</span></div>
        </section>

        <section className="products-section section" id="products">
          <div><p className="eyebrow">06 / DIGITAL PRODUCTS</p><h2>Useful resources<br/><em>in progress.</em></h2></div>
          <div className="products-copy"><p>I’m exploring practical guides, workbooks and business tools that make technology and everyday business processes easier to understand and manage.</p><span className="coming-soon">PRODUCTS COMING SOON</span></div>
        </section>

        <section className="contact-section section" id="contact">
          <p className="eyebrow">07 / CONTACT</p><h2>Have a problem<br/>worth <em>solving?</em></h2><p className="contact-intro">I’m open to meaningful conversations, collaborations and opportunities in software development and technology.</p>
          <div className="contact-links">
            <a href="mailto:YOUR_EMAIL@example.com"><Mail size={17}/> Email me <ArrowUpRight size={15}/></a>
            <a href="https://www.linkedin.com/in/YOUR-LINKEDIN/" target="_blank" rel="noreferrer"><ArrowUpRight size={17}/> LinkedIn <ArrowUpRight size={15}/></a>
            <a href="https://github.com/monicankiri" target="_blank" rel="noreferrer"><ArrowUpRight size={17}/> GitHub <ArrowUpRight size={15}/></a>
          </div>
        </section>
      </main>
      <footer><a className="footer-brand" href="#home">MN<span>.</span></a><span>© {new Date().getFullYear()} MONICA NKIRI</span><span>DESIGNED TO GROW WITH THE WORK.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);