import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Send, 
  Download, 
  Linkedin, 
  Dribbble, 
  Mail, 
  ExternalLink,
  ChevronUp,
  MessageCircle,
  Sparkles,
  Code2,
  Palette,
  Layers,
  Lightbulb,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

// Voice Welcome Component
function VoiceWelcome({ onComplete }: { onComplete: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('khalid-visited');
    if (hasVisited) {
      onComplete();
      return;
    }

    // Detect mobile devices and skip voice (autoplay blocked on mobile)
    const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);
    if (isMobile) {
      console.log('Mobile device detected - skipping voice');
      sessionStorage.setItem('khalid-visited', 'true');
      onComplete();
      return;
    }

    // Safety timeout: Always complete after 10 seconds, even if voice fails
    const safetyTimeout = setTimeout(() => {
      console.log('Voice timeout - continuing to load app');
      sessionStorage.setItem('khalid-visited', 'true');
      onComplete();
    }, 10000);

    const playWelcome = async () => {
      if ('speechSynthesis' in window && !hasPlayed) {
        setIsPlaying(true);
        setHasPlayed(true);
        
        const utterance = new SpeechSynthesisUtterance(
          "Welcome to this website. I'm Khalid Laksantini, a Data Engineer. More than happy to answer your questions about my technical skills, data engineering experience, and projects. Feel free to ask me anything!"
        );
        
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        // Try to find a good voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Google US English')) || 
                              voices.find(v => v.name.includes('Samantha')) ||
                              voices.find(v => v.lang === 'en-US');
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }
        
        utterance.onend = () => {
          clearTimeout(safetyTimeout);
          setIsPlaying(false);
          sessionStorage.setItem('khalid-visited', 'true');
          onComplete();
        };
        
        utterance.onerror = () => {
          clearTimeout(safetyTimeout);
          setIsPlaying(false);
          sessionStorage.setItem('khalid-visited', 'true');
          onComplete();
        };
        
        // Small delay to ensure audio context is ready
        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 500);
      } else {
        clearTimeout(safetyTimeout);
        onComplete();
      }
    };

    // Wait for voices to load
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = playWelcome;
    } else {
      playWelcome();
    }

    return () => {
      clearTimeout(safetyTimeout);
      window.speechSynthesis.cancel();
    };
  }, [hasPlayed, onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050B14]/90 backdrop-blur-sm transition-opacity duration-1000 ${!isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-24 h-24 rounded-full border-2 border-[#00F0FF] glow-cyan-strong flex items-center justify-center mx-auto animate-pulse-glow">
            <img 
              src="/avatar_thumbnail.jpg" 
              alt="Khalid" 
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#00F0FF] rounded-full flex items-center justify-center animate-pulse">
            <div className="w-3 h-3 bg-[#050B14] rounded-full" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 font-mono">KHALID LAKSANTINI</h2>
        <p className="text-[#00F0FF] text-sm font-mono tracking-wider">SPEAKING...</p>
        <div className="flex justify-center gap-1 mt-4">
          <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-typing" style={{ animationDelay: '0s' }} />
          <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
          <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-typing" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}

// AI Chat Data
const chatResponses: Record<string, string> = {
  'skills': 'My technical skills include: Python, Spark, Airflow, Databricks, SQL, AWS, Azure, GCP, Dbt, AI/ML (OpenAI, LlamaIndex), React, and data pipeline development. I specialize in building scalable data solutions and modern data stacks.',
  'experience': 'I have over 2.5 years of experience as a Data Engineer and Consultant. Currently, I work at Octo Technology in Casablanca, building multi-agent AI assistants, data observability platforms, anomaly detection systems, and migrating infrastructure to the cloud.',
  'portfolio': 'My portfolio includes multi-agent AI assistants using LlamaIndex, data observability monitoring tools, anomaly detection applications using Prophet, mobile apps with LLM integration, document analysis platforms with Streamlit, and Cloudera cluster deployments.',
  'data engineering': 'I build end-to-end data pipelines using modern tools like Spark, Airflow, Dbt, and Databricks. I have experience with both cloud platforms (AWS, Azure, GCP) and on-premise infrastructure. I focus on data quality, automation, and scalability.',
  'ai': 'I work with AI and LLM technologies including OpenAI, Llama 2, and agentic frameworks like LlamaIndex. I have built multi-agent assistants, classification systems for unstructured data, and mobile applications with integrated LLMs.',
  'contact': 'You can reach me via email at khalid.laksantini@gmail.com or call me at (+212) 660-615-295. Connect with me on LinkedIn. I typically respond within 2 business days.',
  'location': 'I am based in Morocco, and I work with teams around the world. I am comfortable with remote collaboration across different time zones.',
  'education': 'I hold a Data Engineer degree from International University of Rabat and a University Diploma of Technology from Superior School of Technology in Safi. I have certifications in PySpark Data Analysis and Google Data Studio.',
  'cloud': 'I have extensive experience with cloud platforms including AWS S3, Azure, and GCP. I have migrated on-premise infrastructure to the cloud and deployed modern data stacks using cloud-native tools.',
  'default': 'That is an interesting question! I would be happy to discuss this further. Feel free to ask about my skills, data engineering experience, AI projects, cloud expertise, or how to get in touch with me.'
};

function getChatResponse(message: string): string {
  const lowerMsg = message.toLowerCase();
  for (const [key, response] of Object.entries(chatResponses)) {
    if (lowerMsg.includes(key)) {
      return response;
    }
  }
  return chatResponses.default;
}

// Navigation Component
function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center">
      <div className="text-[#00F0FF] font-bold text-xl font-mono tracking-wider glow-cyan px-3 py-1 rounded">
        KL
      </div>
      <div className="flex gap-6">
        {[
          { label: 'Work', id: 'experience' },
          { label: 'About', id: 'ask-me' },
          { label: 'Contact', id: 'contact' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="text-xs font-mono tracking-widest text-[#A7B3C9] hover:text-[#00F0FF] transition-colors uppercase"
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

// Section 1: Hero
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Load animation
      const loadTl = gsap.timeline();
      
      loadTl.fromTo(bgRef.current, 
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }
      );
      
      loadTl.fromTo(nameRef.current?.querySelectorAll('.name-line') || [],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'power2.out' },
        0.2
      );
      
      loadTl.fromTo(roleRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
        0.45
      );
      
      loadTl.fromTo(bottomRef.current?.children || [],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' },
        0.65
      );

      // Scroll animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([nameRef.current, roleRef.current, bottomRef.current], { opacity: 1, x: 0, y: 0 });
            gsap.set(bgRef.current, { opacity: 1, scale: 1 });
          }
        }
      });

      // Exit animation (70% - 100%)
      scrollTl.fromTo(nameRef.current,
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(roleRef.current,
        { x: 0, opacity: 1 },
        { x: '28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bottomRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bgRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.08, opacity: 0.35, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToAsk = () => {
    document.getElementById('ask-me')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="section-pinned z-10">
      <div ref={bgRef} className="absolute inset-0">
        <img 
          src="/hero_portrait_01.jpg" 
          alt="Khalid Laksantini" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/80 via-transparent to-[#050B14]/60" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col justify-between p-[6vw] pt-[18vh] pb-[10vh]">
        <div className="flex justify-between items-start">
          <div ref={nameRef} className="w-[34vw]">
            <h1 className="text-[clamp(44px,5vw,72px)] font-bold text-white leading-none tracking-tight">
              <span className="name-line block">KHALID</span>
              <span className="name-line block text-[#00F0FF] text-shadow-glow">LAKSANTINI</span>
            </h1>
          </div>
          
          <div ref={roleRef} className="w-[28vw] text-right">
            <h2 className="text-[clamp(24px,2.5vw,36px)] font-semibold text-white tracking-wide mb-2">
              DATA ENGINEER
            </h2>
            <p className="text-[#A7B3C9] text-sm font-mono">
              Data pipelines, analytics, and AI solutions.
            </p>
          </div>
        </div>
        
        <div ref={bottomRef} className="flex justify-between items-end">
          <p className="text-[#A7B3C9] text-sm font-mono w-[30vw]">
            Based in Morocco — crafting experiences for teams around the world.
          </p>
          <Button 
            onClick={scrollToAsk}
            className="bg-transparent border border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF]/10 glow-cyan px-6 py-3 font-mono text-sm tracking-wider"
          >
            Start a conversation
          </Button>
        </div>
      </div>
    </section>
  );
}

// Section 2: Ask Me
function AskMeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const chatCardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{type: 'user' | 'bot', text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  // Show welcome message when chat card is visible
  useEffect(() => {
    if (!hasShownWelcome && chatCardRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !hasShownWelcome) {
            setHasShownWelcome(true);
            setTimeout(() => {
              setChatMessages([{
                type: 'bot',
                text: "Hi! I'm Khalid's AI assistant. I can answer questions about his data engineering skills, AI projects, cloud experience, and how he can help your team. What would you like to know? 😊"
              }]);
            }, 500);
          }
        },
        { threshold: 0.5 }
      );

      if (chatCardRef.current) {
        observer.observe(chatCardRef.current);
      }

      return () => observer.disconnect();
    }
  }, [hasShownWelcome]);

  const handleSend = useCallback(async () => {
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput.trim();
    
    // Get or create session ID
    let sessionId = sessionStorage.getItem('chat-session-id');
    if (!sessionId) {
      sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('chat-session-id', sessionId);
    }
    
    // Get stored user name if available
    const userName = localStorage.getItem('user-name') || null;
    
    setChatMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setChatInput('');
    setIsTyping(true);
    
    try {
      const response = await fetch('https://n8n-o3im.onrender.com/webhook-test/chat-khalid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId,
          userName: userName
        })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Handle array response from n8n
      const result = Array.isArray(data) ? data[0] : data;
      
      // Store user name if detected by the AI
      if (result.userName && result.userName !== userName) {
        localStorage.setItem('user-name', result.userName);
      }
      
      setChatMessages(prev => [...prev, { 
        type: 'bot', 
        text: result.response || 'I received your message but had trouble generating a response. Please try again!' 
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { 
        type: 'bot', 
        text: 'Sorry, I\'m having trouble connecting to the chat service. Please try again in a moment! 🔄' 
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [chatInput]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Entrance (0% - 30%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1.12, opacity: 0.6 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(headingRef.current,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(chatCardRef.current,
        { y: '60vh', opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Exit (70% - 100%)
      scrollTl.fromTo(chatCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(headingRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bgRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.06, opacity: 0.4, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="ask-me" ref={sectionRef} className="section-pinned z-20">
      <div ref={bgRef} className="absolute inset-0">
        <img 
          src="/hero_portrait_02.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#050B14]/70" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
        <div ref={headingRef} className="text-center mb-8">
          <h2 className="text-[clamp(34px,3.6vw,52px)] font-bold text-white mb-3">
            ASK ME <span className="text-[#00F0FF] text-shadow-glow">ANYTHING</span>
          </h2>
          <p className="text-[#A7B3C9] text-sm font-mono max-w-lg mx-auto">
            I can help with data engineering, AI solutions, and cloud infrastructure.
          </p>
        </div>
        
        <div 
          ref={chatCardRef} 
          className="glass-panel rounded-xl w-full max-w-[860px] h-[min(420px,52vh)] flex flex-col glow-cyan"
        >
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-4 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.type === 'bot' && (
                  <img 
                    src="/avatar_thumbnail.jpg" 
                    alt="Khalid" 
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#00F0FF]"
                  />
                )}
                <div className={`px-5 py-3 max-w-[70%] ${
                  msg.type === 'bot' 
                    ? 'bg-[#00F0FF] text-[#050B14] chat-bubble' 
                    : 'bg-[#0B1426] text-white rounded-2xl rounded-tr-sm border border-[#00F0FF]/30'
                }`}>
                  <p className="text-sm font-medium">{msg.text}</p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start gap-4">
                <img 
                  src="/avatar_thumbnail.jpg" 
                  alt="Khalid" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#00F0FF]"
                />
                <div className="bg-[#00F0FF]/20 px-4 py-3 rounded-2xl flex gap-1">
                  <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 border-t border-[rgba(244,247,255,0.12)]">
            <div className="flex gap-3">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                className="flex-1 bg-[#0B1426] border-[#00F0FF]/30 text-white placeholder:text-[#A7B3C9]/50 font-mono text-sm"
              />
              <Button 
                onClick={handleSend}
                className="bg-[#00F0FF] text-[#050B14] hover:bg-[#00F0FF]/80 px-4"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Section 3: Chat + CV Split
function ChatCVSplitSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Entrance (0% - 30%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1.10, opacity: 0.7 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(dividerRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(leftPanelRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(rightPanelRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Exit (70% - 100%)
      scrollTl.fromTo(leftPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(rightPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(dividerRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bgRef.current,
        { opacity: 1, scale: 1 },
        { opacity: 0.35, scale: 1.05, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-30">
      <div ref={bgRef} className="absolute inset-0">
        <img 
          src="/hero_portrait_03.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#050B14]/75" />
      </div>
      
      <div ref={dividerRef} className="absolute left-1/2 top-[10vh] h-[80vh] w-px bg-[rgba(244,247,255,0.14)] origin-center" />
      
      <div className="relative z-10 h-full flex p-[6vw] pt-[14vh]">
        <div ref={leftPanelRef} className="w-[38vw] pr-[4vw]">
          <p className="text-xs font-mono tracking-widest text-[#00F0FF] mb-4">ASK ME</p>
          <div className="glass-panel rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3">
              <img 
                src="/avatar_thumbnail.jpg" 
                alt="Khalid" 
                className="w-10 h-10 rounded-full object-cover border border-[#00F0FF]"
              />
              <div className="bg-[#00F0FF] text-[#050B14] chat-bubble px-4 py-2">
                <p className="text-sm font-medium">What AI projects have you worked on?</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Type a question..."
              className="flex-1 bg-[#0B1426] border-[#00F0FF]/30 text-white placeholder:text-[#A7B3C9]/50 font-mono text-xs"
            />
            <Button className="bg-[#00F0FF] text-[#050B14] hover:bg-[#00F0FF]/80 px-3">
              <Send className="w-3 h-3" />
            </Button>
          </div>
        </div>
        
        <div ref={rightPanelRef} className="w-[38vw] pl-[4vw]">
          <p className="text-xs font-mono tracking-widest text-[#00F0FF] mb-4">CV HIGHLIGHT</p>
          <h3 className="text-[clamp(24px,2.2vw,36px)] font-bold text-white mb-2">
            JUNIOR DATA CONSULTANT
          </h3>
            <p className="text-[#A7B3C9] text-sm font-mono mb-6">Jul 2023–Present · Casablanca</p>
          
          <ul className="space-y-3 mb-6">
            {[
              'Built multi-agent AI assistant for data observability.',
              'Created anomaly detection app using Prophet model.',
              'Migrated on-premise infrastructure to cloud (AWS/Azure/GCP).'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F4F7FF] text-sm">
                <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#00F0FF] text-sm font-mono hover:underline flex items-center gap-2"
          >
            View full experience <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Section 4: CV Timeline
function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            scrub: 0.4,
          }
        }
      );

      const items = timelineRef.current?.querySelectorAll('.timeline-item');
      items?.forEach((item) => {
        gsap.fromTo(item,
          { x: '-6vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              scrub: 0.4,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      title: 'Data Consultant',
      period: 'Jul 2023–Present',
      company: 'Octo Technology · Casablanca',
      bullets: [
        'Built multi-agent AI assistant for data observability using LlamaIndex and agentic frameworks',
        'Created anomaly detection application using Prophet model for data monitoring',
        'Developed mobile app with Llama 2 LLM integration using Dart for photo generation',
        'Built document analysis web app using Streamlit with graph-based insights',
        'Set up and administered Cloudera cluster and deployed CDH (Cloudera Hadoop)',
        'Migrated on-premise infrastructure to cloud platforms (AWS, Azure, GCP)'
      ]
    },
    {
      title: 'Pre-Employment Intern',
      period: 'Feb 2023–Jul 2023',
      company: 'Octo Technology · Casablanca',
      bullets: [
        'Deployed modern data stack with end-to-end data management chain',
        'Worked with cloud tools including Azure, AWS, and GCP',
        'Implemented open-source tools for data pipeline orchestration',
        'Gained hands-on experience with Spark, Airflow, and Databricks'
      ]
    }
  ];

  const skills = [
    { name: 'Python & Spark', icon: Code2 },
    { name: 'Airflow & Databricks', icon: Layers },
    { name: 'AI/ML & LLMs', icon: Sparkles },
    { name: 'AWS/Azure/GCP', icon: Lightbulb },
    { name: 'SQL & NoSQL', icon: Eye },
    { name: 'Data Pipelines', icon: Palette }
  ];

  return (
    <section id="experience" ref={sectionRef} className="relative z-40 bg-[#0B1426] py-[8vh] px-[6vw] grid-overlay">
      <div ref={headingRef} className="max-w-[980px] mx-auto mb-12">
        <div className="flex justify-between items-start mb-8">
          <h2 className="text-[clamp(34px,3.6vw,52px)] font-bold text-white">
            Expe<span className="text-[#00F0FF]">ri</span>ence
          </h2>
          <p className="text-[#A7B3C9] text-sm max-w-[46ch] text-right">
            Building scalable data solutions and AI-powered systems that drive business insights and automation.
          </p>
        </div>
      </div>
      
      <div ref={timelineRef} className="max-w-[980px] mx-auto relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[rgba(244,247,255,0.12)]" />
        
        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item pl-8 relative">
              <div className="absolute left-0 top-2 w-2 h-2 bg-[#00F0FF] rounded-full -translate-x-[3px]" />
              <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
              <p className="text-[#00F0FF] text-sm font-mono mb-1">{exp.period}</p>
              <p className="text-[#A7B3C9] text-sm mb-3">{exp.company}</p>
              <ul className="space-y-1">
                {exp.bullets.map((bullet, bidx) => (
                  <li key={bidx} className="text-[#F4F7FF]/80 text-sm flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#A7B3C9] rounded-full mt-2 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-[980px] mx-auto mt-12">
        <p className="text-xs font-mono tracking-widest text-[#00F0FF] mb-4">SKILLS</p>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, idx) => (
            <div 
              key={idx}
              className="flex items-center gap-2 px-4 py-2 bg-[#050B14] border border-[#00F0FF]/30 rounded-lg text-[#F4F7FF] text-sm hover:border-[#00F0FF] hover:glow-cyan transition-all"
            >
              <skill.icon className="w-4 h-4 text-[#00F0FF]" />
              {skill.name}
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-[980px] mx-auto mt-10 flex gap-4">
        <Button className="bg-[#00F0FF] text-[#050B14] hover:bg-[#00F0FF]/80 font-mono">
          <Download className="w-4 h-4 mr-2" />
          Download CV
        </Button>
        <Button 
          variant="outline" 
          className="border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10 font-mono"
          onClick={() => window.open('https://linkedin.com', '_blank')}
        >
          <Linkedin className="w-4 h-4 mr-2" />
          LinkedIn
        </Button>
      </div>
    </section>
  );
}

// Section 5: Closing CTA
function ClosingCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Entrance (0% - 30%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1.12, opacity: 0.6 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(headingRef.current,
        { y: '-12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(ctaRef.current,
        { y: '12vh', opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Exit (70% - 100%)
      scrollTl.fromTo(headingRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bgRef.current,
        { opacity: 1, scale: 1 },
        { opacity: 0.35, scale: 1.06, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-50">
      <div ref={bgRef} className="absolute inset-0">
        <img 
          src="/hero_portrait_04.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#050B14]/60" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
        <div ref={headingRef} className="text-center mb-8">
          <h2 className="text-[clamp(34px,3.6vw,52px)] font-bold text-white mb-4">
            LET US BUILD SOMETHING <span className="text-[#00F0FF] text-shadow-glow">MEMORABLE.</span>
          </h2>
          <p className="text-[#A7B3C9] text-sm font-mono max-w-lg mx-auto">
            Tell me about your data challenges. I will respond within 2 business days.
          </p>
        </div>
        
        <div ref={ctaRef}>
          <Button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#00F0FF] text-[#050B14] hover:bg-[#00F0FF]/80 glow-cyan-strong px-8 py-4 text-lg font-mono"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}

// Section 6: Contact Form
function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Entrance (0% - 30%)
      scrollTl.fromTo(bgRef.current,
        { scale: 1.10, opacity: 0.7 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(leftRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      
      scrollTl.fromTo(rightRef.current,
        { x: '50vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Exit (70% - 100%)
      scrollTl.fromTo(leftRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(rightRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      scrollTl.fromTo(bgRef.current,
        { opacity: 1 },
        { opacity: 0.35, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you within 2 business days.');
  };

  return (
    <section id="contact" ref={sectionRef} className="section-pinned z-[60]">
      <div ref={bgRef} className="absolute inset-0">
        <img 
          src="/hero_portrait_05.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#050B14]/75" />
      </div>
      
      <div className="relative z-10 h-full flex p-[6vw] pt-[14vh]">
        <div ref={leftRef} className="w-[38vw] pr-[4vw]">
          <h2 className="text-[clamp(34px,3.6vw,52px)] font-bold text-white mb-4">
            CON<span className="text-[#00F0FF]">T</span>ACT
          </h2>
          <p className="text-[#A7B3C9] text-sm mb-8">
            Prefer email? Send a note directly. For quick questions, use the chat.
          </p>
          
          <div className="space-y-4">
            {[
              { label: 'khalid.laksantini@gmail.com', icon: Mail, href: 'mailto:khalid.laksantini@gmail.com' },
              { label: '+212 660-615-295', icon: MessageCircle, href: 'tel:+212660615295' },
              { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/khalid-laksantini-bb278a237/' },
              { label: 'GitHub', icon: ExternalLink, href: 'https://github.com/Khalid-laksantini' }
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 text-[#F4F7FF] hover:text-[#00F0FF] transition-colors group"
              >
                <link.icon className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-sm font-mono">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
        
        <div ref={rightRef} className="w-[40vw]">
          <form onSubmit={handleSubmit} className="glass-panel rounded-xl p-6 space-y-4">
            <div>
              <label className="text-xs font-mono text-[#A7B3C9] mb-2 block">NAME</label>
              <Input 
                placeholder="Your name"
                className="bg-[#0B1426] border-[#00F0FF]/30 text-white placeholder:text-[#A7B3C9]/50"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-[#A7B3C9] mb-2 block">EMAIL</label>
              <Input 
                type="email"
                placeholder="your@email.com"
                className="bg-[#0B1426] border-[#00F0FF]/30 text-white placeholder:text-[#A7B3C9]/50"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-[#A7B3C9] mb-2 block">MESSAGE</label>
              <Textarea 
                placeholder="Tell me about your project..."
                rows={4}
                className="bg-[#0B1426] border-[#00F0FF]/30 text-white placeholder:text-[#A7B3C9]/50 resize-none"
              />
            </div>
            <Button 
              type="submit"
              className="w-full bg-[#00F0FF] text-[#050B14] hover:bg-[#00F0FF]/80 font-mono"
            >
              <Send className="w-4 h-4 mr-2" />
              Send message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

// Section 7: Footer
function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-[70] bg-[#050B14] py-16 px-6">
      <div className="max-w-md mx-auto text-center">
        <div className="text-[#00F0FF] font-bold text-3xl font-mono tracking-wider mb-4">
          KL
        </div>
        <p className="text-[#A7B3C9] text-sm mb-6">
          Building data pipelines and AI solutions.
        </p>
        <button 
          onClick={scrollToTop}
          className="text-[#00F0FF] text-sm font-mono hover:underline flex items-center gap-2 mx-auto mb-8"
        >
          <ChevronUp className="w-4 h-4" />
          Back to top
        </button>
        <p className="text-[#A7B3C9]/60 text-xs font-mono">
          © 2026 Khalid Laksantini. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Main App
function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showWelcome) {
      // Initialize global snap after welcome is done
      setTimeout(() => {
        const pinned = ScrollTrigger.getAll()
          .filter(st => st.vars.pin)
          .sort((a, b) => a.start - b.start);
        
        const maxScroll = ScrollTrigger.maxScroll(window);
        if (!maxScroll || pinned.length === 0) return;

        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value: number) => {
              const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
              if (!inPinned) return value;
              
              const target = pinnedRanges.reduce((closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
                pinnedRanges[0]?.center ?? 0
              );
              return target;
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: 'power2.out',
          }
        });
      }, 100);
    }
  }, [showWelcome]);

  return (
    <>
      <VoiceWelcome onComplete={() => setShowWelcome(false)} />
      {!showWelcome && (
        <>
          <Navigation />
          <div className="noise-overlay" />
          <main ref={mainRef} className="relative">
            <HeroSection />
            <AskMeSection />
            <ChatCVSplitSection />
            <ExperienceSection />
            <ClosingCTASection />
            <ContactSection />
            <FooterSection />
          </main>
        </>
      )}
    </>
  );
}

export default App;
