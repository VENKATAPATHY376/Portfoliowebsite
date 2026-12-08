import PageMotion from "@/components/motion/PageMotion";
import ContactForm from "@/components/sections/ContactForm";
import Projects from "@/components/sections/Projects";
import SectionHeader from "@/components/sections/SectionHeader";
import { projects } from "@/data/projects";
import { facts, profile, skills, timeline } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <PageMotion />
      <main>
        <div className="header-bar">
          <header className="site-header">
            <a className="wordmark" href="#top" aria-label="Back to top">
              VS<span>.</span>
            </a>
            <nav aria-label="Main navigation" className="nav-links">
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#work">Work</a>
              <a href="#skills">Skills</a>
              <a href="#contact">Contact</a>
            </nav>
            <a className="header-availability" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé <span aria-hidden="true">↗</span>
            </a>
          </header>
        </div>

        <section className="hero section-shell" id="top">
          <div className="hero-copy">
            <h1>
              <span className="eyebrow hero-kicker">VENKATAPATHY S. — SOFTWARE ENGINEER</span>
              Building
              <br />
              <span>with intent.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m <strong>{profile.name}</strong>, a Computer Science (AI/ML) undergraduate and software intern who builds
              full-stack web and mobile applications, from the screen to the API to the database.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                See selected work <span>↘</span>
              </a>
              <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-graphic" aria-hidden="true">
              <i className="hg-a" />
              <i className="hg-b" />
              <span className="hg-vs">VS</span>
            </div>
            <div className="visual-index">FIG. 001 — FORM / FUNCTION</div>
            <div className="visual-caption">{profile.coordinates}</div>
          </div>
        </section>

        <section className="facts-strip section-shell" aria-label="At a glance">
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="intro-band" id="about">
          <div className="section-shell intro-grid">
            <p className="eyebrow">01 / ABOUT</p>
            <div>
              <h2>
                Engineering the details.
                <br />
                <span>Designing for what matters.</span>
              </h2>
              <p className="body-large">{profile.about}</p>
              <p className="body-small">{profile.summary}</p>
            </div>
          </div>
        </section>

        <section className="timeline-section section-shell" id="experience">
          <SectionHeader eyebrow="02 / EXPERIENCE" title="Experience" muted="and education." />
          <ol className="timeline-list">
            <span className="timeline-track" aria-hidden="true">
              <span className="timeline-fill" />
            </span>
            {timeline.map((t) => (
              <li className="timeline-item" key={t.title}>
                <p className="timeline-when">{t.when}</p>
                <div>
                  <h3>{t.title}</h3>
                  <p className="timeline-place">{t.place}</p>
                  {t.bullets ? (
                    <ul className="contribution-list">
                      {t.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                  {t.tags ? (
                    <>
                      <p className="timeline-taglabel">{t.tagLabel}</p>
                      <ul className="tag-list">
                        {t.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="work-section section-shell" id="work">
          <SectionHeader
            eyebrow="03 / SELECTED WORK"
            title="Five projects."
            muted="Pick one to explore."
            aside="Select a project to see what I built in it."
          />
          <Projects projects={projects} />
        </section>

        <section className="skills-section" id="skills">
          <div className="section-shell">
            <SectionHeader eyebrow="04 / SKILLS" title="Tools I work" muted="with." />
            <div className="skills-list">
              {skills.map((s) => (
                <div className="skills-row" key={s.group}>
                  <h3>{s.group}</h3>
                  <ul className="tag-list">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-grid">
            <div className="contact-content">
              <p className="eyebrow">05 / CONTACT</p>
              <h2>
                Have a good
                <br />
                <span>problem to solve?</span>
              </h2>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email} <span>↗</span>
              </a>
              <p className="contact-note">{profile.location}</p>
              <div className="social-links">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub <span>↗</span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <span>↗</span>
                </a>
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  Résumé <span>↓</span>
                </a>
              </div>
            </div>
            <ContactForm email={profile.email} />
          </div>
        </section>

        <footer className="site-footer section-shell">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
