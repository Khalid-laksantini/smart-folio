import { useEffect, useRef, useState, useCallback } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import {
  Send,
  Download,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronUp,
  MessageCircle,
  Sparkles,
  Code2,
  Layers,
  Lightbulb,
  Eye,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Volume2,
  VolumeX,
  Calendar,
  Clock,
  BookOpen,
  Briefcase,
  Terminal,
  Cloud,
  Database,
  Bot,
  GitBranch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { blogPosts } from '@/content/blog';
import { BlogPost } from '@/pages/BlogPost';
import { sounds, setSoundEnabled } from '@/lib/sound';

const CHAT_WEBHOOK = import.meta.env.VITE_CHAT_WEBHOOK_URL
  ?? (import.meta.env.PROD
    ? 'https://khalidlaksantini.app.n8n.cloud/webhook/smart-folio'
    : '/api/chat');

type ChatApiResponse = {
  ok: boolean;
  answer: string;
};

type ChatMessage = { type: 'user' | 'bot'; text: string };

const CHAT_SUGGESTIONS = [
  'What AI projects have you worked on?',
  'How do you build data pipelines?',
  'Tell me about your cloud migration experience.',
  'What technologies do you specialize in?',
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khalid-laksantini-bb278a237/', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/Khalid-laksantini', icon: GitBranch },
  { label: 'Email', href: 'mailto:khalid.laksantini@gmail.com', icon: Mail },
];

const EXPERIENCES = [
  {
    title: 'Junior Data Consultant',
    company: 'Octo Technology',
    location: 'Casablanca',
    period: 'Jul 2023 – Present',
    bullets: [
      'Built multi-agent AI assistant for data observability using LlamaIndex and agentic frameworks.',
      'Created anomaly detection application using Prophet for data monitoring.',
      'Developed mobile app with Llama 2 LLM integration for photo generation.',
      'Built document analysis web app using Streamlit with graph-based insights.',
      'Administered Cloudera clusters and deployed CDH (Cloudera Hadoop).',
      'Migrated on-premise infrastructure to AWS, Azure, and GCP.',
    ],
  },
  {
    title: 'Pre-Employment Intern',
    company: 'Octo Technology',
    location: 'Casablanca',
    period: 'Feb 2023 – Jul 2023',
    bullets: [
      'Deployed modern data stack with end-to-end data management chain.',
      'Worked with cloud tools including Azure, AWS, and GCP.',
      'Implemented open-source tools for data pipeline orchestration.',
      'Gained hands-on experience with Spark, Airflow, and Databricks.',
    ],
  },
];

const PROJECTS = [
  {
    title: 'AI Data Observability Assistant',
    description: 'Multi-agent assistant that monitors data pipelines, detects anomalies, and explains issues in natural language.',
    tags: ['LlamaIndex', 'Python', 'Prophet', 'Observability'],
    icon: Bot,
  },
  {
    title: 'Document Analysis Platform',
    description: 'Streamlit app that extracts insights from documents using graph-based knowledge representation.',
    tags: ['Streamlit', 'Python', 'Graph RAG', 'NLP'],
    icon: BookOpen,
  },
  {
    title: 'Cloud Migration Pipeline',
    description: 'End-to-end migration of on-premise infrastructure to cloud-native data stacks.',
    tags: ['AWS', 'Azure', 'GCP', 'Spark', 'Airflow'],
    icon: Cloud,
  },
  {
    title: 'Mobile LLM Photo App',
    description: 'Mobile application with integrated Llama 2 for AI-powered photo generation.',
    tags: ['Dart', 'Flutter', 'Llama 2', 'Mobile'],
    icon: Sparkles,
  },
];

const SKILLS = [
  { name: 'Python', icon: Code2 },
  { name: 'Spark & Databricks', icon: Database },
  { name: 'Airflow', icon: Layers },
  { name: 'AI / LLMs', icon: Bot },
  { name: 'AWS / Azure / GCP', icon: Cloud },
  { name: 'SQL & Data Modeling', icon: Terminal },
  { name: 'Data Pipelines', icon: GitBranch },
  { name: 'Streamlit & React', icon: Eye },
  { name: 'Cloudera / CDH', icon: Database },
  { name: 'Prophet / ML', icon: Lightbulb },
];

const CHAPTERS = [
  { id: 'hero', num: '00', label: 'Intro' },
  { id: 'about', num: '01', label: 'Who' },
  { id: 'experience', num: '02', label: 'Journey' },
  { id: 'projects', num: '03', label: 'Build' },
  { id: 'skills', num: '04', label: 'Stack' },
  { id: 'blog', num: '05', label: 'Write' },
  { id: 'contact', num: '06', label: 'Connect' },
];

function useActiveChapter(ready: boolean) {
  const [active, setActive] = useState('hero');
  const prevRef = useRef('hero');

  useEffect(() => {
    if (!ready) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (prevRef.current !== entry.target.id) {
              prevRef.current = entry.target.id;
              sounds.whoosh();
            }
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ready]);

  return active;
}

function Preloader({ onReveal }: { onReveal: () => void }) {
  const [count, setCount] = useState(0);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          onReveal();
          setFading(true);
          setTimeout(() => setGone(true), 900);
        }, 500);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onReveal]);

  if (gone) return null;
  const done = count >= 100;

  return (
    <div className={`fixed inset-0 z-[100] bg-[#050505] transition-opacity duration-[900ms] ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm font-['Space_Grotesk']">
          KL
        </div>
      </div>
      <div className="absolute bottom-8 left-8 font-serif text-6xl md:text-7xl text-white tabular-nums leading-none">
        {count}<span className="text-primary">%</span>
        {done && <span className="text-2xl md:text-3xl text-white/50 ml-4 font-normal">Loaded</span>}
      </div>
      <p className="absolute bottom-10 right-8 font-serif italic text-white/50 text-lg">
        {done ? 'Ready to Explore' : 'Loading content'}
      </p>
      <div className="absolute bottom-0 left-0 h-px bg-primary" style={{ width: `${count}%` }} />
    </div>
  );
}

function ChapterIndicator({ ready }: { ready: boolean }) {
  const active = useActiveChapter(ready);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-5">
      {CHAPTERS.map((c) => (
        <button
          key={c.id}
          onClick={() => {
            sounds.click();
            document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group flex items-center gap-3"
        >
          <span className={`text-[10px] font-mono tracking-wider transition-colors ${active === c.id ? 'text-primary' : 'text-white/30 group-hover:text-white/60'}`}>
            {c.num}
          </span>
          <span className={`h-px transition-all duration-300 ${active === c.id ? 'w-10 bg-primary' : 'w-5 bg-white/20 group-hover:bg-white/40'}`} />
          <span className={`text-xs font-medium transition-all duration-300 ${active === c.id ? 'opacity-100 translate-x-0 text-white/80' : 'opacity-0 -translate-x-1 text-white/40 group-hover:opacity-100 group-hover:translate-x-0'}`}>
            {c.label}
          </span>
        </button>
      ))}
    </div>
  );
}

function ChapterNav({ ready }: { ready: boolean }) {
  const active = useActiveChapter(ready);
  const idx = CHAPTERS.findIndex((c) => c.id === active);

  const go = (dir: number) => {
    const target = CHAPTERS[Math.min(Math.max(idx + dir, 0), CHAPTERS.length - 1)];
    sounds.click();
    document.getElementById(target.id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden lg:flex gap-2">
      <button
        onClick={() => go(-1)}
        disabled={idx <= 0}
        className="w-16 h-12 border border-white/25 text-white/60 text-[10px] font-mono tracking-widest uppercase hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center justify-center gap-1.5"
      >
        <ArrowUp className="w-3.5 h-3.5" /> Prev
      </button>
      <button
        onClick={() => go(1)}
        disabled={idx >= CHAPTERS.length - 1}
        className="w-16 h-12 border border-white/25 text-white/60 text-[10px] font-mono tracking-widest uppercase hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center justify-center gap-1.5"
      >
        Next <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function GhostWord({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`absolute font-bold font-['Space_Grotesk'] leading-none text-white/[0.04] pointer-events-none select-none whitespace-nowrap ${className}`}
      style={{ fontSize: 'clamp(110px, 17vw, 260px)' }}
    >
      {children}
    </div>
  );
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-xs font-mono tracking-[0.35em] uppercase text-primary ${center ? 'justify-center' : ''}`}>
      <span className="w-8 h-px bg-primary" />
      {children}
      {center && <span className="w-8 h-px bg-primary" />}
    </div>
  );
}

function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    type Particle = { x: number; y: number; vx: number; vy: number };
    let particles: Particle[] = [];

    const CONNECT_DIST = 130;
    const MOUSE_RADIUS = 160;

    const initParticles = () => {
      const count = Math.min(100, Math.floor((width * height) / 11000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      mouse.x = inside ? x : -9999;
      mouse.y = inside ? y : -9999;
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_RADIUS && dist > 0.01) {
          const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.5;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx *= 0.96;
        p.vy *= 0.96;

        if (Math.abs(p.vx) < 0.12) p.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(p.vy) < 0.12) p.vy += (Math.random() - 0.5) * 0.04;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.18;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const near = dist < MOUSE_RADIUS;
        ctx.fillStyle = near ? 'rgba(201, 170, 110, 0.95)' : 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(tick);
    };

    resize();
    tick();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}

function ChatPanel({ className = '' }: { className?: string }) {
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  const handleSend = useCallback(async () => {
    if (!chatInput.trim()) return;
    const userMessage = chatInput.trim();
    sounds.send();
    setChatMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setChatInput('');
    setIsTyping(true);
    setHasStarted(true);

    try {
      const response = await fetch(CHAT_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMessage }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const result: ChatApiResponse = Array.isArray(data) ? data[0] : data;
      setChatMessages(prev => [...prev, { type: 'bot', text: result.answer || 'I had trouble generating a response. Try again!' }]);
      sounds.receive();
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { type: 'bot', text: 'Sorry, I am having trouble connecting right now. Please try again in a moment.' }]);
      sounds.receive();
    } finally {
      setIsTyping(false);
    }
  }, [chatInput]);

  return (
    <div className={`glass-panel rounded-2xl shadow-2xl flex flex-col overflow-hidden ${className}`}>
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/10 bg-white/[0.04]">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-[#8a6d3b] flex items-center justify-center">
            <span className="text-black text-xs font-bold">KL</span>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0a0a0a] pulse-dot" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white leading-tight font-['Space_Grotesk']">Khalid's Assistant</p>
          <p className="text-xs text-emerald-400 font-medium">Online · answers instantly</p>
        </div>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[260px] max-h-[360px]">
        {!hasStarted && chatMessages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-white/60">
              Hi! I am Khalid. Ask me about data engineering, AI projects, or how I can help your team.
            </p>
            <div className="flex flex-wrap gap-2">
              {CHAT_SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { sounds.click(); setChatInput(s); }}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-primary/15 text-white/60 hover:text-primary transition-colors border border-white/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`flex items-start gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
            {msg.type === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-[#8a6d3b] flex items-center justify-center flex-shrink-0">
                <span className="text-black text-xs font-bold">KL</span>
              </div>
            )}
            <div className={`px-4 py-3 max-w-[80%] text-sm ${
              msg.type === 'bot'
                ? 'bg-white/10 text-white/90 chat-bubble rounded-tl-sm'
                : 'bg-primary text-primary-foreground rounded-2xl rounded-tr-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-[#8a6d3b] flex items-center justify-center flex-shrink-0">
              <span className="text-black text-xs font-bold">KL</span>
            </div>
            <div className="bg-white/10 px-4 py-3 rounded-2xl flex gap-1">
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" />
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.1s' }} />
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 border-t border-white/10 bg-white/[0.03]">
        <div className="flex gap-2">
          <Input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-white/5 border-white/15 text-white placeholder:text-white/30"
          />
          <Button onClick={handleSend} className="bg-primary hover:bg-primary/90 text-primary-foreground px-4">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function SoundToggle() {
  const [on, setOn] = useState(() => localStorage.getItem('sf-sound') === 'on');

  useEffect(() => {
    setSoundEnabled(on);
  }, [on]);

  const toggle = () => {
    const next = !on;
    if (!next) sounds.toggleOff();
    setOn(next);
    localStorage.setItem('sf-sound', next ? 'on' : 'off');
    setSoundEnabled(next);
    if (next) sounds.toggleOn();
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-2 py-1.5 text-white/50 hover:text-primary transition-colors font-mono text-[11px] uppercase tracking-wider"
      aria-label={on ? 'Mute sound' : 'Enable sound'}
    >
      {on ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      <span className="hidden sm:inline">{on ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    sounds.nav();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1080px,calc(100%-2rem))]">
      <div className={`flex justify-between items-center gap-4 px-5 py-3 transition-all duration-300 ${scrolled ? 'bg-black/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/40' : 'bg-black/30 backdrop-blur-md border border-white/5'}`}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm font-['Space_Grotesk'] group-hover:scale-105 transition-transform">
            KL
          </span>
          <span className="hidden sm:block font-semibold text-sm text-white tracking-tight font-['Space_Grotesk']">Khalid Laksantini</span>
        </button>
        <div className="hidden md:flex gap-7 text-sm font-medium text-white/60">
          {[
            { label: 'About', id: 'about' },
            { label: 'Experience', id: 'experience' },
            { label: 'Projects', id: 'projects' },
            { label: 'Blog', id: 'blog' },
            { label: 'Contact', id: 'contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              onMouseEnter={() => sounds.hover()}
              className="nav-link hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <SoundToggle />
          <div className="w-px h-4 bg-white/15" />
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-white/50 hover:text-primary transition-colors"
              aria-label={link.label}
              onClick={() => sounds.click()}
            >
              <link.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-zoom">
        <img
          src="/hero_portrait_01.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />
      </div>
      <ParticleField className="opacity-70" />
      <div className="absolute inset-0 noise-bg pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10 px-6 pt-28 pb-24">
        <div className="space-y-7">
          <Reveal>
            <Eyebrow>Data Engineer & AI Consultant</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-5xl md:text-7xl text-white leading-[1.08] tracking-tight font-medium">
              I turn <em className="text-gradient not-italic font-semibold">data</em> into<br />
              <em className="font-serif italic text-white/90">useful systems</em>.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg text-white/60 max-w-xl leading-relaxed">
              Hey, I am Khalid. I build data pipelines, AI assistants, and cloud infrastructure that help teams move faster and sleep better.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-4">
              <Button onClick={() => { sounds.click(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-primary hover:bg-primary/90 text-primary-foreground px-7 py-5 text-base rounded-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Get in touch
              </Button>
              <Button variant="outline" onClick={() => sounds.click()} className="border-white/25 text-white hover:bg-white/10 hover:border-primary/50 px-7 py-5 text-base rounded-full bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
              <span className="inline-flex items-center gap-2.5 text-sm text-white/50">
                <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
                Available for new projects
              </span>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/40 pt-1 font-mono">
              <span className="flex items-center gap-1.5"><Cloud className="w-4 h-4 text-primary" /> AWS / Azure / GCP</span>
              <span className="flex items-center gap-1.5"><Bot className="w-4 h-4 text-primary" /> AI / LLMs</span>
              <span className="flex items-center gap-1.5"><Database className="w-4 h-4 text-primary" /> Data Pipelines</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="relative">
          <ChatPanel className="h-[560px]" />
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <GhostWord className="-top-8 -right-8">WHO</GhostWord>
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="relative">
            <div className="aspect-square max-w-sm mx-auto overflow-hidden shadow-2xl shadow-black/50">
              <img
                src="/avatar_thumbnail.jpg"
                alt="Khalid Laksantini"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -z-10 -top-6 -left-6 w-full h-full border border-primary/30" />
          </Reveal>
          <div className="space-y-6">
            <Eyebrow>01 — Who</Eyebrow>
            <h2 className="text-4xl md:text-6xl text-white tracking-tight leading-[1.08] font-medium">
              I care about systems that <em className="font-serif italic text-gradient">actually ship</em>.
            </h2>
            <p className="text-white/60 leading-relaxed">
              I am a Data Engineer and Consultant at Octo Technology in Casablanca. Over the past few years I have helped teams build multi-agent AI assistants, monitor data pipelines, detect anomalies, and migrate legacy infrastructure to the cloud.
            </p>
            <p className="text-white/60 leading-relaxed">
              I write about what I learn — from data pipeline patterns to cloud migration checklists — so the next person can move faster than I did.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: 'Years Experience', value: '2.5+' },
                { label: 'Projects Shipped', value: '10+' },
                { label: 'Cloud Platforms', value: '3' },
                { label: 'AI Assistants Built', value: '4' },
              ].map((stat) => (
                <div key={stat.label} className="card-lift p-5 bg-white/[0.03] border border-white/10 hover:border-primary/40">
                  <div className="text-3xl font-bold text-gradient font-['Space_Grotesk']">{stat.value}</div>
                  <div className="text-xs text-white/50 font-medium mt-1 font-mono tracking-wider uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-28 px-6 bg-[#070707] relative overflow-hidden">
      <GhostWord className="-top-8 -left-8">JOURNEY</GhostWord>
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16 space-y-4">
          <Eyebrow center>02 — Journey</Eyebrow>
          <h2 className="text-4xl md:text-6xl text-white tracking-tight font-medium">Where I have <em className="font-serif italic text-gradient">worked</em>.</h2>
        </div>
        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={idx} delay={idx * 120}>
                <div className="flex gap-6">
                  <div className="relative flex-shrink-0 mt-1.5">
                    <div className="w-10 h-10 bg-[#0a0a0a] border border-primary/40 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div className="card-lift flex-1 bg-white/[0.03] p-6 md:p-8 border border-white/10 hover:border-primary/40">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white font-['Space_Grotesk']">{exp.title}</h3>
                        <p className="text-primary font-medium">{exp.company} · {exp.location}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm text-white/50 bg-white/5 px-3 py-1 border border-white/10 w-fit font-mono">
                        <Calendar className="w-3.5 h-3.5" /> {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, bidx) => (
                        <li key={bidx} className="flex items-start gap-3 text-white/60 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <GhostWord className="-top-8 -right-8">BUILD</GhostWord>
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl translate-x-1/2" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16 space-y-4">
          <Eyebrow center>03 — Build</Eyebrow>
          <h2 className="text-4xl md:text-6xl text-white tracking-tight font-medium">Things I have <em className="font-serif italic text-gradient">built</em>.</h2>
          <p className="text-white/50 max-w-xl mx-auto">A few projects that show the range of work I do — from AI assistants to cloud infrastructure.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group card-lift h-full p-6 bg-white/[0.03] border border-white/10 hover:border-primary/40 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 border border-primary/30 bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 font-['Space_Grotesk'] group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-white/50 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 bg-white/5 border border-white/10 text-white/50 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-28 px-6 bg-[#070707] relative overflow-hidden">
      <GhostWord className="-top-8 -left-8">STACK</GhostWord>
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" />
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-16 space-y-4">
          <Eyebrow center>04 — Stack</Eyebrow>
          <h2 className="text-4xl md:text-6xl text-white tracking-tight font-medium">Tools & <em className="font-serif italic text-gradient">technologies</em>.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {SKILLS.map((skill, idx) => (
            <Reveal key={skill.name} delay={idx * 50}>
              <div className="card-lift flex flex-col items-center gap-3 p-5 bg-white/[0.03] border border-white/10 hover:border-primary/40">
                <skill.icon className="w-7 h-7 text-primary" />
                <span className="text-sm font-medium text-white/70 text-center">{skill.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section id="blog" className="py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <GhostWord className="-top-8 -right-8">WRITE</GhostWord>
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="max-w-6xl mx-auto relative">
        <div className="mb-12 space-y-4">
          <Eyebrow>05 — Write</Eyebrow>
          <h2 className="text-4xl md:text-6xl text-white tracking-tight font-medium">Writing & <em className="font-serif italic text-gradient">notes</em>.</h2>
          <p className="text-white/50 max-w-xl">Practical notes on data engineering, AI, and cloud work.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 100}>
              <article className="group card-lift flex flex-col h-full bg-white/[0.03] border border-white/10 overflow-hidden hover:border-primary/40">
                <div className="h-px bg-gradient-to-r from-primary via-primary/50 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 bg-primary/10 text-primary font-mono border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-['Space_Grotesk'] group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/50 mb-4 leading-relaxed flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-white/40 font-mono">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-white/10">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-sm font-medium text-primary flex items-center gap-1.5 group-hover:gap-2.5 transition-all font-mono tracking-wider uppercase text-xs"
                  >
                    Read more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you within 2 business days.');
  };

  return (
    <section id="contact" className="py-28 px-6 mesh-bg relative overflow-hidden">
      <GhostWord className="-top-8 -left-8">CONNECT</GhostWord>
      <div className="gradient-mesh" />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12 space-y-4">
          <Eyebrow center>06 — Connect</Eyebrow>
          <h2 className="text-4xl md:text-6xl text-white tracking-tight font-medium">Let us build something <em className="font-serif italic text-gradient">together</em>.</h2>
          <p className="text-white/50">Have a data or AI project in mind? Send me a note.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/[0.03] p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4 font-['Space_Grotesk']">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-mono tracking-widest uppercase text-white/40 mb-1.5 block">Name</label>
                <Input placeholder="Your name" className="bg-white/5 border-white/15 text-white placeholder:text-white/30" />
              </div>
              <div>
                <label className="text-xs font-mono tracking-widest uppercase text-white/40 mb-1.5 block">Email</label>
                <Input type="email" placeholder="you@example.com" className="bg-white/5 border-white/15 text-white placeholder:text-white/30" />
              </div>
              <div>
                <label className="text-xs font-mono tracking-widest uppercase text-white/40 mb-1.5 block">Message</label>
                <Textarea placeholder="Tell me about your project..." rows={4} className="bg-white/5 border-white/15 text-white placeholder:text-white/30 resize-none" />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <Send className="w-4 h-4 mr-2" /> Send message
              </Button>
            </form>
          </div>
          <div className="space-y-6">
            <div className="bg-white/[0.03] p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 font-['Space_Grotesk']">Or reach me directly</h3>
              <div className="space-y-3">
                {[
                  { label: 'khalid.laksantini@gmail.com', href: 'mailto:khalid.laksantini@gmail.com', icon: Mail },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khalid-laksantini-bb278a237/', icon: Linkedin },
                  { label: 'GitHub', href: 'https://github.com/Khalid-laksantini', icon: GitBranch },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 hover:border-primary/40 text-white/70 hover:text-primary transition-colors"
                  >
                    <link.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{link.label}</span>
                    <ExternalLink className="w-4 h-4 ml-auto text-white/30" />
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-[#8a6d3b] p-6 text-primary-foreground">
              <h3 className="text-lg font-semibold mb-2 font-['Space_Grotesk']">Prefer a quick chat?</h3>
              <p className="text-sm text-black/70 mb-4">Try the AI assistant in the hero section. It can answer questions about my experience and projects instantly.</p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-sm font-medium bg-black/20 hover:bg-black/30 px-4 py-2 transition-colors font-mono tracking-wider uppercase text-xs"
              >
                Open assistant
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-black text-white/50 py-14 px-6 overflow-hidden border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-gradient-to-b from-primary/15 to-transparent blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-white/10">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2.5 justify-center md:justify-start mb-2">
              <span className="w-9 h-9 bg-primary flex items-center justify-center text-primary-foreground font-bold font-['Space_Grotesk']">KL</span>
              <span className="text-white font-semibold text-xl font-['Space_Grotesk']">Khalid Laksantini</span>
            </div>
            <p className="text-sm font-serif italic text-white/40">Data Engineer · AI Consultant · Writer</p>
          </div>
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/15 hover:border-primary/50 hover:text-primary transition-all"
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase px-4 py-2 border border-white/15 hover:border-primary/50 hover:text-primary transition-all"
          >
            <ChevronUp className="w-4 h-4" /> Back to top
          </button>
        </div>
        <p className="text-xs text-white/30 text-center pt-8 font-mono">© {new Date().getFullYear()} Khalid Laksantini. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Home() {
  const [loaded, setLoaded] = useState(false);
  const handleReveal = useCallback(() => {
    setLoaded(true);
    sounds.chime();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Preloader onReveal={handleReveal} />
      <Navigation />
      <ChapterIndicator ready={loaded} />
      <ChapterNav ready={loaded} />
      <main>
        {loaded ? <HeroSection /> : <div className="min-h-screen bg-[#050505]" />}
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
    </Routes>
  );
}

export default App;
