import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowDownToLine, ArrowUpRight, BriefcaseBusiness, Check, ChevronRight,
  Code2, Copy, ExternalLink, Github, GraduationCap, House, Linkedin, Menu,
  MessageCircle, Plus, Rocket, Send, Sparkles, UserRound, X, Zap
} from 'lucide-react';
import './styles.css';

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/shubham-shrivastav-911078294/',
  github: 'https://github.com/shubhamshrivastav1',
  portfolio: 'https://shubham-portfolio-six-gamma.vercel.app/',
};
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
const starters = ['Tell me about yourself', 'What are your technical skills?', 'Explain the QuickShow project', 'Why should we hire you?'];
const skills = ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth', 'Java', 'Python', 'SQL', 'Tailwind CSS', 'Git & GitHub'];
const projects = [
  { name: 'QuickShow', kind: 'Movie ticket booking platform', description: 'A full-stack movie booking platform with movie discovery, interactive seat selection, booking management, Clerk authentication, Stripe payments, TMDB data, and an admin dashboard.', stack: 'MongoDB · Express · React · Node.js · Stripe', mark: 'QS' },
  { name: 'GreenCart', kind: 'Grocery delivery application', description: 'A full-stack grocery application with customer and seller modules, JWT authentication, REST APIs, cart management, and seller-side inventory and order handling.', stack: 'MongoDB · Express · React · Node.js · JWT', mark: 'GC' },
];
const initialMessage = { role: 'assistant', text: "Hi! I'm Shubham's AI assistant. Ask me about his skills, experience, education, projects, or anything an interviewer may want to know. I'll answer using his resume and prepared interview knowledge." };

function App() {
  const [section, setSection] = useState('overview');
  const [drawer, setDrawer] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiState, setApiState] = useState('checking');
  const [copied, setCopied] = useState(-1);
  const chatEnd = useRef(null);
  const chatCount = useMemo(() => messages.filter(m => m.role === 'user').length, [messages]);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/health`).then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(() => active && setApiState('online'))
      .catch(() => active && setApiState('offline'));
    return () => { active = false; };
  }, []);
  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, loading]);

  const go = (id) => { setSection(id); setDrawer(false); if (id === 'chat') setTimeout(() => document.getElementById('chat-input')?.focus(), 80); };
  const newChat = () => { setMessages([initialMessage]); setQuestion(''); setError(''); setSection('chat'); setDrawer(false); setTimeout(() => document.getElementById('chat-input')?.focus(), 80); };
  const send = async (value = question) => {
    const clean = value.trim();
    if (!clean || loading) return;

    setSection('chat');
    setQuestion('');
    setError('');
    setMessages(prev => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'assistant', text: '' },
    ]);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: clean }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || `Server error (${response.status})`);
      }

      if (!response.body) {
        throw new Error('Streaming is not supported by this browser.');
      }

      setApiState('online');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          setMessages(prev => {
            const updated = [...prev];
            const lastIndex = updated.length - 1;
            if (updated[lastIndex]?.role === 'assistant') {
              updated[lastIndex] = {
                ...updated[lastIndex],
                text: updated[lastIndex].text + chunk,
              };
            }
            return updated;
          });
        }
      }

      const remaining = decoder.decode();
      if (remaining) {
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          if (updated[lastIndex]?.role === 'assistant') {
            updated[lastIndex] = {
              ...updated[lastIndex],
              text: updated[lastIndex].text + remaining,
            };
          }
          return updated;
        });
      }

    } catch (err) {
      setMessages(prev => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        if (updated[lastIndex]?.role === 'assistant' && !updated[lastIndex].text) {
          updated.pop();
        }
        return updated;
      });
      setError(`${err.message}. Check that the backend is running and VITE_API_URL is configured correctly.`);
      setApiState('offline');
    } finally {
      setLoading(false);
    }
  };
  const copyAnswer = async (text, index) => { try { await navigator.clipboard.writeText(text); setCopied(index); setTimeout(() => setCopied(-1), 1400); } catch { setError('Clipboard access is unavailable in this browser.'); } };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: House },
    { id: 'chat', label: 'Ask Shubham AI', icon: MessageCircle },
    { id: 'about', label: 'About & Skills', icon: UserRound },
    { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'education', label: 'Education', icon: GraduationCap },
  ];
  const goToChat = () => { go('chat'); };

  return <div className="app-shell">
    {drawer && <button className="scrim" aria-label="Close menu" onClick={() => setDrawer(false)} />}
    <aside className={`sidebar ${drawer ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">SS<span /></div><div><b>Shubham AI Desk</b><small>PERSONAL AI WORKSPACE</small></div><button className="close-drawer" onClick={() => setDrawer(false)} aria-label="Close menu"><X size={18}/></button></div>
      <nav className="side-nav">{navItems.map(({id,label,icon:Icon}) => <button key={id} className={`nav-link ${section===id?'active':''}`} onClick={() => go(id)}><Icon size={17}/><span>{label}</span>{section===id && <ChevronRight size={14} className="nav-arrow"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="mini-profile"><div className="mini-avatar">SS</div><div><b>Shubham Shrivastav</b><small><i/> Full Stack Developer</small></div></div><div className="side-social"><a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={LINKS.portfolio} target="_blank" rel="noreferrer" aria-label="Portfolio"><ExternalLink size={17}/></a></div></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu" onClick={() => setDrawer(true)} aria-label="Open menu"><Menu size={19}/></button><span className="crumb"><span>Workspace</span><b>/</b>{navItems.find(n=>n.id===section)?.label || 'Overview'}</span></div><div className="topbar-right"><span className={`connection ${apiState}`}><i/>{apiState==='online'?'AI CONNECTED':apiState==='offline'?'AI OFFLINE':'CHECKING AI'}</span><span className="top-avatar">SS</span></div></header>

      {section === 'overview' && <div className="dashboard content-fade">
        <section className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> FULL STACK DEVELOPER <b>·</b> MERN STACK</div><h1>Hello, I'm <span>Shubham.</span></h1><p className="hero-lead">Welcome to my personal AI desktop. Ask me anything about my background, technical skills, projects, or professional experience.</p><div className="hero-actions"><button className="primary-btn" onClick={goToChat}><MessageCircle size={17}/> Start a new chat <ArrowUpRight size={16}/></button><a className="outline-btn" href="/resume-shubham-shrivastav.pdf" download="Shubham_Shrivastav_Resume.pdf"><ArrowDownToLine size={17}/> Download Resume</a></div><div className="hero-meta"><span><Activity size={14}/> Mumbai, India</span><span><BriefcaseBusiness size={14}/> Open to opportunities</span></div>
          <div className="section-heading"><span className="heading-star">✦</span><h2>Get to know me</h2></div><div className="quick-grid"><button className="quick-card" onClick={()=>go('about')}><span className="quick-icon violet"><Code2/></span><b>About & Skills</b><small>My background and technologies</small></button><button className="quick-card" onClick={()=>go('experience')}><span className="quick-icon blue"><BriefcaseBusiness/></span><b>Work Experience</b><small>My professional journey</small></button><button className="quick-card" onClick={()=>go('projects')}><span className="quick-icon green"><Rocket/></span><b>Featured Projects</b><small>QuickShow and GreenCart</small></button></div>
        </section>
        <ChatPanel messages={messages} setQuestion={setQuestion} question={question} send={send} loading={loading} error={error} chatEnd={chatEnd} copyAnswer={copyAnswer} copied={copied} starters={starters} newChat={newChat} chatCount={chatCount}/>
      </div>}

      {section === 'chat' && <div className="single-chat content-fade"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot"/> PERSONAL AI ASSISTANT</div><h1>Ask <span>Shubham AI.</span></h1><p>Explore Shubham's resume, experience, projects, and technical knowledge.</p><button className="text-action" onClick={newChat}><Plus size={15}/> New conversation</button></div><ChatPanel expanded messages={messages} setQuestion={setQuestion} question={question} send={send} loading={loading} error={error} chatEnd={chatEnd} copyAnswer={copyAnswer} copied={copied} starters={starters} newChat={newChat} chatCount={chatCount}/></div>}

      {section === 'about' && <InfoPage eyebrow="PROFILE & TOOLKIT" title={<>About <span>Shubham.</span></>} intro="A Full Stack Developer focused on building responsive web applications, REST APIs, and database-backed products." ><div className="info-grid"><article className="info-card wide"><div className="info-icon"><UserRound/></div><h3>Professional Summary</h3><p>Full Stack Developer with hands-on experience in the MERN stack. Skilled in responsive interfaces, RESTful APIs, and JWT-based authentication. Also familiar with Java, Python, SQL, and database design. Previously worked as an Analyst at eClerx Services Limited, contributing to live production websites and cross-functional delivery.</p></article><article className="info-card"><div className="info-icon"><Code2/></div><h3>Technical Skills</h3><div className="skill-cloud">{skills.map(s=><span key={s}>{s}</span>)}</div></article><article className="info-card"><div className="info-icon"><Sparkles/></div><h3>What I focus on</h3><ul><li>Responsive, accessible frontend experiences</li><li>REST API development and integration</li><li>Authentication and database-backed features</li><li>End-to-end full-stack project development</li></ul></article></div></InfoPage>}

      {section === 'experience' && <InfoPage eyebrow="CAREER JOURNEY" title={<>Work <span>Experience.</span></>} intro="Practical experience contributing to live web environments and collaborative delivery." ><div className="timeline"><article className="timeline-card"><div className="timeline-mark"><BriefcaseBusiness/></div><div className="timeline-content"><div className="timeline-top"><div><h3>Analyst</h3><b>eClerx Services Limited</b></div><span>Feb 2026 – Aug 2026</span></div><p className="muted">Mumbai, India</p><ul><li>Developed and maintained UI components across 10+ live web pages using HTML5, CSS3, and JavaScript.</li><li>Collaborated with a cross-functional team of 5+ members to troubleshoot and resolve 15+ UI-related issues.</li><li>Handled content integration and maintenance across live client websites, using Git for 20+ code changes and updates.</li><li>Gained exposure to production web environments and Agile-style sprint delivery.</li></ul></div></article></div></InfoPage>}

      {section === 'projects' && <InfoPage eyebrow="SELECTED WORK" title={<>Featured <span>Projects.</span></>} intro="Full-stack applications built around real product workflows and practical features." ><div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.name}><div className={`project-monogram monogram-${i}`}>{p.mark}</div><div className="project-type">{p.kind}</div><h3>{p.name}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div><a href={LINKS.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15}/></a></article>)}</div></InfoPage>}

      {section === 'education' && <InfoPage eyebrow="ACADEMIC BACKGROUND" title={<>Education & <span>Certifications.</span></>} intro="Academic foundation and additional learning." ><div className="info-grid"><article className="info-card"><div className="info-icon"><GraduationCap/></div><h3>Master of Computer Application (MCA)</h3><p>Mumbai Educational Trust (MET), Mumbai</p><div className="education-meta">July 2026 · CGPA 8.36</div></article><article className="info-card"><div className="info-icon"><GraduationCap/></div><h3>Bachelor of Computer Science (B.Sc. CS)</h3><p>SK Somaiya College, Mumbai</p><div className="education-meta">CGPA 7.93</div></article><article className="info-card wide"><div className="info-icon"><Sparkles/></div><h3>Certifications</h3><ul><li>AWS Academy Graduate — Machine Learning Foundations</li><li>AWS Academy Graduate — Generative AI Foundations</li><li>Complete Core Java Programming — Infosys Springboard</li><li>Python Fundamentals — Infosys Springboard</li><li>Prompt Engineering Certification</li></ul></article></div></InfoPage>}

      <footer className="footer"><span>© {new Date().getFullYear()} Shubham Shrivastav. Built with <b>purpose & curiosity.</b></span><div><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a><a href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio</a></div></footer>
    </main>
  </div>;
}

function ChatPanel({expanded=false,messages,setQuestion,question,send,loading,error,chatEnd,copyAnswer,copied,starters,newChat,chatCount}) {
  return <section className={`assistant-panel ${expanded?'assistant-expanded':''}`}><div className="panel-head"><div className="panel-title"><div className="bot-orb"><Sparkles size={19}/></div><div><h2>Ask Shubham AI</h2><p>Your personal profile assistant</p></div></div><div className="ready-pill"><i/>{loading?'THINKING': 'READY TO CHAT'}</div></div>
    <div className="chat-context"><div className="context-icon"><Zap size={16}/></div><div><b>Resume-powered answers</b><small>Answers grounded in Shubham's resume and prepared interview Q&A.</small></div><button onClick={newChat} title="Start a new chat" aria-label="Start a new chat"><Plus size={17}/></button></div>
    <div className="chat-area"><div className="chat-date"><span/> NEW CONVERSATION <span/></div>{messages.map((m,i)=><div className={`message-row ${m.role==='user'?'user-row':''}`} key={`${i}-${m.role}`}><div className={`message-avatar ${m.role==='user'?'user-avatar':''}`}>{m.role==='user'?'SS':<Sparkles size={15}/>}</div><div className={`bubble ${m.role==='user'?'user-bubble':'ai-bubble'}`}>{m.role==='assistant'&&<div className="bubble-label">SHUBHAM AI <i/> </div>}<p>{m.text}</p>{m.role==='assistant'&&i>0&&<button className="copy-answer" onClick={()=>copyAnswer(m.text,i)}>{copied===i?<Check size={12}/>:<Copy size={12}/>} {copied===i?'Copied':'Copy answer'}</button>}</div></div>)}{loading && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.text === '' && <div className="message-row"><div className="message-avatar"><Sparkles size={15}/></div><div className="bubble ai-bubble"><div className="typing"><span/><span/><span/><small>Shubham AI is thinking…</small></div></div></div>}<div ref={chatEnd}/></div>
    {error&&<div className="error-message">{error}</div>}
    <div className="suggestions"><span>TRY ASKING</span>{starters.map(s=><button key={s} disabled={loading} onClick={()=>send(s)}>{s}</button>)}</div>
    <form className="composer" onSubmit={e=>{e.preventDefault();send();}}><span className="composer-spark"><Sparkles size={16}/></span><input id="chat-input" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask anything about Shubham…" maxLength={5000} disabled={loading}/><button className="send-button" type="submit" disabled={!question.trim()||loading} aria-label="Send message"><Send size={16}/></button></form>
    <div className="panel-foot"><span><i/> {chatCount} {chatCount===1?'question':'questions'} in this chat</span><span>Powered by HireMeAI</span></div>
  </section>;
}
function InfoPage({eyebrow,title,intro,children}) { return <div className="info-page content-fade"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot"/> {eyebrow}</div><h1>{title}</h1><p>{intro}</p></div>{children}</div>; }
export default App;
