import {
  ArrowRight,
  Download,
  ExternalLink,
  FileDown,
  MapPin,
} from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { FloatingNav } from './components/FloatingNav';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Reveal } from './components/Reveal';
import { SectionHeading } from './components/SectionHeading';
import { SketchBot } from './components/SketchBot';
import { SkillGroups } from './components/SkillGroups';
import { Timeline } from './components/Timeline';
import {
  aboutHighlights,
  achievements,
  certifications,
  contactLinks,
  education,
  experience,
  navItems,
  profile,
  projects,
  skillGroups,
} from './data/portfolio';

function App() {
  const featuredProject = projects.find((project) => project.title === 'Job Application Tracker');
  if (!featuredProject?.githubUrl) throw new Error('Featured project link is missing');

  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav items={navItems} resumePath={profile.resumePath} />
      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Portfolio / Creative Developer</p>
            <h1 id="hero-title">{profile.name}<span aria-hidden="true">.</span></h1>
            <p className="hero-lede">{profile.role}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View Projects <ArrowRight aria-hidden="true" size={18} />
              </a>
              <a className="button button-secondary" href={profile.resumePath} download>
                Download Resume <Download aria-hidden="true" size={18} />
              </a>
            </div>
            <div className="hero-meta" aria-label="Profile highlights">
              <span>{profile.location}</span>
              <span>Computer Science</span>
              <span>2025 Graduate</span>
            </div>
          </div>
          <a
            className="studio-feature"
            href={featuredProject.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View Job Application Tracker on GitHub (opens in a new tab)"
          >
            <span className="hero-bot"><SketchBot variant="orange" /></span>
            <div className="studio-stripe"><span>Latest build / v1.0.0</span><ExternalLink size={16} aria-hidden="true" /></div>
            <div className="studio-window" aria-hidden="true">
              <div className="studio-window-bar"><i /><i /><i /><span>Start Tracker.cmd / local preview</span><em>Illustration</em></div>
              <div className="studio-window-body">
                <div className="terminal-line"><span>$</span> start_tracker.cmd</div>
                <div className="terminal-line muted-command"><span>&gt;</span> Claude + Google Drive connected</div>
                <div className="terminal-line"><span>✓</span> PDF + job description paired</div>
                <div className="terminal-card"><div><small>FICTIONAL EXAMPLE</small><strong>JOB-001 · Atlas Editor</strong></div><mark>Approve ✓</mark></div>
                <div className="terminal-line"><span>&gt;</span> Ready to review your next application</div>
                <div className="terminal-cursor">_</div>
              </div>
            </div>
            <div className="studio-stripe"><span>Job Application Tracker / Windows</span><span>View GitHub ↗</span></div>
          </a>
        </section>

        <section className="page-section contrast-section" id="projects" aria-labelledby="projects-title">
          <div className="section-inner">
            <Reveal>
              <SectionHeading
                id="projects-title"
                eyebrow="Featured Projects"
                title="Focused builds with practical technical foundations."
                copy="Explore my builds. Move your cursor between the project windows and meet the little guide."
              />
            </Reveal>
            <ProjectShowcase projects={projects} />
          </div>
        </section>

        <section className="page-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-inner about-layout">
            <Reveal>
              <SectionHeading
                id="about-title"
                eyebrow="About Me"
                title="A grounded engineering profile with a refined creative edge."
                copy={profile.summary}
              />
            </Reveal>
            <Reveal className="about-panel" delay={0.12}>
              <p>
                I’m interested in building dependable software and AI tools that make everyday tasks easier. My computer science background is complemented by hands-on work in Python and machine learning, Salesforce development, and customer support.
              </p>
              <div className="about-list">
                {aboutHighlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="page-section" id="experience" aria-labelledby="experience-title">
          <div className="section-inner">
            <Reveal>
              <SectionHeading
                id="experience-title"
                eyebrow="Experience"
                title="Professional exposure across customer operations and developer training."
                copy="The timeline reflects only confirmed employment and internship information from the supplied brief."
              />
            </Reveal>
            <Timeline items={experience} />
          </div>
        </section>

        <section className="page-section" id="skills" aria-labelledby="skills-title">
          <div className="section-inner">
            <Reveal>
              <SectionHeading
                id="skills-title"
                eyebrow="Technical Skills"
                title="A compact toolkit across software, data, cloud, systems, and cybersecurity."
              />
            </Reveal>
            <SkillGroups groups={skillGroups} />
          </div>
        </section>

        <section className="page-section split-section" id="education" aria-labelledby="education-title">
          <div className="section-inner split-layout">
            <Reveal>
              <SectionHeading
                id="education-title"
                eyebrow="Education"
                title="Academic foundation and verified certifications."
              />
            </Reveal>
            <div className="education-content">
              <Reveal className="education-list" delay={0.08}>
                {education.map((item) => (
                  <article className="education-item" key={`${item.title}-${item.detail}`}>
                    <p>{item.period ?? 'Academic record'}</p>
                    <h3>{item.title}</h3>
                    <span>{item.institution}</span>
                    <strong>{item.detail}</strong>
                    {item.coursework && (
                      <div className="education-coursework">
                        <strong>Relevant coursework</strong>
                        <ul>
                          {item.coursework.map((course) => <li key={course}>{course}</li>)}
                        </ul>
                      </div>
                    )}
                  </article>
                ))}
              </Reveal>
              <Reveal className="certification-panel" delay={0.16}>
                <h3>Certifications</h3>
                <ul>
                  {certifications.map((certification) => (
                    <li key={certification.title}>
                      <a
                        href={certification.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${certification.title} certificate in a new tab`}
                      >
                        {certification.title}
                        <ExternalLink aria-hidden="true" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="page-section contrast-section" id="achievements" aria-labelledby="achievements-title">
          <div className="section-inner">
            <Reveal>
              <SectionHeading
                id="achievements-title"
                eyebrow="Achievements & Interests"
                title="Technical curiosity strengthened by presentation, sport, and leadership."
              />
            </Reveal>
            <div className="achievement-grid">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;

                return (
                  <Reveal className="achievement-item" delay={index * 0.06} key={achievement.title}>
                    <Icon aria-hidden="true" size={22} />
                    <span>{achievement.title}</span>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-inner contact-layout">
            <Reveal>
              <SectionHeading
                id="contact-title"
                eyebrow="Contact"
                title="Let's build something precise, useful, and quietly polished."
                copy="Let’s connect about developer roles, practical AI applications, or tools that run locally."
              />
            </Reveal>
            <Reveal className="contact-panel" delay={0.12}>
              <div className="contact-links">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  const opensInNewTab = link.href?.startsWith('http');
                  const content = (
                    <>
                      <Icon aria-hidden="true" size={20} />
                      <span>
                        <strong>{link.label}</strong>
                        {link.value}
                      </span>
                      {link.href ? <ExternalLink aria-hidden="true" size={16} /> : null}
                    </>
                  );

                  return link.href ? (
                    <a
                      className="contact-link"
                      href={link.href}
                      key={link.label}
                      rel={opensInNewTab ? 'noopener noreferrer' : undefined}
                      target={opensInNewTab ? '_blank' : undefined}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="contact-link unavailable" aria-disabled="true" key={link.label}>
                      {content}
                    </div>
                  );
                })}
              </div>
              <a className="resume-card" href={profile.resumePath} download>
                <FileDown aria-hidden="true" size={24} />
                <span>
                  <strong>Download Resume</strong>
                  Get the verified PDF resume.
                </span>
              </a>
              <p className="contact-note">
                <MapPin aria-hidden="true" size={16} />
                {profile.location}
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer"><span className="footer-bot"><SketchBot variant="green" /></span>
        <span>Bhanu Prakash Ponugupati</span>
        <a href="#top">Back to top</a>
      </footer>
    </MotionConfig>
  );
}

export default App;
