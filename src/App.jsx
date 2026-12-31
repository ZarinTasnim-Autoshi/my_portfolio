import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X,
  ExternalLink, Mail, MapPin, BriefcaseBusiness, GraduationCap,
  Award, BarChart3, Building2, FileText, Globe
} from 'lucide-react';
import './App.css';

const experiences = [
  {
    role: 'Medical Office Assistant',
    company: 'Comprehensive Healthcare Network',
    location: 'Canada',
    period: 'July 2025 – December 2026',
    description: [
      'Functioned as the first point of contact for a high volume of patients, handling inbound calls and ensuring prompt customer service.',
      'Coordinated patient intake, information requests, and daily administrative workflows with autonomy.',
      'Maintained patient records, documentation, and appointment schedules in OSCAR EMR in strict accordance with privacy and compliance.',
      'Collaborated with multidisciplinary teams, resolving information gaps and prioritizing urgent requests.'
    ]
  },
  {
    role: 'Personal Banking Associate',
    company: 'Export Import Bank',
    location: 'Bangladesh',
    period: 'October 2021 – July 2023',
    description: [
      'Delivered customer service to personal banking customers, handling account management and transaction processing.',
      'Validated and reconciled customer transactions and performed compliance checks, contributing to a 15% reduction in transaction irregularities.',
      'Maintained accurate customer information in CRM systems (SAP, Microsoft Dynamics 365).',
      'Prepared Excel-based MIS reports and regulatory reports to support operational decisions.',
      'Updated SOPs and supported process improvements, earning the Appreciation Award for Professional Excellence (2023).'
    ]
  }
];

const projects = [
  {
    number: '01',
    category: 'CHANGE MANAGEMENT',
    title: 'ERP Modernization & Supply Chain Innovation',
    client: 'Stelco Case Study · Trent University',
    description: 'Conducted comprehensive stakeholder and risk analyses to develop an organizational change management plan for adopting RFID and mobile-scanning technology.',
    tags: ['Stakeholder Analysis', 'Risk Analysis', 'RFID', 'Change Management'],
    outcome: 'Communication plan, realistic implementation timeline, and polished management presentation.'
  },
  {
    number: '02',
    category: 'STRATEGIC PLANNING',
    title: 'Strategic Planning Case Study',
    client: 'Toyota · Trent University',
    description: 'Assessed business operations and competitive positioning using structured strategic analysis.',
    tags: ['SWOT', 'PESTLE', 'Stakeholder Analysis'],
    outcome: 'Strategic assessment and actionable recommendations.'
  }
];

const skills = [
  { name: 'Strategic Change Management', category: 'Business' },
  { name: 'Stakeholder Analysis', category: 'Business' },
  { name: 'Risk Analysis', category: 'Business' },
  { name: 'Process Improvement', category: 'Business' },
  { name: 'Financial Operations', category: 'Finance' },
  { name: 'Transaction Reconciliation', category: 'Finance' },
  { name: 'Microsoft Excel', category: 'Technology' },
  { name: 'SAP', category: 'Technology' },
  { name: 'Microsoft Dynamics 365', category: 'Technology' },
  { name: 'OSCAR EMR', category: 'Technology' },
  { name: 'CRM & ERP Systems', category: 'Technology' },
  { name: 'Microsoft Office Suite', category: 'Technology' }
];

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Expertise', '#expertise'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact']
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          Z<span>.</span>A
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's Connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              PROFESSIONAL PORTFOLIO · TORONTO, CANADA
            </div>

            <h1>
              Building better
              <span> businesses.</span>
              Creating meaningful
              <span> change.</span>
            </h1>

            <p className="hero-description">
              I'm Zarin Tasnim Autoshi, a Strategic Change Management
              graduate with experience in banking, healthcare administration,
              business operations and process improvement.
            </p>

            <div className="hero-actions">
              <a href="#experience" className="button-primary">
                Explore My Experience <ArrowRight size={17} />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                className="button-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={17} /> View Resume
              </a>
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                className="button-outline"
                download="Zarin_Tasnim_Autoshi_Resume.pdf"
              >
                <ArrowDown size={17} /> Download Resume
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={15} /> Toronto, Ontario, Canada
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-monogram">ZA</div>
              <span className="hero-card-line" />
              <p>STRATEGY</p>
              <p>OPERATIONS</p>
              <p>TRANSFORMATION</p>
              <span className="hero-card-number">01 / 06</span>
            </div>
            <div className="floating-note">
              <BarChart3 size={19} />
              <div>
                <strong>Business-focused</strong>
                <small>People · Process · Performance</small>
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-indicator">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </section>

        <section id="about" className="section-shell section-padding">
          <SectionHeading
            eyebrow="01 — ABOUT ME"
            title="Where business meets meaningful change."
            description="A multidisciplinary background shaped by financial services, healthcare administration and strategic management."
          />

          <div className="about-grid">
            <Reveal>
              <div className="about-copy">
                <span className="eyebrow">MY PROFESSIONAL JOURNEY</span>
                <h3>Understanding people, improving processes, delivering results.</h3>
                <p>
                  My professional journey spans banking and healthcare,
                  where accuracy, communication, compliance and customer
                  experience are essential to everyday operations.
                </p>
                <p>
                  Through my graduate studies in Strategic Change Management,
                  I developed an interest in organizational transformation,
                  stakeholder engagement, business analysis and technology
                  adoption.
                </p>
                <p>
                  I enjoy connecting operational challenges with practical
                  business solutions and structured improvement strategies.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="about-facts">
                <div className="fact-card">
                  <BriefcaseBusiness />
                  <h4>Professional Experience</h4>
                  <p>Banking and healthcare administration</p>
                </div>
                <div className="fact-card">
                  <GraduationCap />
                  <h4>Graduate Education</h4>
                  <p>Strategic Change Management</p>
                </div>
                <div className="fact-card">
                  <Building2 />
                  <h4>Business Systems</h4>
                  <p>SAP, Dynamics 365 and OSCAR EMR</p>
                </div>
                <div className="fact-card">
                  <BarChart3 />
                  <h4>Core Interest</h4>
                  <p>Business transformation and process improvement</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="section-shell section-padding tinted">
          <SectionHeading
            eyebrow="02 — PROFESSIONAL EXPERIENCE"
            title="Experience built through responsibility."
            description="Professional roles across customer service, financial operations, healthcare administration and team coordination."
          />

          <div className="timeline">
            {experiences.map((job, index) => (
              <Reveal key={job.role}>
                <article className="experience-card">
                  <div className="experience-number">0{index + 1}</div>
                  <div className="experience-main">
                    <span className="eyebrow">{job.period}</span>
                    <h3>{job.role}</h3>
                    <h4>{job.company}</h4>
                    <span className="experience-location">{job.location}</span>
                    <ul>
                      {job.description.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="expertise" className="section-shell section-padding">
          <SectionHeading
            eyebrow="03 — AREAS OF EXPERTISE"
            title="A practical combination of business and technology."
            description="Capabilities developed through professional experience and academic training."
          />

          <div className="skills-grid">
            {['Business', 'Finance', 'Technology'].map(category => (
              <Reveal key={category}>
                <div className="skill-card">
                  <span className="eyebrow">{category.toUpperCase()}</span>
                  <h3>{category === 'Business' ? 'Strategy & Operations' : category === 'Finance' ? 'Financial Services' : 'Business Systems'}</h3>
                  {skills.filter(skill => skill.category === category).map(skill => (
                    <div className="skill-item" key={skill.name}>
                      <span>{skill.name}</span>
                      <ArrowUpRight size={15} />
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell section-padding tinted">
          <SectionHeading
            eyebrow="04 — SELECTED ACADEMIC PROJECTS"
            title="Turning analysis into actionable strategy."
            description="Selected academic case studies demonstrating structured analysis, organizational planning and strategic thinking."
          />

          <div className="projects-grid">
            {projects.map(project => (
              <Reveal key={project.number}>
                <article className="project-card">
                  <div className="project-top">
                    <span className="eyebrow">{project.category}</span>
                    <span className="project-number">{project.number}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-client">{project.client}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-outcome">
                    <strong>PROJECT DELIVERABLE</strong>
                    <p>{project.outcome}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="project-note">
            Academic case studies. These are not represented as commercial client engagements.
          </p>
        </section>

        <section id="education" className="section-shell section-padding">
          <SectionHeading
            eyebrow="05 — EDUCATION & RECOGNITION"
            title="An academic foundation for business transformation."
          />

          <div className="education-grid">
            <Reveal>
              <article className="education-card">
                <GraduationCap size={25} />
                <span className="eyebrow">JAN 2025 — APR 2026</span>
                <h3>Master of Management</h3>
                <h4>Strategic Change Management</h4>
                <p>Trent University · Oshawa, Ontario</p>
              </article>
            </Reveal>
            <Reveal>
              <article className="education-card">
                <GraduationCap size={25} />
                <span className="eyebrow">FEB 2016 — MAR 2021</span>
                <h3>Bachelor of Business Administration</h3>
                <h4>Accounting</h4>
                <p>North South University · Bangladesh</p>
              </article>
            </Reveal>
          </div>

          <div className="recognition-grid">
            <div>
              <Award />
              <div>
                <h4>Professional Excellence Appreciation Award</h4>
                <p>Export Import Bank · 2023</p>
              </div>
            </div>
            <div>
              <Globe />
              <div>
                <h4>Host City Ambassador & Event Volunteer</h4>
                <p>FIFA World Cup 2026</p>
              </div>
            </div>
            <div>
              <Award />
              <div>
                <h4>Microsoft Office Specialist</h4>
                <p>2020</p>
              </div>
            </div>
            <div>
              <Award />
              <div>
                <h4>Microsoft Excel Bootcamp</h4>
                <p>2019</p>
              </div>
            </div>
            <div>
              <GraduationCap />
              <div>
                <h4>Head Proctoring Volunteer</h4>
                <p>Trent University, Durham Campus · 2025 – 2026</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-shell contact-inner">
            <Reveal>
              <span className="eyebrow">06 — GET IN TOUCH</span>
              <h2>Let's create something meaningful.</h2>
              <p>
                Interested in connecting about business operations,
                strategic change, process improvement or professional
                opportunities? I'd be happy to hear from you.
              </p>
              <div className="contact-actions">
                <a className="button-light" href="mailto:zarintasnimbari@gmail.com">
                  <Mail size={17} /> Send an Email
                </a>
                <a
                  className="button-contact-outline"
                  href="https://www.linkedin.com/in/zarin-tasnim-autoshi/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={17} /> LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>
              <p className="contact-location">
                <MapPin size={15} /> Toronto, Ontario, Canada · Canadian PR
              </p>
              <p className="contact-location">
                <Globe size={15} /> Languages: English, Hindi, Bengali
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer section-shell">
        <a className="brand" href="#home">Z<span>.</span>A</a>
        <p>© {new Date().getFullYear()} Zarin Tasnim Autoshi. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
