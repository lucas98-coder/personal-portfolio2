import {useEffect,useState} from 'react';
import {ArrowUpRight,ArrowDown,Sun,Moon,Menu,X,Github,Linkedin,Mail,Code2,Cloud} from 'lucide-react';
import {motion,MotionConfig,useScroll,useSpring} from 'motion/react';
import portrait from '../assets/images/hero-portrait.jpeg';
import Experience from './Experience.jsx';
import Projects from './Projects.jsx';
import ProfileSections from './ProfileSections.jsx';
import resume from '../assets/docs/Resume.pdf';
const links=[['About','about'],['Skills','skills'],['Work','work'],['Contact','contact']];
export default function App(){
 const [theme,setTheme]=useState(()=>localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
 const [open,setOpen]=useState(false);
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:120,damping:30,restDelta:.001});
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('theme',theme)},[theme]);
 return <MotionConfig reducedMotion="user"><motion.div aria-hidden="true" style={{position:"fixed",top:0,left:0,right:0,height:3,background:"var(--accent)",transformOrigin:"0%",scaleX:progress,zIndex:30,pointerEvents:"none"}}/><a className="skip" href="#main">Skip to content</a><header className="shell nav"><a className="brand" href="#main">sayeed<span>.</span></a><nav id="navigation" aria-label="Main navigation" className={open?'links open':'links'}>{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav><div className="nav-actions"><button className="icon-button" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button><button className="icon-button mobile" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
 <main id="main" className="shell"><section className="hero"><motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55}} className="hero-copy"><p className="eyebrow"><span className="dot"/> Open to opportunities</p><p className="intro">Hey, I'm</p><h1>Mohammad<br/>Sayeed<span>.</span></h1><p className="role">Aspiring software developer.</p><p className="description">Computer Science Engineering student exploring full-stack development, cloud and security. I enjoy building thoughtful digital experiences and learning through real projects.</p><div className="actions"><a className="primary" href="#work">Explore my work <ArrowUpRight size={18}/></a><a className="secondary" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={18}/></a></div><div className="socials"><a aria-label="GitHub" href="https://github.com/lucas98-coder"><Github/></a><a aria-label="LinkedIn" href="https://www.linkedin.com/in/mohammad-sayeed-kazi-749206329/"><Linkedin/></a><a aria-label="Email" href="mailto:mohammadsayeed.dev@gmail.com"><Mail/></a></div></motion.div><motion.figure initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.7}} className="portrait"><img src={portrait} alt="Mohammad Sayeed"/><figcaption>01 / A little about me</figcaption></motion.figure></section>
 <ProfileSections/>
 <Projects/><Experience/>
 <section id="contact" className="section"><p className="kicker">06 / Contact</p><h2>Let's connect.</h2><a className="primary" href="mailto:mohammadsayeed.dev@gmail.com">Say hello <ArrowUpRight size={18}/></a></section></main><footer className="shell footer">© {new Date().getFullYear()} Mohammad Sayeed <a href="#main">Back to top ↑</a></footer></MotionConfig>;
}