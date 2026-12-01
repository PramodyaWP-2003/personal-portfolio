import React,{useState,useEffect} from 'react';
import{createRoot}from'react-dom/client';
import{BrowserRouter,Routes,Route,NavLink,Link,useParams,useLocation}from'react-router-dom';
import{motion,AnimatePresence,MotionConfig}from'motion/react';
import{Sun,Moon,Menu,X,ArrowUpRight,ArrowRight,Mail,GraduationCap,Layers,Code2,Cloud,Palette,ExternalLink}from'lucide-react';
import{SiReact,SiFigma,SiJavascript,SiNodedotjs,SiDocker,SiLinux,SiAdobephotoshop,SiAdobeillustrator,SiGithub,SiHtml5,SiCss3,SiNextdotjs,SiExpress,SiGit,SiAndroidstudio}from'react-icons/si';
import{profile,projects,certificates}from'./data';import './style.css';


const tech=[
    ['React',SiReact,'#61dafb'],
    ['Figma',SiFigma,'#f24e1e'],
    ['JavaScript',SiJavascript,'#eab308'],
    ['Node.js',SiNodedotjs,'#65a30d'],
    ['Docker',SiDocker,'#2496ed'],
    ['Linux',SiLinux,'#eab308'],
    ['Photoshop',SiAdobephotoshop,'#31a8ff'],
    ['Illustrator',SiAdobeillustrator,'#ff9a00'],
    ['GitHub',SiGithub,'#8b5cf6'],
    ['HTML',SiHtml5,'#e34f26'],
    ['CSS',SiCss3,'#1572b6'],
    ['Next.js',SiNextdotjs,'#888'],
    ['Express',SiExpress,'#888'],
    ['Git',SiGit,'#f05032'],
    ['Android Studio',SiAndroidstudio,'#3ddc84']
];
    
    const nav=[
        ['Home','/'],
        ['About me','/about'],
        ['Projects','/projects'],
        ['Skills','/skills'],
        ['Certifications','/certifications'],
        ['Contact','/contact']
    ];

function Tech({all=false})

{
    return <div className="techgrid">
    {
    
    tech.slice(0,all?tech.length:8).map(([name,Icon,color],i)=>
    <motion.div className="tech" key={name} whileHover={{y:-7,rotate:4}} whileTap={{scale:.94}}>
        <motion.span style={{color}} animate={{y:[0,-5,0]}} transition={{duration:3+i%3,repeat:Infinity,delay:i*.17}}>
            <Icon size={32}/>
            </motion.span><small>{name}</small>
    </motion.div>)
    
    }</div>
    
}

function Heading({tag,title,desc})
{
    return <motion.header className="heading" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}><span className="eyebrow">{tag}</span><h1>{title}</h1><p>{desc}</p></motion.header>
}

function Project({p,i=0})
{
    return <motion.article layout className="card project" whileHover={{y:-7}} whileTap={{scale:.985}} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}>
        <Link to={'/projects/'+p.id} className={'cover cover'+i%4}>

        {p.image?<img src={p.image} alt={p.title} loading="lazy" decoding="async"/>:<><span className="cover-mark">{['✳','◈','⌘','✦'][i%4]}</span><span>PROJECT / {String(i+1).padStart(2,'0')}</span></>}
        </Link>
        <div className="projectbody">
            <span className="eyebrow">{p.category}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
                {p.tools.map(t=><span key={t}>{t}</span>)}
            </div>
            <Link className="textlink" to={'/projects/'+p.id}>Explore project <ArrowUpRight size={17}/></Link>
        </div></motion.article>
        
}

function Home()
{
    return <><section className="hero">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
            <span className="eyebrow">✦ ICT UNDERGRADUATE / SRI LANKA</span>
            <h1>Design with purpose.<br/><em>Engineer experiences.</em></h1>
            <p>Hi, I’m {profile.name}. An aspiring UI/UX engineer, frontend developer and creative designer exploring the intersection of design and technology.</p>
            <div className="actions">
                <Link className="btn" to="/projects">Explore my work <ArrowRight size={18}/></Link>
                <Link className="btn secondary" to="/about">Get to know me</Link>
            </div>
        </motion.div>
        
        <div className="heroart">
            <div className="orb"/><div className="orbit o1"/><div className="orbit o2"/>
            <motion.div className="artcenter" animate={{y:[0,-12,0]}} transition={{duration:5,repeat:Infinity}}>{profile.photo?<img src={profile.photo} alt={profile.name}/>:<><span>✳</span><small>DESIGN × CODE</small></>}</motion.div>
            <span className="float f1"><SiFigma/></span>
            <span className="float f2"><SiReact/></span>
            <span className="float f3"><SiDocker/></span><div className="artlabel"><span className="signal"/> DESIGN / CODE / CREATE</div>
            </div></section><section className="focusgrid">{[["01","Interface design","Figma · Prototyping"],["02","Frontend engineering","React · JavaScript"],["03","Creative technology","Design · Development"]].map(([n,t,d])=><motion.article key={n} className="card focuscard" whileHover={{y:-5}} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><span className="eyebrow">{n} / FOCUS</span><h3>{t}</h3><p>{d}</p></motion.article>)}</section><section>
                <div className="sectionhead">
                    <h2>My creative toolkit</h2>
                    <Link to="/skills">All skills ↗</Link>
                    </div><Tech/></section><section>
                        <div className="sectionhead">
                            <h2>Selected work</h2>
                            <Link to="/projects">All projects ↗</Link>
                        </div>
                        <div className="grid">
                            {projects.slice(0,2).map((p,i)=><Project key={p.id} p={p} i={i}/>)}
                        </div></section>
                        
                        <section className="callout">
                            <h2>Always learning. Always creating.</h2>
                            <Link className="btn" to="/contact">Connect with me <ArrowRight size={18}/></Link>
                        </section></>}

function About()
{
    return <><Heading tag="01 / MY STORY" title="Curiosity meets creativity." desc="A student exploring design, engineering and the technologies that connect them."/>
    <div className="grid">
        <article className="card pad">
            <GraduationCap/>
            <h2>Education</h2>
            <h3>BICT (Hons.)</h3>
            <p>Faculty of Technology, University of Colombo</p>
            <span className="pill">Undergraduate · Ongoing</span>
        </article>
        <article className="card pad">
            <Palette/>
            <h2>Creative experience</h2>
            <p>I have completed paid graphic design work for businesses and individual clients, including social media content, labels, logos, banners and covers. I also edit videos using CapCut.</p>
        </article>
        <article className="card pad">
            <Code2/>
            <h2>Design & development</h2>
            <p>I enjoy translating Figma concepts into functional interfaces, with a particular interest in React and mobile application development. I have also worked with Java, Next.js and Express.js.</p>
        </article>
        <article className="card pad">
            <Cloud/><h2>Exploring infrastructure</h2>
            <p>I am developing my knowledge of Linux, Docker, networking and cloud technologies. My university studies also cover project management, business analytics and system administration.</p>
        </article>
    </div></>
}

function Projects()
{
    const [filter,set]=useState('All');
    return <><Heading tag="02 / SELECTED WORK" title="Ideas made tangible." desc="Academic projects, practical learning and commercial creative work."/>
    
    <div className="filters">
        {['All',...new Set(projects.map(p=>p.category))].map(c=><motion.button key={c} whileTap={{scale:.94}} aria-pressed={filter===c} className={filter===c?'active':''} onClick={()=>set(c)}>{c}</motion.button>)}
    </div>
    
    <motion.div layout className="grid">
        {projects.filter(p=>filter==='All'||p.category===filter).map(p=><Project key={p.id} p={p} i={projects.indexOf(p)}/>)}
    </motion.div></>
}

function Detail()
{
    const {id}=useParams();const p=projects.find(p=>p.id===id);if(!p)return <Heading title="Project not found"/>;return <>
    
    <Link to="/projects">← All projects</Link>
    <Heading tag={p.category} title={p.title} desc={p.description}/>
    <div className="card pad">

        <span className="pill">{p.status}</span>
        <h2>Project overview</h2>{p.image&&<img className="detailimage" src={p.image} alt={p.title}/>}
        <p>{p.description}</p>
        <h3>Technologies</h3>
        <div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div>

        <div className="actions">
            {p.repo&&<a className="btn" href={p.repo} target="_blank" rel="noreferrer">Repository <ExternalLink size={16}/></a>}
            {p.demo&&<a className="btn secondary" href={p.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16}/></a>}
        </div>
        
        {!p.repo&&!p.demo&&<p>Project links and further documentation will be added here.</p>}
    
    </div></>}

const groups=[
    ['UI/UX & frontend','Primary focus','Figma · HTML · CSS · JavaScript · React · UI implementation'],
    ['Web & mobile','Practical experience','Java · Android Studio · Next.js · Express.js'],
    ['DevOps & cloud','Currently learning','Linux · Docker · Git · GitHub · Networking · Cloud fundamentals'],
    ['Creative design','Commercial experience','Photoshop · Illustrator · CapCut · Premiere Pro (beginner)'],
    ['Business & systems','Academic knowledge','Project management · Business analytics · System administration']
];

function Skills(){
    return <><Heading tag="03 / TOOLKIT" title="Skills in motion." desc="A growing toolkit across design, development and infrastructure."/><Tech all/>
    
    <div className="grid space">
        {groups.map(([title,level,items])=><article className="card pad" key={title}><span className="pill">{level}</span><h2>{title}</h2><p>{items}</p></article>)}
    </div></>
}

function Certs(){
    return <><Heading tag="04 / CONTINUOUS LEARNING" title="Learning never stops." desc="Completed courses and ongoing professional development."/>
    
    <div className="grid">
        {certificates.map(c=><article className="card pad" key={c.title}><GraduationCap size={35}/><span className="pill">{c.status}</span>{c.image&&<img className="detailimage" src={c.image} alt={c.title}/>}<h2>{c.title}</h2><p>{c.issuer}</p>{c.url&&<a href={c.url} target="_blank" rel="noreferrer">View credential ↗</a>}</article>)}
    </div></>
}

function Contact(){
    return <><Heading tag="05 / SAY HELLO" title="Let’s create something." desc="Open to internship opportunities, creative collaborations and conversations about technology."/>
    
    <div className="card pad">
        <Mail size={40}/>
        <h2>Get in touch</h2>
        <p>Connect with me through my professional channels.</p>
        
        <div className="actions">
            {[
                ['Email',profile.email?'mailto:'+profile.email:''],
                ['GitHub',profile.github],['LinkedIn',profile.linkedin],
                ['Download CV',profile.cv]
            ].map(([label,url])=>url?<a key={label} className="btn secondary" href={url}>{label} ↗</a>:<span className="pill" key={label}>{label} · Coming soon</span>)}</div></div></>
}

function App(){
    const [dark,setDark]=useState(()=>localStorage.getItem('theme')!=='light');
    const [open,setOpen]=useState(false);
    const location=useLocation();
    useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark]);
    useEffect(()=>{window.scrollTo(0,0);setOpen(false)},[location.pathname]);
    
    return <><div className="ambient" aria-hidden="true"/><a className="skip" href="#main">Skip to content</a><nav className="nav"><Link className="brand" to="/"><span>✳</span> {profile.initials}<b>.</b></Link>
    
    <div className={'navlinks '+(open?'open':'')}>{nav.map(([name,path])=>
        <NavLink key={path} to={path} end={path==='/'}>{name}</NavLink>)}
    </div>

    <div className="navbuttons">
        <button className="iconbtn" aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button>
        <button className="iconbtn mobile" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div></nav>

    <main id="main">
        <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
                <Routes location={location}>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/projects" element={<Projects/>}/>
                    <Route path="/projects/:id" element={<Detail/>}/>
                    <Route path="/skills" element={<Skills/>}/>
                    <Route path="/certifications" element={<Certs/>}/>
                    <Route path="/contact" element={<Contact/>}/>
                    <Route path="*" element={<Heading title="Page not found" desc="Use the navigation to continue."/>}/>
                </Routes>
            </motion.div>
        </AnimatePresence>
    </main>
    
    <footer>

        <div>
            <Link className="brand" to="/">✳ {profile.initials}.</Link>
            <p>Designed with curiosity. Built with purpose.</p>
        </div>
        
        <div className="footerlinks">{nav.map(([n,p])=>
            <Link key={p} to={p}>{n}</Link>)}
        </div><small>© {new Date().getFullYear()} {profile.name}</small>
    </footer></>
};createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><BrowserRouter><App/></BrowserRouter></MotionConfig>);
