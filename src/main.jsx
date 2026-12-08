import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Github, Menu, X, Cpu, Code2, Cog, ExternalLink } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import './style.css'

const projects = [
  {n:'01', title:'ElectroMech', type:'Web Development · Engineering', desc:'A web platform focused on engineering services and digital product experiences.', tags:['Next.js','TypeScript','Web'], tone:'lime', href:'https://electromechmw.vercel.app'},
  {n:'02', title:'Everest Printing', type:'Web Development · Business Website', desc:'A live website built to present Everest Printing and its services online.', tags:['Web Development','Business Website'], tone:'orange', href:'https://everesprinting.vercel.app'},
  {n:'03', title:'GrandGaze', type:'Web Development · Healthcare · EMR', desc:'An electronic medical record platform designed around practical clinical workflows and reliable health data management.', tags:['Django','PostgreSQL','Python'], tone:'blue', href:'https://grandgaze.onrender.com'},
  {n:'04', title:'Project Luso', type:'Web Development · Marketplace', desc:'A multi-vendor services marketplace with structured backend workflows and local payment integration planning.', tags:['Laravel','PHP','MySQL'], tone:'violet', href:'https://github.com/PeanutIncRepo/Project-Luso'},
  {n:'05', title:'SignSpeak', type:'AI · Accessibility · Mobile', desc:'A sign-language technology project focused on making communication more accessible through speech and sign workflows.', tags:['AI','Computer Vision','Flutter'], tone:'lime', href:'https://github.com/JosephMponda'},
  {n:'06', title:'M-265', type:'Mobile Development · Flutter', desc:'A phone-first social platform project built with Flutter and Firebase, with attention to constrained devices and data usage.', tags:['Flutter','Firebase','Mobile'], tone:'orange', href:'https://github.com/JosephMponda'},
  {n:'07', title:'Smart Cane', type:'Embedded Systems · Assistive Tech', desc:'An assistive mobility concept exploring sensor-based obstacle awareness and practical feedback for users.', tags:['Sensors','Electronics','Prototyping'], tone:'violet', href:'https://github.com/JosephMponda'},
  {n:'08', title:'ESP32 WiFi Car', type:'IoT · Embedded Systems', desc:'A wireless vehicle control build using microcontroller hardware and motor-control electronics.', tags:['ESP32','C++','IoT'], tone:'blue', href:'https://github.com/JosephMponda'}
]
function App(){
 const hero=useRef(null), [menu,setMenu]=useState(false)
 useEffect(()=>{const ctx=gsap.context(()=>{gsap.from('.eyebrow,.hero-title,.hero-copy,.hero-actions,.hero-note',{y:28,opacity:0,duration:1,stagger:.12,ease:'power3.out'});gsap.from('.project-row',{y:35,opacity:0,duration:.7,stagger:.1,ease:'power2.out',scrollTrigger:{trigger:'.projects',start:'top 75%'}})},hero);return()=>ctx.revert()},[])
 return <div ref={hero}>
  <header className="nav wrap"><a className="brand" href="#top">JM<span>.</span></a><nav className={menu?'open':''}><a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav><a className="nav-cta" href="https://github.com/JosephMponda" target="_blank" rel="noreferrer">Let's talk <ArrowUpRight size={15}/></a><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></header>
  <main id="top">
   <section className="hero wrap"><div className="hero-top"><span className="eyebrow"><i/> INDEPENDENT ENGINEER & DEVELOPER <span className="mono">· MALAWI</span></span><span className="availability">OPEN TO INTERNSHIPS & COLLABORATIONS</span></div>
    <h1 className="hero-title">Building useful<br/><em>things</em> with <span className="outline">technology.</span></h1>
    <div className="hero-bottom"><p className="hero-copy">I'm Joseph Mponda, a mechanical engineering student exploring the space between software, embedded systems and real-world problem solving.</p><div className="hero-actions"><a className="button dark" href="#work">Explore selected work <ArrowDownRight size={17}/></a><a className="text-link" href="https://github.com/JosephMponda" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15}/></a></div></div>
    <div className="hero-note"><span>SCROLL TO EXPLORE</span><span className="line"></span><span className="mono">01 / 04</span></div>
   </section>
   <section className="marquee" aria-label="Areas of focus"><div>ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EMBEDDED SYSTEMS <b>✳</b> PRODUCT THINKING <b>✳</b> ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b></div></section>
   <section className="projects wrap" id="work"><div className="section-head"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Projects in<br/><em>progress & practice.</em></h2></div><p>A selection of experiments, products and engineering builds. Each project reflects a problem worth working on.</p></div>
    <div className="project-list">{projects.map(p=><a className="project-row" href={p.href} target="_blank" rel="noreferrer" key={p.n}><span className="project-no mono">{p.n}</span><div className={'project-art '+p.tone}><div className="art-grid"></div><span>{p.n}</span><div className="art-symbol">{p.n==='01'?<Cpu/>:p.n==='02'?<Code2/>:<Cog/>}</div></div><div className="project-info"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><span className="project-arrow"><ArrowUpRight/></span></a>)}</div>
    <div className="all-work"><a className="text-link" href="https://github.com/JosephMponda?tab=repositories" target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight size={16}/></a></div>
   </section>
   <section className="about" id="about"><div className="wrap about-inner"><span className="eyebrow">02 / A LITTLE ABOUT ME</span><div className="about-content"><h2>Curious by nature.<br/><em>Practical by design.</em></h2><div><p>I study Mechanical Engineering at the Malawi University of Business and Applied Sciences. Alongside my studies, I build software and hardware projects to understand how technology works and where it creates value.</p><p>My interests span backend engineering, applied AI, embedded systems and product development. I value fundamentals, clear thinking and work that solves concrete problems.</p><a href="https://github.com/JosephMponda" className="text-link">Get in touch <ArrowUpRight size={16}/></a></div></div><div className="principles"><div><span>01</span><b>Build with intent</b><p>Start with the problem. Keep the solution focused.</p></div><div><span>02</span><b>Learn the fundamentals</b><p>Understand the system before adding complexity.</p></div><div><span>03</span><b>Make it useful</b><p>Prioritise function, reliability and real users.</p></div></div></div></section>
   <section className="contact wrap" id="contact"><span className="eyebrow">03 / HAVE A PROJECT IN MIND?</span><h2>Let's make<br/><em>something matter.</em></h2><a className="contact-link" href="https://github.com/JosephMponda">GitHub profile <ArrowUpRight/></a><div className="socials"><a href="https://github.com/JosephMponda" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div></section>
  </main><footer className="footer wrap"><a className="brand" href="#top">JM<span>.</span></a><span>DESIGNED & BUILT BY JOSEPH MPONDA</span><span className="mono">© {new Date().getFullYear()}</span></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>)
