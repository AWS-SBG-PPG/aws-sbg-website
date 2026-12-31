import awsDark from "../../kit/logos/aws-on-dark.svg";

import arcOrange from "../../kit/tiles/arc-orange.svg";
import arcPink from "../../kit/tiles/arc-pink.svg";
import bowGreen from "../../kit/tiles/bow-green.svg";
import diamondGreen from "../../kit/tiles/diamond-green.svg";
import diamondOrange from "../../kit/tiles/diamond-orange.svg";
import diamondPurple from "../../kit/tiles/diamond-purple.svg";
import linkPink from "../../kit/tiles/link-pink.svg";
import orbitGreen from "../../kit/tiles/orbit-green.svg";
import orbitPink from "../../kit/tiles/orbit-pink.svg";
import sparkBlue from "../../kit/tiles/spark-blue.svg";
import sparkPurple from "../../kit/tiles/spark-purple.svg";
import trioBlue from "../../kit/tiles/trio-blue.svg";
import trioGreen from "../../kit/tiles/trio-green.svg";
import trioOrange from "../../kit/tiles/trio-orange.svg";
import wavesPurple from "../../kit/tiles/waves-purple.svg";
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
  GallerySection,
  TeamSection,
  TimelineSection,
} from "./CommunitySections.jsx";
import { CYBERZEN, SITE } from "../data/site.js";

const artwork = [
  diamondOrange, null, wavesPurple, null, orbitGreen,
  null, linkPink, null, sparkBlue, null,
  bowGreen, null, "aws", null, arcPink,
  null, trioBlue, null, trioOrange, null,
  sparkPurple, null, orbitPink, null, diamondGreen,
];

function Tile({ name }) {
  return <img src={name} alt="" />;
}

const VALUES = [
  {
    title: "Learn by doing",
    description:
      "Explore cloud concepts with hands-on labs, experiments, and practical workshops.",
  },
  {
    title: "Build real projects",
    description:
      "Turn ideas into working applications and learn how AWS services fit together.",
  },
  {
    title: "Share what you learn",
    description:
      "Grow through peer learning, project demos, and sharing practical cloud knowledge.",
  },
  {
    title: "Build together",
    description:
      "Meet fellow builders at PPG Institute of Technology and turn curiosity into skills.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="intro section-wrap">
        <div className="intro-copy">
          <div className="campus">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {SITE.collegeName}
          </div>
          <h1>AWS Student<br />Builder Group<span>.</span></h1>
          <p>Learn cloud skills, build real projects, and connect with fellow student builders at {SITE.collegeName}.</p>
          <div className="hero-actions">
            <a className="button-dark" href={SITE.builderUrl} target="_blank" rel="noreferrer">
              AWS Builder Center <span aria-hidden="true">↗</span>
            </a>
            <a className="button-light" href="#registration">Join the group <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="tile-grid" aria-hidden="true">
          {artwork.map((name, index) => (
            <div
              key={index}
              className={name ? "shuffle-card" : undefined}
              style={name ? {
                "--stack-x": (2 - index % 5) * 100 + "%",
                "--stack-y": (2 - Math.floor(index / 5)) * 100 + "%",
                "--cut": index % 4 ? "-58%" : "58%",
                "--tilt": ((index * 7) % 17 - 8) + "deg",
                "--delay": ((index * 9) % 25) * 24 + "ms",
              } : undefined}
            >
              {name === "aws" ? <img className="aws-dark" src={awsDark} alt="" /> : name && <Tile name={name} />}
            </div>
          ))}
        </div>
      </section>
      <nav className="pathways" aria-label="Community activities">
        <div className="section-wrap">
          <a href="#learn"><Tile name={arcOrange} />Learn</a>
          <a href="#build"><Tile name={diamondPurple} />Build</a>
          <a href="#contact"><Tile name={trioGreen} />Share</a>
        </div>
      </nav>

      <InaugurationSection />

      <section className="manifesto" id="about">
        <div className="section-wrap">
          <div className="manifesto-head reveal">
            <div className="eyebrow">our community</div>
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

            </div>
          </div>
          <div className="about-timeline">
            <div className="eyebrow">Our beginning</div>
            <TimelineSection />
          </div>
          <section className="cyberzen" id="cyberzen" aria-labelledby="cyberzen-heading">
            <img src={CYBERZEN.logo} alt="CyberZen emblem" width="484" height="516" loading="lazy" />
            <div>
              <h3 id="cyberzen-heading">{CYBERZEN.name}</h3>
              <p>{CYBERZEN.description}</p>
            </div>
          </section>
        </div>
      </section>

      <section className="values section-pad" id="crew">
        <div className="section-wrap">
          <SectionHeading
            eyebrow="how we learn"
            title={<>Curious minds.<br />Practical skills.</>}
            description="Learn cloud fundamentals, experiment with AWS, and build alongside a community of student developers."
          />
          <div className="value-layout reveal delay-1">
            <div className="value-side">
              <img src="/builder-group.gif" loading="lazy" alt="AWS Student Builder Group" />
            </div>
            <div className="value-list">
              {VALUES.map((value) => (
                <article className="value-item" key={value.title}>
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
            <div className="build-intro">
              <div className="eyebrow">Hands-on learning</div>
              <h2>AWS Builder Center</h2>
              <p>Explore workshops, read technical guides, and connect with other builders. Use your AWS Builder ID to sign in on AWS.</p>
            </div>
            <div className="builder-links">
              <a className="button-dark" href={SITE.builderUrl} target="_blank" rel="noreferrer">
                Open Builder Center <span aria-hidden="true">↗</span>
              </a>
              <a className="button-light" href={SITE.builderSignInUrl} target="_blank" rel="noreferrer">
                Sign in with AWS Builder ID <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <LearningSection />
      <EventsSection />
      <TeamSection />
      <BlogSection />

      <GallerySection />
      <FAQSection />
      <JoinSection />
      <ConductAndPrivacySections />
      <ContactSection />

      <section className="join" id="join">
        <div className="section-wrap">
          <div className="join-grid">
            <div className="reveal">
              <div className="eyebrow">your next step</div>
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
                  <span>Join the WhatsApp community</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="https://www.linkedin.com/company/aws-sbg-at-ppgit?u" target="_blank" rel="noreferrer">
                  <span>Follow us on LinkedIn</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="https://github.com/AWS-SBG-PPG" target="_blank" rel="noreferrer">
                  <span>Explore us on GitHub</span><span aria-hidden="true">↗</span>
                </a>
                <a className="join-link" href="#events">
                  <span>View group events</span><span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
