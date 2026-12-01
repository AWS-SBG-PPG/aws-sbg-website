import EventsSection from "./EventsSection.jsx";
import SectionHeading from "./SectionHeading.jsx";
import {
  BlogSection,
  ConductAndPrivacySections,
  ContactSection,
  FAQSection,
  InaugurationSection,
  JoinSection,
  LearningSection,
  ProjectsAndGallerySection,
  TeamSection,
  TimelineSection,
} from "./CommunitySections.jsx";
import { SITE } from "../data/site.js";

const VALUES = [
  {
    number: "A / 01",
    title: "Learn by doing",
    description:
      "Explore cloud concepts with hands-on labs, experiments, and practical workshops.",
  },
  {
    number: "B / 02",
    title: "Build real projects",
    description:
      "Turn ideas into working applications and learn how AWS services fit together.",
  },
  {
    number: "C / 03",
    title: "Share what you learn",
    description:
      "Grow through peer learning, project demos, and sharing practical cloud knowledge.",
  },
  {
    number: "D / 04",
    title: "Build together",
    description:
      "Meet fellow builders at PPG Institute of Technology and turn curiosity into skills.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="section-wrap">
          <div className="hero-top">
            <div className="hero-kicker">
              <i className="live-dot" /> {SITE.tagline}
            </div>
            <div className="hero-index mono">PPG / AWS</div>
          </div>
          <div className="hero-main">
            <div className="hero-copy reveal">
              <h1>
                Build
                <br />
                <span className="outline">what’s next.</span>
              </h1>
              <p>
                {SITE.groupName} at {SITE.collegeName}.
                Learn cloud skills, explore AWS, and build projects together.
              </p>
              <div className="hero-actions">
                <a className="button-dark" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
                  Join the group <span aria-hidden="true">↗</span>
                </a>
                <a className="button-light" href="#inauguration">
                  View inauguration <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className="hero-art reveal delay-2">
              <img src="/aws-sbg-logo.jpeg" alt={`${SITE.groupName} logo`} />
              <div className="hero-note">
                <strong>LEARN / BUILD / SHARE</strong>
                {SITE.groupName}
                <br />
                PPG Institute of Technology
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-cue">
          <i /> keep scrolling <i />
        </div>
      </section>

      <InaugurationSection />

      <section className="manifesto" id="about">
        <div className="section-wrap">
          <div className="manifesto-head reveal">
            <div className="eyebrow">01 / our community</div>
            <h2>
              Learn cloud.
              <br />
              <em>Build boldly.</em>
              <br />
              Grow together.
            </h2>
          </div>
          <div className="manifesto-foot reveal delay-1">
            <p>
              {SITE.mission}
            </p>
            <div className="stamp">
              <span>{SITE.vision}</span>
              <span>{SITE.officialProgramme}</span>
            </div>
          </div>
          <div className="about-timeline">
            <div className="eyebrow">Our beginning</div>
            <TimelineSection />
          </div>
          <p className="college-intro">{SITE.collegeIntroduction}</p>
        </div>
      </section>

      <section className="values section-pad" id="crew">
        <div className="section-wrap">
          <SectionHeading
            eyebrow="02 / how we learn"
            title={<>Curious minds.<br />Practical skills.</>}
            description="Learn cloud fundamentals, experiment with AWS, and build alongside a community of student developers."
          />
          <div className="value-layout reveal delay-1">
            <div className="value-side">
              <p className="mono">LEARN TOGETHER<br />BUILD WHAT'S NEXT</p>
            </div>
            <div className="value-list">
              {VALUES.map((value) => (
                <article className="value-item" key={value.number}>
                  <span className="value-number mono">{value.number}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="build section-pad" id="build">
        <div className="section-wrap">
          <div className="build-grid">
            <div className="build-intro reveal">
              <div className="eyebrow">03 / hands-on learning</div>
              <h2>
                Start with
                <br />
                curiosity.
                <br />
                Learn by
                <br />
                building.
              </h2>
              <p>
                Explore AWS services, practice cloud skills, and turn what you
                learn into projects with fellow builders.
              </p>
            </div>
            <div className="reveal delay-2">
              <div className="terminal" aria-label="AWS Student Builder Group activities">
                <div className="terminal-bar">
                  <b /><b /><b />
                  <span className="terminal-title">aws-sbg://build</span>
                </div>
                <div className="terminal-body">
                  <span className="terminal-line">
                    <span className="dim">builder@ppgit:~$</span>{" "}
                    <span className="prompt">ls ./our-journey</span>
                  </span>
                  <br />
                  {[
                    ["01", "learn cloud skills .....", "one lab at a time"],
                    ["02", "explore AWS services ...", "understand the building blocks"],
                    ["03", "build real projects ....", "turn ideas into applications"],
                    ["04", "share what we learn ...", "grow together"],
                  ].map(([number, activity, detail]) => (
                    <span className="terminal-line" key={number}>
                      <span className="accent">{number}</span> {activity}{" "}
                      <span className="dim">{detail}</span>
                      <br />
                    </span>
                  ))}
                  <br />
                  <span className="terminal-line">
                    <span className="dim">builder@ppgit:~$</span>{" "}
                    <span className="prompt">./start-building</span>{" "}
                    <span className="terminal-cursor" />
                  </span>
                </div>
              </div>
              <div className="build-tags">
                {["AWS", "cloud", "hands-on", "projects", "community"].map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LearningSection />
      <EventsSection />
      <TeamSection />
      <BlogSection />

      <ProjectsAndGallerySection />
      <FAQSection />
      <JoinSection />
      <ConductAndPrivacySections />
      <ContactSection />

      <section className="join" id="join">
        <div className="section-wrap">
          <div className="join-grid">
            <div className="reveal">
              <div className="eyebrow">07 / your next step</div>
              <h2>
                Start
                <br />
                <span>building</span>
                <br />
                today.
              </h2>
            </div>
            <div className="reveal delay-2">
              <p className="join-copy">
                Ready to explore cloud computing? Start learning with AWS
                Skill Builder, browse the AWS documentation, and bring your
                next project idea to the Student Builder Group.
              </p>
              <div className="join-links">
                <a className="join-link" href="https://skillbuilder.aws/" target="_blank" rel="noreferrer">
                  <span>Explore AWS Skill Builder</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="https://docs.aws.amazon.com/" target="_blank" rel="noreferrer">
                  <span>Browse AWS documentation</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
                  <span>Join the founding community</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="https://www.linkedin.com/company/aws-sbg-at-ppgit?u" target="_blank" rel="noreferrer">
                  <span>Follow us on LinkedIn</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="https://github.com/AWS-SBG-PPG" target="_blank" rel="noreferrer">
                  <span>Explore us on GitHub</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="#events">
                  <span>See upcoming group events</span><span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
