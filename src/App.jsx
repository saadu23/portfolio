import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  BrainCircuit, Database, Network, Terminal, Layers3, GraduationCap,
  Sparkles, ExternalLink, MapPin, ChevronRight
} from "lucide-react";

const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "C++", "JavaScript", "VB.NET", "SQL"] },
  { title: "AI & Computer Science", icon: BrainCircuit, items: ["Artificial Intelligence", "Ambient Intelligence", "Data Structures", "Algorithms", "Computational Thinking"] },
  { title: "Databases", icon: Database, items: ["PostgreSQL", "SQLite", "MongoDB", "Relational Database Design"] },
  { title: "Systems & Tools", icon: Network, items: ["TCP Networking", "REST API integration", "JavaFX", "Maven", "Git & GitHub*", "VS Code", "IntelliJ IDEA", "PyCharm"] },
];

const projects = [
  {
    number: "01",
    name: "Smart Campus Asset & Maintenance Tracker",
    type: "Final-year project · In development",
    description: "A proposed campus system for identifying university assets and reporting maintenance issues through QR codes. The design includes ticket tracking, technician assignment and maintenance notifications.",
    tags: ["Java / Spring Boot (planned)", "PostgreSQL", "React", "React Native"],
    status: "In development",
    icon: Layers3,
    note: "System architecture and database design work"
  },
  {
    number: "02",
    name: "Smart City Guide",
    type: "Java desktop application",
    description: "A JavaFX application concept for helping users explore city attractions and access location-related information, connected to a REST API backend.",
    tags: ["Java", "JavaFX", "Maven", "REST API"],
    status: "Academic project",
    icon: MapPin,
    note: "Desktop application development"
  },
  {
    number: "03",
    name: "Python Networking & Helpdesk",
    type: "Networking programming project",
    description: "Python client-server exercises using TCP communication, message exchange, input validation and token-based request checks, with basic application logging.",
    tags: ["Python", "TCP sockets", "Input validation", "Logging"],
    status: "Academic project",
    icon: Network,
    note: "Client-server communication"
  },
  {
    number: "04",
    name: "Patient Records Manager",
    type: "Android & database project",
    description: "A mobile application project exploring local patient-record storage, including patient names, notes and active-record status using SQLite.",
    tags: ["Android", "SQLite", "Database design"],
    status: "Academic project",
    icon: Database,
    note: "Mobile data management"
  },
];

const coursework = [
  ["Programming & development", "Introduction to Programming", "Python Programming", "Advanced Java Programming", "Object-Oriented Programming with C++", "Application Programming with VB.NET", "Assembly Language Programming"],
  ["AI & computer science", "Artificial Intelligence", "Ambient Intelligence", "Data Structures and Algorithms", "Computational Thinking Theory", "Discrete Mathematics", "Probability and Statistics", "Linear Programming"],
  ["Software engineering", "Software Engineering Principles", "Systems Analysis and Design", "Systems Development Methodology", "Computing Research Skills and Design", "Software Testing Tools and Techniques"],
  ["Databases & networking", "Principles of Database Systems", "Database Systems Design and Development", "Networking Essentials", "Network Programming", "Operating Systems"],
  ["Web & application development", "Web Technologies and Internet Applications", "Web Design and Development", "Mobile Gaming Programming", "Human-Computer Interaction"],
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const email = "YOUR_EMAIL@example.com";
  const github = "https://github.com/YOUR-GITHUB-USERNAME";
  const linkedin = "https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/";

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SAADIA <i>MOHAMED</i></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Education", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#projects" onClick={closeMenu}>Explore my work <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> SOFTWARE DEVELOPMENT · KCA UNIVERSITY</div>
            <p className="hero-kicker">HELLO, WORLD. I'M</p>
            <h1>Saadia Ibrahim<br/><span>Mohamed.</span></h1>
            <p className="hero-description">I’m a software development student interested in building useful technology, exploring intelligent systems and growing through hands-on engineering.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#contact">Get in touch <ChevronRight size={17}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14}/> Nairobi, Kenya</span><span><GraduationCap size={15}/> BSc Software Development</span></div>
          </div>
          <div className="hero-art" aria-label="Decorative software development graphic">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-core"><div className="core-glow" /><Code2 size={66} strokeWidth={1.15}/><span>BUILD / LEARN / REPEAT</span></div>
            <div className="float-card card-code"><Terminal size={15}/><span>curiosity.exe</span><b>running</b></div>
            <div className="float-card card-ai"><BrainCircuit size={17}/><span>AI & intelligent systems</span></div>
            <div className="float-card card-open"><Sparkles size={15}/><span>Open to learning</span></div>
            <div className="hero-grid" />
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title="Curious by nature. Building by practice." text="I’m developing my foundation across software engineering, computer science and intelligent technologies." />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I’m a Software Development student at <strong>KCA University</strong>, Kenya. My studies have taken me from programming fundamentals and algorithms to databases, networking and artificial intelligence.</p>
              <p>I enjoy understanding how systems work, breaking problems into manageable steps and turning ideas into practical applications. Through academic projects, I’ve explored desktop development, client-server communication, mobile data management and the design of a campus maintenance system.</p>
              <p>I’m keen to keep learning with other developers, contribute thoughtfully to collaborative projects and deepen my understanding of open-source software and AI.</p>
            </div>
            <aside className="about-aside">
              <div className="stat-card"><span className="stat-label">CURRENT FOCUS</span><strong>Software<br/>Engineering</strong><span className="stat-foot">Building solid engineering habits</span></div>
              <div className="stat-card stat-card-accent"><span className="stat-label">EXPLORING</span><strong>AI &<br/>Intelligent Systems</strong><span className="stat-foot">From foundations to applications</span></div>
            </aside>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & technologies" text="A growing toolkit built through university coursework, independent learning and practical projects." />
          <div className="skills-grid">
            {skills.map(({title, icon: Icon, items}, index) => <article className="skill-card" key={title}><div className="skill-top"><span className="skill-index">0{index+1}</span><Icon size={22}/></div><h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}
          </div>
          <p className="small-note">* Add Git/GitHub only if you are comfortable using it and can share your repositories. Keep the skills list aligned with tools you have personally used.</p>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects & practice" text="A selection of academic and learning projects that reflect the areas I’ve been exploring." />
          <div className="projects-list">
            {projects.map(({number, name, type, description, tags, status, icon: Icon, note}) => <article className="project-card" key={number}>
              <div className="project-number">{number}</div>
              <div className="project-icon"><Icon size={24}/></div>
              <div className="project-body"><div className="project-meta"><span>{type}</span><span className="status">{status}</span></div><h3>{name}</h3><p>{description}</p><div className="tag-list">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><span className="project-note">{note}</span></div>
              <ArrowUpRight className="project-arrow" size={20}/>
            </article>)}
          </div>
          <p className="small-note">Project descriptions are intentionally written conservatively. Add repository links, screenshots, demos and your exact contribution once you have them ready. Do not describe planned features as completed work.</p>
        </section>

        <section className="section-wrap content-section" id="education">
          <SectionHeading eyebrow="04 / LEARNING" title="Education & foundations" text="A broad computer science curriculum supporting my development as a software engineer." />
          <div className="education-card">
            <div className="edu-icon"><GraduationCap size={26}/></div>
            <div className="edu-content"><span className="eyebrow">UNDERGRADUATE STUDIES</span><h3>Bachelor of Science in Software Development</h3><p className="edu-place">KCA University · Kenya</p><p className="edu-date">Expected graduation: <strong>November 2027</strong></p></div>
            <span className="edu-badge">In progress</span>
          </div>
          <div className="coursework">
            <div className="coursework-heading"><span className="eyebrow">SELECTED COURSEWORK</span><span className="coursework-caption">Relevant technical units</span></div>
            <div className="course-grid">{coursework.map(([group, ...units]) => <div className="course-group" key={group}><h4>{group}</h4><ul>{units.map(unit => <li key={unit}>{unit}</li>)}</ul></div>)}</div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="eyebrow">05 / CONTACT</span>
            <h2>Let’s build<br/><span>something useful.</span></h2>
            <p>I’m interested in learning, exchanging ideas and connecting with people working on thoughtful software projects.</p>
            <div className="contact-links">
              <a href={`mailto:${email}`}><Mail size={17}/> Email me <ArrowUpRight size={15}/></a>
              <a href={github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a>
              <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a>
            </div>
            <p className="replace-warning">Before publishing: replace the placeholder email, GitHub and LinkedIn URLs in <code>src/App.jsx</code>.</p>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SAADIA <i>MOHAMED</i></span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
