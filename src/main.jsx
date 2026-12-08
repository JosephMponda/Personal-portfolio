import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Github, Menu, X, Phone, Linkedin, MessageCircle, Cpu, Code2, Cog } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import './style.css'

const phone = '+265981951937'
const whatsapp = 'https://wa.me/265981951937?text=Hello%20Joseph%2C%20I%20would%20like%20to%20discuss%20a%20project.'
const projects = [
  {n:'01', title:'ElectroMech', type:'Web Development · Engineering', desc:'A web platform focused on engineering services and digital product experiences.', tags:['Next.js','TypeScript','Web'], tone:'lime', brand:'EM', href:'https://electromechmw.vercel.app'},
  {n:'02', title:'Everest Printing', type:'Web Development · Business Website', desc:'A live website built to present Everest Printing and its services online.', tags:['Web Development','Business Website'], tone:'orange', brand:'EVEREST', href:'https://everestprinting.vercel.app'},
  {n:'03', title:'GrandGaze', type:'Web Development · Healthcare · EMR', desc:'An electronic medical record platform designed around practical clinical workflows and reliable health data management.', tags:['Django','PostgreSQL','Python'], tone:'blue', brand:'GG', href:'https://grandgaze.onrender.com'},
  {n:'04', title:'Project Luso', type:'Web Development · Marketplace', desc:'A multi-vendor services marketplace with structured backend workflows and local payment integration planning.', tags:['Laravel','PHP','MySQL'], tone:'violet', brand:'LUSO', href:'https://github.com/PeanutIncRepo/Project-Luso'},
  {n:'05', title:'SignSpeak', type:'AI · Accessibility · Mobile', desc:'A sign-language technology project focused on making communication more accessible through speech and sign workflows.', tags:['AI','Computer Vision','Flutter'], tone:'lime', brand:'SIGN', href:'https://github.com/JosephMponda'},
  {n:'06', title:'M-265', type:'Mobile Development · Flutter', desc:'A phone-first social platform project built with Flutter and Firebase, with attention to constrained devices and data usage.', tags:['Flutter','Firebase','Mobile'], tone:'orange', brand:'M265', href:'https://m-265.com'},
  {n:'07', title:'Smart Cane', type:'Embedded Systems · Assistive Tech', desc:'An assistive mobility concept exploring sensor-based obstacle awareness and practical feedback for users.', tags:['Sensors','Electronics','Prototyping'], tone:'violet', brand:'SC', href:'https://github.com/JosephMponda'},
  {n:'08', title:'ESP32 WiFi Car', type:'IoT · Embedded Systems', desc:'A wireless vehicle control build using microcontroller hardware and motor-control electronics.', tags:['ESP32','C++','IoT'], tone:'blue', brand:'ESP32', href:'https://github.com/JosephMponda'}
]
function App(){
 const hero=useRef(null), [menu,setMenu]=useState(false)
 const [request,setRequest]=useState({name:'',service:'Website design and development',details:''})
 const requestMessage = () => `Hi Joseph,

Service: ${request.service}
Name: ${request.name.trim()}

${request.details.trim()}`
 const sendRequestEmail = () => {
  const subject = encodeURIComponent('Service request: '+request.service)
  const body = encodeURIComponent(requestMessage())
  window.location.href = `mailto:mpondajoseph84@gmail.com?subject=${subject}&body=${body}`
 }
 const sendRequestWhatsApp = () => {
  window.open('https://wa.me/265981951937?text='+encodeURIComponent(requestMessage()),'_blank','noopener,noreferrer')
 }
 useEffect(()=>{const ctx=gsap.context(()=>{gsap.from('.hero .eyebrow,.hero-title,.hero-copy,.hero-actions,.hero-note',{y:28,opacity:0,duration:1,stagger:.12,ease:'power3.out'});gsap.from('.project-row',{y:35,opacity:0,duration:.7,stagger:.1,ease:'power2.out',scrollTrigger:{trigger:'.projects',start:'top 75%'}});gsap.from('.profile-copy > *',{y:30,opacity:0,duration:.8,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:'.profile-section',start:'top 70%'}});
  gsap.fromTo('.portrait-frame',{clipPath:'inset(30% 30% 30% 30% round 34px)',opacity:0},{clipPath:'inset(0% 0% 0% 0% round 34px)',opacity:1,duration:1.4,ease:'power4.out',delay:.2});
  gsap.fromTo('.portrait-frame img',{scale:1.3},{scale:1,duration:1.6,ease:'power3.out',delay:.2});
  gsap.to('.portrait-frame img',{yPercent:6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
  gsap.from('.portrait-tag',{opacity:0,y:20,duration:.8,delay:1.2});
  gsap.utils.toArray('.section-head h2,.about h2,.contact h2').forEach(h=>gsap.from(h,{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
  gsap.from('.principles>div',{y:30,opacity:0,duration:.7,stagger:.12,scrollTrigger:{trigger:'.principles',start:'top 85%'}});
  const slide=gsap.to('.marquee .track',{xPercent:-50,ease:'none',duration:28,repeat:-1});
  ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{gsap.to(slide,{timeScale:1+Math.abs(s.getVelocity())/350,duration:.3,overwrite:true,onComplete:()=>gsap.to(slide,{timeScale:1,duration:1})})}})
  },hero);return()=>ctx.revert()},[])
 return <div ref={hero}>
  <header className="nav wrap"><a className="brand" href="#top">JM<span>.</span></a><nav className={menu?'open':''}><a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav><a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Let's talk <MessageCircle size={15}/></a><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></header>
  <main id="top">
   <section className="hero wrap"><div className="hero-top"><span className="eyebrow"><i/> INDEPENDENT ENGINEER & DEVELOPER <span className="mono">· MALAWI</span></span><span className="availability">OPEN TO INTERNSHIPS & COLLABORATIONS</span></div>
    <div className="hero-main"><h1 className="hero-title">Building useful<br/><em>things</em> with <span className="outline">technology.</span></h1><div className="portrait-frame"><div className="art-grid"></div><img src="/joseph-mponda.webp" alt="Joseph Mponda wearing a black suit and tie" /><span className="portrait-tag"><i/> Based in Malawi</span></div></div>
    <div className="hero-bottom"><p className="hero-copy">I'm Joseph Mponda, a mechanical engineering student exploring the space between software, embedded systems and real-world problem solving.</p><div className="hero-actions"><a className="button dark" href="#work">Explore selected work <ArrowDownRight size={17}/></a><a className="text-link" href="https://github.com/JosephMponda" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15}/></a></div></div>
    <div className="hero-note"><span>SCROLL TO EXPLORE</span><span className="line"></span><span className="mono">01 / 04</span></div>
   </section>
   <section className="marquee" aria-label="Areas of focus"><div className="track"><span>ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EMBEDDED SYSTEMS <b>✳</b> PRODUCT THINKING <b>✳</b> ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EMBEDDED SYSTEMS <b>✳</b> PRODUCT THINKING <b>✳</b> </span><span aria-hidden="true">ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EMBEDDED SYSTEMS <b>✳</b> PRODUCT THINKING <b>✳</b> ENGINEERING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EMBEDDED SYSTEMS <b>✳</b> PRODUCT THINKING <b>✳</b> </span></div></section>
   <section className="projects wrap" id="work"><div className="section-head"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Projects in<br/><em>progress & practice.</em></h2></div><p>A selection of experiments, products and engineering builds. Each project reflects a problem worth working on.</p></div>
    <div className="project-list">{projects.map(p=><a className="project-row" href={p.href} target="_blank" rel="noreferrer" key={p.n}><span className="project-no mono">{p.n}</span><div className={'project-art '+p.tone}><div className="art-grid"></div><span>{p.n}</span><div className="brand-mark">{p.brand}</div></div><div className="project-info"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><span className="project-arrow"><ArrowUpRight/></span></a>)}</div>
    <div className="all-work"><a className="text-link" href="https://github.com/JosephMponda?tab=repositories" target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight size={16}/></a></div>
   </section>
   <section className="about" id="about"><div className="wrap about-inner"><span className="eyebrow">02 / A LITTLE ABOUT ME</span><div className="about-content"><h2>Curious by nature.<br/><em>Practical by design.</em></h2><div><p>I study Mechanical Engineering at the Malawi University of Business and Applied Sciences. Alongside my studies, I build software and hardware projects to understand how technology works and where it creates value.</p><p>My interests span backend engineering, applied AI, embedded systems and product development. I value fundamentals, clear thinking and work that solves concrete problems.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="text-link">Get in touch <ArrowUpRight size={16}/></a></div></div><div className="principles"><div><span>01</span><b>Build with intent</b><p>Start with the problem. Keep the solution focused.</p></div><div><span>02</span><b>Learn the fundamentals</b><p>Understand the system before adding complexity.</p></div><div><span>03</span><b>Make it useful</b><p>Prioritise function, reliability and real users.</p></div></div></div></section>
   <section className="profile-section wrap"><div className="profile-copy"><span className="eyebrow">THE PERSON BEHIND THE WORK</span><h2>Good work starts<br/>with <em>curiosity.</em></h2><p>I'm interested in engineering problems where software, hardware and thoughtful design meet. If you have a project, opportunity or idea worth exploring, let's talk.</p><a className="button dark" href="#request">Start a project <ArrowUpRight size={17}/></a></div></section>
   <section className="contact wrap" id="contact"><span className="eyebrow">03 / HAVE A PROJECT IN MIND?</span><h2>Let's make<br/><em>something matter.</em></h2><a className="contact-link" href="#request">Start a project <ArrowUpRight/></a><div className="socials"><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a><a href="tel:+265981951937"><Phone size={17}/> Call {phone}</a><a href="https://www.linkedin.com/in/joseph-mponda-5217b32a5" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="https://github.com/JosephMponda" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div></section>
   <section className="request-section wrap" id="request">
    <div className="request-intro"><span className="eyebrow">04 / PROJECT ENQUIRY</span><h2>Request a<br/><em>service.</em></h2><p>Tell me what you need. Choose how you would like to send your enquiry.</p></div>
    <form className="request-form" onSubmit={e=>e.preventDefault()}>
     <label htmlFor="request-name">Your name</label>
     <input id="request-name" name="name" autoComplete="name" value={request.name} onChange={e=>setRequest({...request,name:e.target.value})} placeholder="How should I address you?" />
     <label htmlFor="request-service">Service</label>
     <select id="request-service" name="service" value={request.service} onChange={e=>setRequest({...request,service:e.target.value})}>
      <option>Website design and development</option><option>UI/UX design</option><option>Mobile app</option><option>Something else</option>
     </select>
     <label htmlFor="request-details">About your project</label>
     <textarea id="request-details" name="details" rows="5" value={request.details} onChange={e=>setRequest({...request,details:e.target.value})} placeholder="Describe what you have in mind..." />
     <div className="request-actions">
      <button type="button" className="button dark" onClick={sendRequestEmail}>Send by email <ArrowUpRight size={16}/></button>
      <button type="button" className="button outline-button" onClick={sendRequestWhatsApp}>Send on WhatsApp <MessageCircle size={16}/></button>
      <a className="button outline-button" href="tel:+265981951937">Call me <Phone size={16}/></a>
     </div>
    </form>
   </section>
  </main><footer className="footer wrap"><a className="brand" href="#top">JM<span>.</span></a><span>DESIGNED & BUILT BY JOSEPH MPONDA</span><span className="mono">© {new Date().getFullYear()}</span></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>)
