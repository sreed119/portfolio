import {
  ArrowUpRight,
  Mail,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ActivityList from './activityList';
import RandomFact from './randomFact';
import type { PublicEventsResponse } from '@/types/github';

const projects = [
  { number: "01", title: "CMU Award-Winning iOS App: Afterglow", type: "Developer · 2026", description: "A social photo-sharing app designed to make capturing moments more fun and less stressful. Won 2nd Place in the Carnegie Mellon Information Systems Program’s Annual Mobile App Competition (December 2026).", className: "project-afterglow", href: "https://github.com/MichaelYeh507/axolotls-app", img: "/images/afterglow.png" },
  { number: "02", title: "Find a Cosplay: Costume Resource Management System", type: "Developer · 2026", description: "A universal hub to find and review costume resources and materials from several storefronts.", className: "project-findacosplay", href: "https://findacosplay.onrender.com/home", img: "/images/findacosplay.png" },
  { number: "03", title: "CMU C Sharp: University Organization's Website", type: "Developer · 2026", description: "The official website for Carnegie Mellon University's student-run singing organization, C Sharp.", className: "project-csharp", href: "https://cmucsharp.com/", img: "/images/csharp.png" }
];

async function getGitHubActivity(username: string): Promise<PublicEventsResponse> {
  const res = await fetch(`https://api.github.com/users/${username}/events`, {
    headers: {
      Accept: 'application/vnd.github+json',
      // Optional: Add token to increase rate limit from 60 to 5,000 req/hr
      ...(process.env.GITHUB_TOKEN && {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      }),
    },
    // Cache the response on the server for 1 hour (3600 seconds)
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch activity: ${res.statusText}`);
  }

  return res.json();
}

export default async function Home() {
  const username = 'sreed119'; // Replace with target GitHub username
  const events = await getGitHubActivity(username);
  
  return (
    <div className="portfolio-shell">
      <header className="site-header page-frame">
        <Link className="wordmark" href="/" aria-label="Go to home page">Stephanie Reed</Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <Link href="/#work">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/techStack">Tech Stack</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/documents/Stephanie_Reed_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</Link>
        </nav>
      </header>
      <main id="top">
        <section className="hero page-frame">
          <p className="eyebrow reveal">
            Full-Stack Developer <br/>
            <b>Did You Know?</b> &rarr; <RandomFact />
          </p>
          <h1 className="hero-title reveal">Stephanie Reed</h1>
          <div className="hero-photo reveal"><Image src="/images/stephanieReedHeadshot.png" alt="Stephanie Reed" fill priority sizes="(max-width: 700px) 42vw, 260px" /></div>
          <div className="hero-bottom reveal">
            <p className="hero-intro">
              I&rsquo;m Stephanie Reed, a senior at Carnegie Mellon University majoring in Information Systems with an additional major in Human-Computer Interaction.
              Aspiring full-stack developer, Head Teaching Assistant for Application Design and Development, and a member of CMU&rsquo;s student choir, C Sharp.
            </p>
            <a className="text-link" href="/about#experience">View my Experience <ArrowUpRight size={17} /></a>
          </div>
        </section>
        <section className="activity-list page-frame">
          <div className="section-heading">
            <p className="eyebrow">
              <a href="https://github.com/sreed119" target="_blank" aria-label="GitHub"><Image src="/GitHub_Invertocat_Black.svg" alt="GitHub" width={18} height={18} /></a>
              GitHub Activity (The Last 30 Days)</p>
            <span className="section-note">My Recent GitHub Contributions</span>
          </div>
          <ActivityList events={events} />
        </section>
        <section className="work-section page-frame" id="work">
          <div className="section-heading">
            <p className="eyebrow">Projects <span>(03)</span></p>
            <span className="section-note">A selection of recent projects</span>
          </div>
          <div className="project-list">{projects.map((project) => <a className="project-row" href={project.href} target="_blank" rel="noopener noreferrer" key={project.number}>
            <div className={`project-art ${project.className}`}>
              <span>{project.number}</span>
              <Image className="project-image" src={project.img} alt={`${project.title} preview`} fill sizes="(max-width: 700px) 100vw, 55vw" />
            </div>
            <div className="project-copy">
              <span className="project-type">{project.type}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
            <ArrowUpRight className="project-arrow" size={24} strokeWidth={1.5} /></a>)}
          </div>
        </section>
        <section className="contact-section page-frame" id="contact">
          <div>
            <p className="eyebrow">Professional Development</p>
            <br />
            <h2>Seeking Entry-Level <br /><em>Full-Stack Developer</em> Roles</h2>
          </div>
          <div className="contact-links">
            <a className="contact-email" href="https://www.linkedin.com/in/stephanie-reed-3a5ba6238/" target="_blank" >LinkedIn <ArrowUpRight size={22} /></a>
            <a className="contact-email" href="https://github.com/sreed119" target="_blank" >GitHub <ArrowUpRight size={22} /></a>
            <a className="contact-email" href="https://cmu.joinhandshake.com/profiles/tr3tde" target="_blank">Handshake <ArrowUpRight size={22} /></a>
            <a className="contact-email" href="mailto:stephanie.reed.3026@gmail.com">stephanie.reed.3026@gmail.com <ArrowUpRight size={22} /></a>
          </div>
        </section>
      </main>
      <footer className="site-footer page-frame"><span>© 2026 Stephanie Reed</span>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/stephanie-reed-3a5ba6238/" target="_blank" aria-label="LinkedIn"><Image src="/Linkedin-Logo.svg" alt="LinkedIn" width={18} height={18} /></a>
          <a href="https://github.com/sreed119" target="_blank" aria-label="GitHub"><Image src="/GitHub_Invertocat_Black.svg" alt="GitHub" width={18} height={18} /></a>
          <a href="mailto:stephanie.reed.3026@gmail.com" aria-label="Email"><Mail size={18} /></a>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
