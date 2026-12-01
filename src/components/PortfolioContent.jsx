import React from "react";
import { ArrowUpRight, ArrowDownRight, Sparkles, Layers3, Code2, Compass, Search, MousePointer2, Figma, Github, Linkedin, Mail, MapPin, Phone, Send, Dribbble, Braces, Zap } from "lucide-react";

const services = [
  { icon: <Layers3/>, title: "Product Design", text: "Clear, thoughtful interfaces that turn complex ideas into simple digital products.", tone: "lime" },
  { icon: <MousePointer2/>, title: "UI/UX Design", text: "Human-centred journeys, wireframes and polished experiences built around real needs.", tone: "violet" },
  { icon: <Code2/>, title: "Frontend Development", text: "Responsive, accessible interfaces brought to life with clean, maintainable code.", tone: "blue" },
  { icon: <Search/>, title: "Creative Development", text: "Motion, interaction and playful details that make a digital experience memorable.", tone: "orange" }
];

const projects = [
  { number: "01", type: "PRODUCT DESIGN", title: "Finova — Finance App", desc: "A calmer way to understand money.", theme: "project-finova", tags: ["UI/UX", "Mobile"] },
  { number: "02", type: "WEB APPLICATION", title: "Analytics Dashboard", desc: "Complex data, made beautifully clear.", theme: "project-analytics", tags: ["Dashboard", "React"] },
  { number: "03", type: "WEB DESIGN", title: "Sundown Studio", desc: "A nature-inspired digital identity.", theme: "project-sundown", tags: ["Creative", "GSAP"] }
];

const process = [
  ["01", "Discover", "Understand the people, purpose and problem before jumping into pixels."],
  ["02", "Define", "Shape the direction, priorities and experience goals."],
  ["03", "Ideate", "Explore concepts, structure and visual possibilities."],
  ["04", "Design", "Create purposeful interfaces with a consistent visual language."],
  ["05", "Build & refine", "Develop, test and polish every interaction."]
];

export default function PortfolioContent() {
  return <>
    <section className="hero section-frame" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</div>
        <p className="kicker">HELLO, I'M ARIJIT</p>
        <h1>Designing digital<br/><span>with purpose.</span></h1>
        <p className="hero-subtitle">UI/UX Designer <em>+</em> Frontend Developer</p>
        <p className="hero-description">I craft fast, clean and accessible digital experiences — where thoughtful design meets purposeful code.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={16}/></a>
          <a className="button button-quiet" href="#contact">Let's connect <ArrowDownRight size={16}/></a>
        </div>
        <div className="hero-socials"><span>FIND ME ON</span><a href="https://github.com/" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin/></a><a href="https://dribbble.com/" aria-label="Dribbble"><Dribbble/></a></div>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="portrait-card">
          <div className="portrait-glow"/>
          <div className="portrait-monogram">A<span>.</span></div>
          <div className="portrait-caption"><span>DESIGNER / DEVELOPER</span><strong>Curiosity<br/>in motion.</strong></div>
          <div className="portrait-index">SH — 001</div>
        </div>
        <div className="float-card experience-card"><Sparkles size={15}/><strong>Design</strong><span>with intention</span></div>
        <div className="float-card code-card"><Braces size={16}/><strong>Clean code</strong><span>beautiful outcomes</span></div>
        <div className="visual-cross">✳</div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      <div className="hero-side-note">INDEPENDENT CREATIVE<br/>BASED IN INDIA · WORKING WORLDWIDE</div>
    </section>

    <section className="about section-frame section-pad" id="about">
      <div className="section-heading reveal"><div><p className="kicker">01 / A LITTLE ABOUT ME</p><h2>Good design is<br/><span>felt, not forced.</span></h2></div><p className="section-intro">I’m driven by the space between how things look and how they work. My goal is to make that space feel effortless.</p></div>
      <div className="about-grid">
        <div className="about-note reveal"><span className="quote-mark">“</span><p>Every pixel has a purpose. Every interaction should feel natural. Every product should make someone's day a little easier.</p><span className="signature">— Arijit</span></div>
        <div className="stats-grid reveal">
          <div className="stat"><strong>UI<span>/</span>UX</strong><small>Design thinking</small></div>
          <div className="stat"><strong>Web</strong><small>Frontend craft</small></div>
          <div className="stat"><strong>∞</strong><small>Always learning</small></div>
        </div>
      </div>
    </section>

    <section className="services section-frame section-pad" id="services">
      <div className="section-heading reveal"><div><p className="kicker">02 / WHAT I DO</p><h2>Small details.<br/><span>Big picture thinking.</span></h2></div><p className="section-intro">From first sketch to final interaction, I bring design and development together to make the whole experience click.</p></div>
      <div className="services-grid">{services.map((item, i) => <article className={`service-card ${item.tone}`} key={item.title}><div className="service-top"><span className="service-icon">{item.icon}</span><span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.text}</p><a href="#contact" aria-label={`Discuss ${item.title}`}><ArrowUpRight size={18}/></a></article>)}</div>
    </section>

    <section className="toolkit section-frame section-pad">
      <div className="toolkit-heading"><p className="kicker">THE TOOLKIT</p><h2>Tools I think with.</h2></div>
      <div className="tool-list">
        {[["Figma","Design"],["HTML / CSS","Structure"],["JavaScript","Interaction"],["React","Interfaces"],["GSAP","Motion"],["Three.js","3D / WebGL"],["Python","Logic"],["Git","Workflow"]].map(([name, label], i) => <div className="tool-pill" key={name}><span className={`tool-symbol t${i}`}>{["✳","⌘","JS","⚛","G","◉","Py","⌁"][i]}</span><span><strong>{name}</strong><small>{label}</small></span></div>)}
      </div>
    </section>

    <section className="work section-frame section-pad" id="work">
      <div className="section-heading reveal"><div><p className="kicker">03 / SELECTED WORK</p><h2>Ideas into<br/><span>experiences.</span></h2></div><a className="text-link" href="https://github.com/SyntaxHill">More on GitHub <ArrowUpRight size={16}/></a></div>
      <div className="projects-grid">{projects.map(p => <article className="project-card" key={p.number}><div className={`project-art ${p.theme}`}><div className="art-window"><div className="art-topbar"><i/><i/><i/><span>{p.title}</span></div><div className="art-content"><div className="art-sidebar"/><div className="art-main"><div className="art-heading"/><div className="art-chart"><i/><i/><i/><i/><i/><i/></div><div className="art-panels"><i/><i/><i/></div></div></div></div><span className="art-number">{p.number}</span><span className="art-orb"/></div><div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p></div><a href="#contact" aria-label={`Ask about ${p.title}`}><ArrowUpRight/></a></div><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
    </section>

    <section className="process section-frame section-pad" id="process">
      <div className="section-heading reveal"><div><p className="kicker">04 / HOW I WORK</p><h2>A little structure.<br/><span>A lot of curiosity.</span></h2></div><p className="section-intro">A flexible process that keeps the work intentional, collaborative and moving forward.</p></div>
      <div className="process-grid">{process.map(([n, title, text])=><article className="process-card" key={n}><span className="process-number">{n}</span><div className="process-icon">{[<Compass/>,<Search/>,<Sparkles/>,<Layers3/>,<Zap/>][Number(n)-1]}</div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="contact section-frame section-pad" id="contact">
      <div className="contact-copy reveal"><p className="kicker">05 / YOUR TURN</p><h2>Have a good idea?<br/><span>Let's make it real.</span></h2><p className="contact-desc">Have a project, a collaboration in mind, or just want to talk design? My inbox is open.</p>
        <div className="contact-details"><a href="mailto:hello@syntaxheal.dev"><Mail/> hello@syntaxheal.dev</a><span><MapPin/> India · Available worldwide</span></div>
        <div className="contact-stamp">LET'S<br/>CREATE<span>✳</span></div>
      </div>
      <form className="contact-form reveal" onSubmit={e=>{e.preventDefault(); window.location.href=`mailto:hello@syntaxheal.dev?subject=${encodeURIComponent(e.target.subject.value)}&body=${encodeURIComponent(e.target.message.value)}`;}}>
        <label>Your name<input name="name" placeholder="What should I call you?" required/></label>
        <label>Your email<input name="email" type="email" placeholder="you@example.com" required/></label>
        <label>What are we making?<select name="subject" defaultValue=""><option value="" disabled>Choose a project type</option><option>Website / Landing page</option><option>UI/UX Design</option><option>Frontend Development</option><option>Something else</option></select></label>
        <label>Your message<textarea name="message" rows="4" placeholder="Tell me a little about your idea..." required/></label>
        <button className="button button-primary form-submit" type="submit">Send an enquiry <Send size={16}/></button>
        <small className="form-note">This opens your default email app with your message ready to send.</small>
      </form>
    </section>
  </>;
}
