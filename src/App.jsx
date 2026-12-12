import {useEffect,useState,useRef} from 'react';
import {ArrowUpRight,ArrowDown,Sun,Moon,Menu,X,Github,Linkedin,Mail,Code2,Cloud} from 'lucide-react';
import {motion,MotionConfig,useScroll,useSpring} from 'motion/react';
import gsap from 'gsap';
import portrait from '../assets/images/hero-portrait.jpeg';
import Experience from './Experience.jsx';
import Projects from './Projects.jsx';
import ProfileSections from './ProfileSections.jsx';
import resume from '../assets/docs/Resume.pdf';
const links=[['About','about'],['Skills','skills'],['Work','work'],['Contact','contact']];
export default function App(){
 const [theme,setTheme]=useState(()=>localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
 const [open,setOpen]=useState(false);
 const heroRef=useRef(null);
 useEffect(()=>{
 const root=heroRef.current;if(!root)return;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.fromTo(root.querySelectorAll('.hero-copy > *'),{y:24,opacity:0},{y:0,opacity:1,duration:.85,stagger:.09,ease:'power3.out'});
 gsap.fromTo(root.querySelector('.hero-art'),{scale:.94,opacity:0},{scale:1,opacity:1,duration:1.2,ease:'power3.out'});
 gsap.to(root.querySelectorAll('.orbit-tag'),{y:-8,duration:2.4,stagger:.3,repeat:-1,yoyo:true,ease:'sine.inOut'});
 });
 mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
 const art=root.querySelector('.hero-art'),glow=root.querySelector('.hero-glow');
 const x=gsap.quickTo(art,'x',{duration:.6,ease:'power3'}),y=gsap.quickTo(art,'y',{duration:.6,ease:'power3'});
 const move=e=>{const b=root.getBoundingClientRect();x(((e.clientX-b.left)/b.width-.5)*32);y(((e.clientY-b.top)/b.height-.5)*24);glow.style.setProperty('--mx',e.clientX-b.left+'px');glow.style.setProperty('--my',e.clientY-b.top+'px')};
 const reset=()=>{x(0);y(0);glow.style.removeProperty('--mx');glow.style.removeProperty('--my')};
 root.addEventListener('pointermove',move);root.addEventListener('pointerleave',reset);
 const clean=[...root.querySelectorAll('.actions a')].map(el=>{const move=e=>{const b=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-b.left-b.width/2)*.15,y:(e.clientY-b.top-b.height/2)*.2,duration:.3,overwrite:true})};const leave=()=>gsap.to(el,{x:0,y:0,duration:.4,overwrite:true});el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);gsap.killTweensOf(el);gsap.set(el,{clearProps:'transform'})}});
 return()=>{root.removeEventListener('pointermove',move);root.removeEventListener('pointerleave',reset);clean.forEach(f=>f());gsap.killTweensOf(art)};
 });
 return()=>mm.revert();
 },[]);
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:120,damping:30,restDelta:.001});
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('theme',theme)},[theme]);
 return <MotionConfig reducedMotion="user"><motion.div aria-hidden="true" style={{position:"fixed",top:0,left:0,right:0,height:3,background:"var(--accent)",transformOrigin:"0%",scaleX:progress,zIndex:30,pointerEvents:"none"}}/><a className="skip" href="#main">Skip to content</a><header className="shell nav"><a className="brand" href="#main">sayeed<span>.</span></a><nav id="navigation" aria-label="Main navigation" className={open?'links open':'links'}>{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav><div className="nav-actions"><button className="icon-button" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button><button className="icon-button mobile" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
 <main id="main" className="shell"><section className="hero hero-v2" ref={heroRef}><div className="hero-glow" aria-hidden="true"/><div className="hero-copy"><p className="eyebrow"><span className="dot"/> Open to opportunities</p><p className="intro">Hey, I'm</p><h1>Mohammad<br/>Sayeed<span>.</span></h1><p className="role">Aspiring software developer.</p><p className="description">Computer Science Engineering student exploring full-stack development, cloud and security. I enjoy building thoughtful digital experiences and learning through real projects.</p><div className="actions"><a className="primary" href="#work">Explore my work <ArrowUpRight size={18}/></a><a className="secondary" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={18}/></a></div><div className="socials"><a aria-label="GitHub" href="https://github.com/lucas98-coder"><Github/></a><a aria-label="LinkedIn" href="https://www.linkedin.com/in/mohammad-sayeed-kazi-749206329/"><Linkedin/></a><a aria-label="Email" href="mailto:mohammadsayeed.dev@gmail.com"><Mail/></a></div></div><figure className="hero-art"><div className="orbit orbit-one" aria-hidden="true"/><div className="orbit orbit-two" aria-hidden="true"/><img src={portrait} alt="Mohammad Sayeed"/><span className="orbit-tag tag-dev"><Code2 size={16}/> Developer</span><span className="orbit-tag tag-cloud"><Cloud size={16}/> Cloud</span><span className="orbit-tag tag-sec">Security</span><span className="orbit-tag tag-ai">AI</span></figure></section>
 <ProfileSections/>
 <Projects/><Experience/>
 <section id="contact" className="section"><p className="kicker">06 / Contact</p><h2>Let's connect.</h2><a className="primary" href="mailto:mohammadsayeed.dev@gmail.com">Say hello <ArrowUpRight size={18}/></a></section></main><footer className="shell footer">© {new Date().getFullYear()} Mohammad Sayeed <a href="#main">Back to top ↑</a></footer></MotionConfig>;
}