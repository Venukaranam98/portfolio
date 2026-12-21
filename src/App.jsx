import { useState, useEffect } from "react";
import "./style.css";
import { logos } from "./logos.js";
import { initMotion } from "./motion.js";
import { initOrbit } from "./orbit.js";

const github = "https://github.com/Venukaranam98";
const groups = [
  ["Backend Development", ["Python", "FastAPI", "Celery", "REST APIs", "JWT Authentication", "Pydantic"]],
  ["Databases & ORM", ["PostgreSQL", "SQLAlchemy", "Redis", "MongoDB", "ChromaDB"]],
  ["Tools & DevOps", ["Docker", "Git", "GitHub", "GitHub Actions", "Pytest", "Postman", "Swagger / OpenAPI"]],
  ["Frontend Development", ["JavaScript", "React.js"]],
];
function SymbolIcon({name}) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
  {name==="REST APIs"? <><path d="M4 12h16M7 8l-4 4 4 4m10-8 4 4-4 4"/><circle cx="12" cy="5" r="2"/><path d="M12 7v3"/></> : name==="Celery"? <><rect x="3" y="3" width="7" height="7" rx="1.5"/><path d="M10 6.5h4v11h-4m4-11h4"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="m17 3 4 3.5-4 3.5"/></> : name==="GitHub Actions"? <><circle cx="5" cy="5" r="2"/><path d="M5 7v10a2 2 0 0 0 2 2h3M5 11h5"/><circle cx="15" cy="11" r="5"/><path d="m13 11 1.5 1.5L17 9.5"/><circle cx="12" cy="19" r="2"/></> : name==="Pytest"? <><path d="M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M8 14h8m-6 3 1.4 1.4L15 15"/></> : name==="ChromaDB"? <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></> : <path d="M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2z"/>}
  </svg>;
}
function ActionIcon({docs=false}) {
  return <svg className="action-icon" viewBox="0 0 24 24" aria-hidden="true">{docs ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></> : <><path d="M13 5h6v6m0-6-9 9"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></>}</svg>;
}
function TechIcon({name}) {
  return logos[name] ? <img className="tech-icon" src={logos[name]} alt="" aria-hidden="true" /> : <span className={"tech-symbol"+(name==="Celery"?" celery-symbol":name==="GitHub Actions"?" actions-symbol":name==="Pytest"?" pytest-symbol":"")} aria-hidden="true"><SymbolIcon name={name}/></span>;
}
const projects = [
  {name:"E-Kart", subtitle:"Full-Stack E-Commerce Platform", description:"A full-stack e-commerce platform with secure authentication, shopping workflows, payments and an admin dashboard.", highlights:[["Idempotency implementation", " to prevent duplicate API processing on retries"], ["Redis caching & rate limiting", " with cache invalidation and login protection"], ["JWT authentication & access control", " for customer and admin workflows"], ["Razorpay integration & background tasks", " for payments and transactional emails"], ["Docker containerization", " for consistent application deployment"]], tags:["Python","FastAPI","PostgreSQL","SQLAlchemy","Redis","Docker","React"], demo:"https://e-kart-frontend.pages.dev/login", docs:"https://e-kart-backend-qyf8.onrender.com/docs"},
  {name:"PDF Insight API", subtitle:"AI-Powered RAG Document Question Answering", description:"A FastAPI service that lets users upload PDFs and ask natural-language questions about their content.", highlights:[["Retrieval-Augmented Generation (RAG)", " for document-based question answering"], ["PDF ingestion pipeline", " with text extraction, chunking and HuggingFace embeddings"], ["ChromaDB vector search", " for semantic retrieval of relevant document context"], ["LangChain & Groq LLM integration", " for context-grounded answers"], ["Pydantic validation & OpenAPI docs", " for structured, documented REST APIs"]], tags:["Python","FastAPI","LangChain","ChromaDB","HuggingFace Embeddings","Groq API"], demo:"https://pdf-insight-api-1.onrender.com", docs:"https://pdf-insight-api-1.onrender.com/docs"},
];
const orbitSections = [["about","About"],["skills","Skills"],["projects","Projects"],["education","Education"],["contact","Contact"]];
function OrbitIcon({name}) {
 return <svg viewBox="0 0 24 24" aria-hidden="true">
 {name==="about"?<><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>:name==="skills"?<><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></>:name==="projects"?<><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 7h18m-11 0v2h4v-2"/></>:name==="education"?<><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/></>:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>}
 </svg>;
}
function OrbitNav(){
 return <><nav className="orbit-nav" aria-label="Interactive section navigator">
   <div className="orbit-field" aria-hidden="true"><div className="orbit-track track-outer"/><div className="orbit-track track-inner"/><div className="orbit-track track-tilted"/><div className="orbit-sweep"/><div className="orbit-core"><small>EXPLORE</small></div></div>
   <div className="orbit-nodes">{orbitSections.map(([id,label],i)=><a className="orbit-node" key={id} href={"#"+id} data-orbit-target={id} style={{"--angle":(i*72-90)+"deg"}} aria-label={"Go to "+label}><OrbitIcon name={id}/><span>{label}</span></a>)}</div>
   <div className="orbit-hint">Drag to rotate · Select a section</div>
 </nav><nav className="orbit-rail" aria-label="Section progress">{orbitSections.map(([id,label])=><a key={id} href={"#"+id} data-rail-target={id} aria-label={"Go to "+label}><span>{label}</span><i/></a>)}</nav></>;
}

export default function App() {
  const [menuOpen,setMenuOpen]=useState(false);
  useEffect(() => {const motion=initMotion();const orbit=initOrbit();return ()=>{motion();orbit();};}, []);
  const close=()=>setMenuOpen(false);
  return <>
    <div className="cursor-glow" aria-hidden="true"/><div className="scroll-progress" aria-hidden="true"/><div className="cursor-ring" aria-hidden="true"/><div className="cursor-trail" aria-hidden="true">{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
    <header className="topbar"><div className="wrap nav"><button className="menu" aria-expanded={menuOpen} aria-controls="navigation" onClick={()=>setMenuOpen(!menuOpen)}>MENU</button><nav id="navigation" aria-label="Main navigation" className={menuOpen?"navlinks open":"navlinks"}>{["ABOUT","SKILLS","PROJECTS","EDUCATION"].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={close}>{x}</a>)}<a href="#contact" className="nav-cta" onClick={close}>CONTACT ↗</a></nav></div></header>
    <main>
      <div className="wrap hero" id="home"><OrbitNav/><div className="eyebrow">OPEN TO INTERNSHIPS & JOB OPPORTUNITIES</div><h1>Hi, I'm Karanam Venugopal.<br/><span className="h1-accent">Backend Developer.</span></h1><p className="hero-copy">I build <strong>reliable backend systems</strong> and practical web applications using <strong>Python, FastAPI and PostgreSQL.</strong> I enjoy designing secure APIs, working with databases and solving real-world problems.</p><div className="hero-actions"><a className="btn btn-primary" href="#projects">Explore my work ↗</a><a className="btn" href={github} target="_blank" rel="noopener noreferrer"><TechIcon name="GitHub"/> GitHub ↗</a><a className="btn resume-btn" href={import.meta.env.BASE_URL+"Karanam_Venugopal_Resume.pdf"} download="Karanam_Venugopal_Resume.pdf"><svg className="action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/></svg><span>Download Resume</span></a><a className="btn text-btn" href="#contact">Get in touch ↗</a></div><div className="hero-meta"><span><i className="dot"/> PYTHON · FASTAPI</span><span>POSTGRESQL · REDIS</span><span>DOCKER · SQLALCHEMY</span></div></div>
      <section id="about"><div className="wrap"><div className="section-head"><div><h2 className="section-title">A little about me.</h2></div></div><div className="about-grid"><p className="about-text">I'm a Computer Science and Engineering student specializing in AI & Machine Learning, graduating in 2027. My primary focus is <strong>backend development</strong>, building reliable REST APIs, secure authentication systems and scalable backend services.<br/><br/>I'm also passionate about <strong>integrating AI into backend applications</strong>, with hands-on experience in RAG pipelines, LLM integration, vector databases and document processing.</p><div className="quick-facts">{[["2027","Graduation"],["8.14","CGPA"],["Python","Primary language"],["5","Projects built"]].map(([a,b])=><div className="fact" key={b}><b>{a}</b><span>{b}</span></div>)}</div></div></div></section>
      <section id="skills"><div className="wrap"><div className="section-head"><div><h2 className="section-title">Technologies I work with.</h2></div></div><div className="skills-grid">{groups.map(([title,items])=><div className="skill-card" key={title}><h3>{title}</h3><div className="chips">{items.map(x=><span className={"chip"+(["Python","FastAPI","Celery","PostgreSQL","Redis","Docker","SQLAlchemy"].includes(x)?" key-skill":"")} key={x}><TechIcon name={x}/><span>{x}</span></span>)}</div></div>)}</div></div></section>
      <section id="projects"><div className="wrap"><div className="section-head"><div><h2 className="section-title">Featured projects.</h2></div></div><div className="projects">{projects.map(p=><article className="project" key={p.name}><h3>{p.name}</h3><div className="project-subtitle">{p.subtitle}</div><p>{p.description}</p><ul className="highlights">{p.highlights.map(([label, detail])=><li key={label}><strong>{label}</strong>{detail}</li>)}</ul><div className="stack-label">TECH STACK</div><div className="chips">{p.tags.map(t=><span className="chip" key={t}><TechIcon name={t}/><span>{t}</span></span>)}</div><div className="project-actions"><a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer"><ActionIcon/> Live Demo</a><a className="btn" href={p.docs} target="_blank" rel="noopener noreferrer"><ActionIcon docs/> API Docs</a></div></article>)}</div><div className="all-projects"><a className="btn" href={github} target="_blank" rel="noopener noreferrer"><TechIcon name="GitHub"/> View all projects on GitHub ↗</a></div></div></section>
      <section id="education"><div className="wrap"><div className="section-head"><div><h2 className="section-title">Education.</h2></div></div><div className="education-list">
        <div className="education-card"><div><h3>Siddhartha Institute of Science and Technology</h3><p>B.Tech — Computer Science and Engineering (AI &amp; Machine Learning)</p><p className="education-cgpa">CGPA: <strong>8.14</strong></p></div><div className="education-year">2023 – 2027 (Pursuing)</div></div>
        <div className="education-card"><div><h3>Sree Saraswathi Jr. College</h3><p>Intermediate (MPC)</p><p className="education-cgpa">CGPA: <strong>6.82</strong></p></div><div className="education-year">2021 – 2023</div></div>
        <div className="education-card"><div><h3>Rotary EM High School</h3><p>Secondary School Certificate (SSC)</p><p className="education-cgpa">CGPA: <strong>7.37</strong></p></div><div className="education-year">2020 – 2021</div></div>
      </div></div></section>
      <section id="contact"><div className="wrap"><div className="contact-box"><div><h2>Let's connect.</h2><p>I'm open to internships and job opportunities in backend development. If you're hiring or would like to collaborate, feel free to reach out.</p></div><a className="btn btn-primary email-action" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=venukaranam98145%40gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Compose email in Gmail to venukaranam98145@gmail.com" title="Compose in Gmail (opens in a new tab)"><svg className="action-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span>venukaranam98145@gmail.com</span></a></div></div></section>
    </main><footer className="wrap"><span>© 2026 KARANAM VENUGOPAL</span><a href={github} target="_blank" rel="noopener noreferrer" className="footer-github"><TechIcon name="GitHub"/> GITHUB ↗</a></footer>
  </>;
}
