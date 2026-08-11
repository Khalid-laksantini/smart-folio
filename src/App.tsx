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
  Calendar,
  Clock,
  BookOpen,
  Briefcase,
  User,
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
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { type: 'bot', text: 'Sorry, I am having trouble connecting right now. Please try again in a moment.' }]);
    } finally {
      setIsTyping(false);
    }
  }, [chatInput]);

  return (
    <div className={`bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col overflow-hidden ${className}`}>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[260px] max-h-[360px]">
        {!hasStarted && chatMessages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-slate-500">
              Hi! I am Khalid. Ask me about data engineering, AI projects, or how I can help your team.
            </p>
            <div className="flex flex-wrap gap-2">
              {CHAT_SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setChatInput(s); }}
                  className="text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-primary/10 text-slate-600 hover:text-primary transition-colors border border-slate-200"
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
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">KL</span>
              </div>
            )}
            <div className={`px-4 py-3 max-w-[80%] text-sm ${
              msg.type === 'bot'
                ? 'bg-slate-100 text-slate-800 chat-bubble rounded-tl-sm'
                : 'bg-primary text-white rounded-2xl rounded-tr-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">KL</span>
            </div>
            <div className="bg-slate-100 px-4 py-3 rounded-2xl flex gap-1">
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" />
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.1s' }} />
              <span className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex gap-2">
          <Input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-white border-slate-200 text-slate-800 placeholder:text-slate-400"
          />
          <Button onClick={handleSend} className="bg-primary hover:bg-primary/90 text-white px-4">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-bold text-xl font-['Space_Grotesk'] tracking-tight text-slate-900">
          KL
        </button>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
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
              className="hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-100 hover:bg-primary/10 text-slate-600 hover:text-primary transition-colors"
              aria-label={link.label}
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
    <section className="relative min-h-screen mesh-bg pt-24 pb-16 px-6 flex items-center overflow-hidden">
      <div className="gradient-mesh" />
      <div className="absolute inset-0 dots-bg pointer-events-none opacity-60" />
      <div className="absolute inset-0 noise-bg pointer-events-none" />
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Data Engineer & AI Consultant
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Hey, I am <span className="text-gradient">Khalid</span>. I turn data into useful systems.
          </h1>
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            I build data pipelines, AI assistants, and cloud infrastructure that help teams move faster and sleep better. Based in Morocco, working with teams worldwide.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary hover:bg-primary/90 text-white px-6 py-5 text-base">
              <MessageCircle className="w-4 h-4 mr-2" />
              Get in touch
            </Button>
            <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100 px-6 py-5 text-base">
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </Button>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500 pt-2">
            <span className="flex items-center gap-1.5"><Cloud className="w-4 h-4 text-primary" /> AWS / Azure / GCP</span>
            <span className="flex items-center gap-1.5"><Bot className="w-4 h-4 text-accent" /> AI / LLMs</span>
            <span className="flex items-center gap-1.5"><Database className="w-4 h-4 text-emerald-500" /> Data Pipelines</span>
          </div>
        </div>
        <div className="relative">
          <ChatPanel className="h-[520px] shadow-2xl shadow-primary/10" />
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-2xl -z-10" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-emerald-400/20 to-primary/20 rounded-full blur-2xl -z-10" />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-emerald-400/10 to-primary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 bg-gradient-to-br from-slate-100 to-slate-200">
              <img
                src="/avatar_thumbnail.jpg"
                alt="Khalid Laksantini"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -z-10 -top-6 -left-6 w-full h-full rounded-3xl border-2 border-dashed border-primary/30" />
          </div>
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-primary font-medium text-sm">
              <User className="w-4 h-4" /> ABOUT ME
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              I care about systems that <span className="text-gradient">actually ship</span>.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              I am a Data Engineer and Consultant at Octo Technology in Casablanca. Over the past few years I have helped teams build multi-agent AI assistants, monitor data pipelines, detect anomalies, and migrate legacy infrastructure to the cloud.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I write about what I learn — from data pipeline patterns to cloud migration checklists — so the next person can move faster than I did.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: 'Years Experience', value: '2.5+' },
                { label: 'Projects Shipped', value: '10+' },
                { label: 'Cloud Platforms', value: '3' },
                { label: 'AI Assistants Built', value: '4' },
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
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
    <section id="experience" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl translate-x-1/2" />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-medium text-sm mb-3">
            <Briefcase className="w-4 h-4" /> EXPERIENCE
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Where I have worked</h2>
        </div>
        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company} · {exp.location}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  <Calendar className="w-3.5 h-3.5" /> {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {exp.bullets.map((bullet, bidx) => (
                  <li key={bidx} className="flex items-start gap-3 text-slate-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-64 h-64 bg-gradient-to-br from-amber-400/10 to-primary/10 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-gradient-to-br from-accent/10 to-emerald-400/10 rounded-full blur-3xl translate-x-1/2" />
      <div className="absolute inset-0 dots-bg pointer-events-none opacity-30" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-medium text-sm mb-3">
            <Code2 className="w-4 h-4" /> PROJECTS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Things I have built</h2>
          <p className="text-slate-600 mt-3 max-w-xl mx-auto">A few projects that show the range of work I do — from AI assistants to cloud infrastructure.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <project.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-30" />
      <div className="absolute -top-10 left-1/4 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 right-1/4 w-56 h-56 bg-gradient-to-br from-emerald-400/10 to-amber-400/10 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-medium text-sm mb-3">
            <Layers className="w-4 h-4" /> SKILLS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Tools & technologies</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all">
              <skill.icon className="w-7 h-7 text-primary" />
              <span className="text-sm font-medium text-slate-700 text-center">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section id="blog" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-amber-400/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      <div className="max-w-6xl mx-auto relative">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-medium text-sm mb-3">
              <BookOpen className="w-4 h-4" /> BLOG
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Writing & notes</h2>
            <p className="text-slate-600 mt-2 max-w-xl">Practical notes on data engineering, AI, and cloud work.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all">
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed flex-1">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-200 bg-white">
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Read more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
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
    <section id="contact" className="py-24 px-6 mesh-bg relative overflow-hidden">
      <div className="gradient-mesh" />
      <div className="absolute inset-0 dots-bg pointer-events-none opacity-40" />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-primary font-medium text-sm mb-3">
            <Mail className="w-4 h-4" /> CONTACT
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Let us build something together</h2>
          <p className="text-slate-600 mt-3">Have a data or AI project in mind? Send me a note.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">NAME</label>
                <Input placeholder="Your name" className="bg-slate-50 border-slate-200" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">EMAIL</label>
                <Input type="email" placeholder="you@example.com" className="bg-slate-50 border-slate-200" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">MESSAGE</label>
                <Textarea placeholder="Tell me about your project..." rows={4} className="bg-slate-50 border-slate-200 resize-none" />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">
                <Send className="w-4 h-4 mr-2" /> Send message
              </Button>
            </form>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Or reach me directly</h3>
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
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-primary/5 text-slate-700 hover:text-primary transition-colors"
                  >
                    <link.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{link.label}</span>
                    <ExternalLink className="w-4 h-4 ml-auto text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Prefer a quick chat?</h3>
              <p className="text-sm text-white/90 mb-4">Try the AI assistant in the hero section. It can answer questions about my experience and projects instantly.</p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-sm font-medium bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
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
    <footer className="bg-slate-900 text-slate-400 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="text-white font-bold text-2xl font-['Space_Grotesk'] mb-2">KL</div>
          <p className="text-sm">Data Engineer · AI Consultant · Writer</p>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 text-sm hover:text-white transition-colors"
        >
          <ChevronUp className="w-4 h-4" /> Back to top
        </button>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Khalid Laksantini. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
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
