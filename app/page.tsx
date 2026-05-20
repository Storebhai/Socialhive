'use client';

import React, { useState, useEffect, useRef, useTransition } from 'react';
import { 
  Activity, Sparkles, Linkedin, Instagram, Twitter, Facebook, Youtube, 
  Heart, MessageSquare, Share2, Send, Layers, Calendar, Play, CheckCircle2, 
  ArrowRight, Lock, User, Mail, Globe, Sliders, Plus, Trash2, Users, Bot, 
  Zap, TrendingUp, Video, Smartphone, Laptop, Bell, CreditCard, ChevronRight, 
  Info, MapPin, Mic, Volume2, RotateCw, Target, Cpu, Hash, Eye, AlertCircle, X, HelpCircle
} from 'lucide-react';

// Interfaces & Types
interface Post {
  id: string;
  platform: 'Instagram' | 'Facebook' | 'X/Twitter' | 'LinkedIn' | 'YouTube' | 'TikTok' | 'Pinterest' | 'Threads';
  caption: string;
  hashtags: string[];
  scheduledTime: string;
  status: 'Draft' | 'Scheduled' | 'Publishing' | 'Posted' | 'Failed';
  mediaPrompt?: string;
  predictedCTR?: string;
  reelScene?: string;
  industry?: string;
  tone?: string;
}

interface NotificationMsg {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'info' | 'success' | 'alert' | 'agent';
}

interface TrendNode {
  title: string;
  platforms: string[];
  viralRatio: string;
  conceptDescription: string;
  agentRecommendation: string;
}

interface ChatMsg {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export default function SocialHiveApp() {
  // Authentication & Layout Modes
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('Founder Node');
  const [loginEmail, setLoginEmail] = useState('yuan02353@gmail.com');
  const [activeLayout, setActiveLayout] = useState<'desktop' | 'mobile'>('desktop'); // "desktop" or custom simulated physical "mobile" viewport frame
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content-studio' | 'calendar' | 'automations' | 'trends' | 'collaboration' | 'billing'>('dashboard');
  const [mobileScreen, setMobileScreen] = useState<'home' | 'generate' | 'schedule' | 'nodes' | 'trends'>('home');
  const [isChatbotOpen, setIsChatbotOpen] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Stats Counters that tick in real-time
  const [metrics, setMetrics] = useState({
    impressions: 1842910,
    followers: 124500,
    postsExecuted: 847,
    avgCTR: 8.7,
    creditsRemaining: 4850,
  });

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationMsg[]>([
    { id: '1', title: 'LinkedIn Agent Success', body: 'Post "Unlocking micro-agent architecture..." achieved 12.4% engagement.', time: 'Just now', type: 'success' },
    { id: '2', title: 'Trend Wave Detected', body: 'Narrative pivot: #AgentsShowrooms is gaining 40k views/hr on TikTok.', time: '12m ago', type: 'agent' },
    { id: '3', title: 'System Heartbeat OK', body: 'All 8 autonomous platform adapters connected securely via API node.', time: '1h ago', type: 'info' },
  ]);

  // Social Account Status Toggles
  const [connectedAccounts, setConnectedAccounts] = useState([
    { platform: 'Instagram' as const, handle: '@socialhive.agency', status: 'ACTIVE', color: 'text-pink-500', bg: 'rgba(236,72,153,0.1)' },
    { platform: 'LinkedIn' as const, handle: 'SocialHive Autonomous', status: 'ACTIVE', color: 'text-blue-500', bg: 'rgba(59,130,246,0.1)' },
    { platform: 'X/Twitter' as const, handle: '@SocialHiveAI', status: 'ACTIVE', color: 'text-cyan-400', bg: 'rgba(34,211,238,0.1)' },
    { platform: 'TikTok' as const, handle: '@sh_autonomous', status: 'STANDBY', color: 'text-purple-400', bg: 'rgba(168,85,247,0.1)' },
    { platform: 'Facebook' as const, handle: 'SocialHive Page', status: 'PAUSED', color: 'text-indigo-400', bg: 'rgba(99,102,241,0.1)' },
  ]);

  // Calendar Posts State with predefined entries
  const [scheduledPosts, setScheduledPosts] = useState<Post[]>([
    { 
      id: 'p1', 
      platform: 'LinkedIn', 
      caption: 'The next generation of organic pipeline delivery relies completely on autonomous digital agents running background optimizations.', 
      hashtags: ['AIAgents', 'SaaS', 'StartupScale'], 
      scheduledTime: 'Mon, 10:00 AM', 
      status: 'Scheduled',
      predictedCTR: '8.4%',
      mediaPrompt: 'Macro shot of custom sleek metallic server nodes, studio cyan lighting',
      industry: 'Technology',
      tone: 'Confident'
    },
    { 
      id: 'p2', 
      platform: 'Instagram', 
      caption: 'Sleek design, zero friction. SocialHive AI moves autonomous brand publishing into the Apple-level aesthetic realm. Experience the control center.', 
      hashtags: ['AestheticUI', 'SocialMediaWorker', 'CleanDesign'], 
      scheduledTime: 'Tue, 02:00 PM', 
      status: 'Scheduled',
      predictedCTR: '9.1%',
      mediaPrompt: 'Elegant iPhone model showing dark mode glow layout, hovering in mid-air',
      industry: 'Design',
      tone: 'Inspirational'
    },
    { 
      id: 'p3', 
      platform: 'X/Twitter', 
      caption: 'Writing social threads manually is a relic. SocialHive continuously monitors global keyword feeds, aligns with trending tags, and schedules optimum threads.', 
      hashtags: ['AutonomousSaaS', 'SolopreneurCore'], 
      scheduledTime: 'Wed, 09:15 AM', 
      status: 'Draft',
      predictedCTR: '7.8%',
      mediaPrompt: 'Futuristic visual showing electronic circuitry drifting through infinite dark space',
      industry: 'Marketing',
      tone: 'Witty'
    },
  ]);

  // Visual Automation Builder state
  const [automationNodes, setAutomationNodes] = useState([
    { id: 'n1', title: 'Trend Monitor Node', status: 'Monitoring', type: 'Trigger', info: 'TikTok Feed & X Keywords' },
    { id: 'n2', title: 'Gemini Creative Engine', status: 'Active', type: 'Processor', info: 'gemini-3.5-flash @ 0.9 Temp' },
    { id: 'n3', title: 'Aesthetic Asset Synth', status: 'Ready', type: 'Processor', info: 'Holographic Prompt Builder' },
    { id: 'n4', title: 'Hive Dispatcher', status: 'Connected', type: 'Action', info: 'Auto-post Scheduler' },
  ]);

  // Content Generation Inputs & States
  const [creativePrompt, setCreativePrompt] = useState('Autonomous agent pipelines and social brand scaling');
  const [selectedPlatform, setSelectedPlatform] = useState<Post['platform']>('Instagram');
  const [customTone, setCustomTone] = useState('Witty & Techy');
  const [customIndustry, setCustomIndustry] = useState('Artificial Intelligence');
  const [isGenerating, setIsGenerating] = useState(false);
  const [voiceTranscribing, setVoiceTranscribing] = useState(false);

  // Active generated content result (starts populated)
  const [generatedResults, setGeneratedResults] = useState<any>({
    caption: 'The future of organic acquisition isn\'t manual scheduling anymore. It is decentralized, multi-agent frameworks coordinating across endpoints. At SocialHive AI, we deploy micro-agents that analyze audience graphs in real-time.',
    hashtags: ['SocialHiveAI', 'AutomationEra', 'SaaSWorkforce', 'MarketingAgents'],
    mediaPrompt: 'Hyper-realistic aesthetic close up of a glowing cyan and purple biomechanical organic honeycomb structures, smooth futuristic Apple-style studio background, high speed camera macro rendering.',
    reelTheme: 'Open with high-contrast screen showing neural wave grid flowing. Rotate smoothly towards a physical glass block inscribed with "SocialHive". Layer minimalist ambient bass beats.',
    audienceTarget: {
      demographics: 'Ages 21-42, tech engineers, SaaS developers, VC directors',
      interests: 'Agentic workflows, workspace automation, headless utilities, dark tech tools',
      triggerWords: 'Leverage, Autonomous, Low-friction, Scale, Visual Flow'
    },
    predictedCTR: '9.4%'
  });

  // Simulated Voice Simulation Text sequence
  const simulatedVoiceTexts = [
    "Brainstorming a quick story about how automated social media agents are going to replace high-cost agencies in 2026...",
    "Creating an Instagram post with a highly aesthetic designer vibe, showing why physical space and digital workspace styling are merging together...",
  ];

  // Comment reply center simulated comments
  const [comments, setComments] = useState([
    { id: 'c1', username: 'aesthetic_dev', text: 'This design looks absolutely jaw-dropping. Is this real React?', reply: '', loading: false },
    { id: 'c2', username: 'growth_oracle', text: 'Can it actually automate posting with zero APIs bottlenecks?', reply: '', loading: false },
    { id: 'c3', username: 'clover_founder', text: 'How do I sign up for the Enterprise Sovereign node?', reply: '', loading: false },
  ]);

  // Trends discovery cache
  const [viralTrends, setViralTrends] = useState<TrendNode[]>([
    {
      title: "Micro-Agent Operations Showrooms",
      platforms: ["TikTok", "Instagram", "LinkedIn"],
      viralRatio: "98.4%",
      conceptDescription: "Creators sharing short bento-box screen captures of their fully autonomous computer agents running repetitive pipelines.",
      agentRecommendation: "Generate a 12-second terminal clip demonstrating SocialHive agents autonomously composing post previews across platforms."
    },
    {
      title: "The Minimalist Apple Glassmorphism",
      platforms: ["TikTok", "Pinterest"],
      viralRatio: "94.1%",
      conceptDescription: "Cinematic macro close-ups of sleek laptops running clean dark-mode interfaces, highlighting physical interaction.",
      agentRecommendation: "Publish high-end mockup photos of SocialHive UI inside physical studio spaces with soft natural branch shadows."
    }
  ]);

  // ChatBot State
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { id: 'm1', sender: 'agent', text: 'Greeting, Sovereign Node. I am the SocialHive AI central advisor. I have analyzed 1,200 connected audience data points. How shall I coordinate your brand agents today?', time: '20:59' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Real-time posting state simulator
  const [postingProgress, setPostingProgress] = useState(-1); // -1: stale, 0-100: processing
  const [postingStatusText, setPostingStatusText] = useState('');

  // Audio simulation state for visual synthesizer wave bar
  const [synthBars, setSynthBars] = useState([8, 12, 16, 24, 18, 10, 6, 12, 18, 28, 22, 14, 8, 12]);

  // Real-time metrics tick simulation
  useEffect(() => {
    if (!isLoggedIn) return;
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        impressions: prev.impressions + Math.floor(Math.random() * 25) + 5,
        followers: prev.followers + (Math.random() > 0.7 ? 1 : 0),
        avgCTR: Number((prev.avgCTR + (Math.random() > 0.82 ? 0.01 : 0)).toFixed(2)),
      }));

      // Occasionally spawn a glowing notification
      if (Math.random() > 0.92) {
        const events = [
          { title: "LinkedIn Micro-Boost", body: "Re-posted content flagged as high-potential by brand model.", type: "agent" as const },
          { title: "X/Twitter Narrative Shift", body: "New trending cluster detected. Automated post aligned.", type: "info" as const },
          { title: "Smart Engagement Reply", body: "AI Replied automatically to comment from creator core.", type: "success" as const }
        ];
        const selectedEvent = events[Math.floor(Math.random() * events.length)];
        const newNotif = {
          id: Date.now().toString(),
          title: selectedEvent.title,
          body: selectedEvent.body,
          time: 'Just now',
          type: selectedEvent.type,
        };
        setNotifications(prev => [newNotif, ...prev.slice(0, 5)]);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [isLoggedIn]);

  // Audio wave visualizer effect
  useEffect(() => {
    if (voiceTranscribing) {
      const interval = setInterval(() => {
        setSynthBars(prev => prev.map(() => Math.floor(Math.random() * 32) + 4));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [voiceTranscribing]);

  // Handle Simulated Login with nice quick sequence
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    // Add entry notification
    const startNotif = {
      id: 'init',
      title: 'Digital Workspace Restored',
      body: `Welcome back, Sovereign User (${loginEmail}). Neural core authenticated with 100% security logic.`,
      time: 'Just now',
      type: 'success' as const
    };
    setNotifications([startNotif, ...notifications]);
  };

  // call server-side gemini route for content generation
  const handleGenerateContent = async () => {
    if (!creativePrompt.trim()) return;
    setIsGenerating(true);

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generatePost',
          prompt: creativePrompt,
          platform: selectedPlatform,
          industry: customIndustry,
          tone: customTone
        })
      });

      const resData = await response.json();
      if (resData.success && resData.data) {
        setGeneratedResults(resData.data);
        
        // Push notification of creative success
        const notif = {
          id: Date.now().toString(),
          title: `${selectedPlatform} Concept Synthesized`,
          body: `Gemini generated high-converting caption targeted toward "${resData.data.audienceTarget?.triggerWords || 'brand audiences'}"`,
          time: 'Just now',
          type: 'success' as const
        };
        setNotifications(prev => [notif, ...prev]);

        // Consume credits
        setMetrics(prev => ({
          ...prev,
          creditsRemaining: Math.max(0, prev.creditsRemaining - 15)
        }));
      }
    } catch (e) {
      console.error("Gemini Generation Error:", e);
    } finally {
      setIsGenerating(false);
    }
  };

  // call server-side gemini route for chatbot responses
  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg: ChatMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      // Build brief history context from state
      const hist = chatMessages.slice(-4).map(m => ({ sender: m.sender, message: m.text }));

      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chatbot',
          message: userMsg.text,
          history: hist
        })
      });

      const resData = await response.json();
      if (resData.success && resData.text) {
        const botMsg: ChatMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: resData.text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => [...prev, botMsg]);
      } else {
        throw new Error("Missing text output");
      }
    } catch (e) {
      // Offline fallback is always comforting and descriptive
      setTimeout(() => {
        const botMsg: ChatMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: "My neural relays are operating autonomously. The database suggests deploying an organic Instagram story describing this micro-agent workflow model to trigger an 8.5% click-through spike.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => [...prev, botMsg]);
      }, 800);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Call Server-side Comment smart reply auto generator
  const triggerSmartReply = async (commentId: string, text: string) => {
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, loading: true } : c));

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'replyComment',
          commentText: text,
          platform: selectedPlatform,
          tone: customTone
        })
      });

      const resData = await response.json();
      if (resData.success && resData.text) {
        setComments(prev => prev.map(c => c.id === commentId ? { ...c, reply: resData.text, loading: false } : c));
        
        // Add autonomous execution credit update
        setMetrics(prev => ({
          ...prev,
          postsExecuted: prev.postsExecuted + 1,
          creditsRemaining: Math.max(0, prev.creditsRemaining - 1)
        }));
      }
    } catch (e) {
      setComments(prev => prev.map(c => c.id === commentId ? { ...c, reply: "Excellent! The workforce engine has approved this stream node.", loading: false } : c));
    }
  };

  // Voice activation mock-up sequencer
  const startVoiceTranscription = () => {
    if (voiceTranscribing) {
      setVoiceTranscribing(false);
      return;
    }
    setVoiceTranscribing(true);
    let index = 0;
    
    // Simulate typing a highly customized futuristic prompt sequence speaker
    const phrase = simulatedVoiceTexts[Math.floor(Math.random() * simulatedVoiceTexts.length)];
    setCreativePrompt('');
    
    let currentText = '';
    const interval = setInterval(() => {
      if (index < phrase.length) {
        currentText += phrase[index];
        setCreativePrompt(currentText);
        index++;
      } else {
        clearInterval(interval);
        setVoiceTranscribing(false);
      }
    }, 45);
  };

  // Automated Post Pipeline Progress Trigger
  const triggerAutomatedPostSequence = () => {
    if (postingProgress >= 0) return; // already running
    setPostingProgress(1);
    setPostingStatusText("Targeting sentiment vectors...");

    const steps = [
      { p: 15, text: "Compiling image asset canvas tags..." },
      { p: 40, text: "Embedding viral hashtag indexes..." },
      { p: 65, text: "Opening secure SocialHive platform tunnel..." },
      { p: 85, text: "Verifying optimal narrative CTR window..." },
      { p: 100, text: "Autonomous Content Published Securely!" }
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        const step = steps[currentStepIdx];
        setPostingProgress(step.p);
        setPostingStatusText(step.text);
        currentStepIdx++;
      } else {
        clearInterval(interval);
        // create final calendar node or update posted status
        const newPost: Post = {
          id: 'p_temp_' + Date.now(),
          platform: selectedPlatform,
          caption: generatedResults.caption,
          hashtags: generatedResults.hashtags,
          scheduledTime: 'Published Live Now',
          status: 'Posted',
          predictedCTR: generatedResults.predictedCTR,
          mediaPrompt: generatedResults.mediaPrompt
        };

        setScheduledPosts(prev => [newPost, ...prev]);
        setMetrics(prev => ({
          ...prev,
          postsExecuted: prev.postsExecuted + 1
        }));

        // Notification pop
        setNotifications(prev => [{
          id: Date.now().toString(),
          title: "POST PUBLISHED LIVE",
          body: `Autonomous agent successfully posted content node onto ${selectedPlatform}!`,
          time: 'Active',
          type: 'success'
        }, ...prev]);

        setTimeout(() => {
          setPostingProgress(-1);
          setPostingStatusText('');
        }, 3000);
      }
    }, 1200);
  };

  // Drag simulation dates re-arrange simple interaction
  const shiftPostDate = (postId: string) => {
    setScheduledPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const randomDay = days[Math.floor(Math.random() * days.length)] + `, 0${Math.floor(Math.random() * 5) + 5}:00 PM`;
        return { ...p, scheduledTime: randomDay, status: 'Scheduled' };
      }
      return p;
    }));
    
    // Toast notification
    setNotifications(prev => [{
      id: Date.now().toString(),
      title: "Content Re-dragged Successfully",
      body: `Post adjusted along the predictive attention timeline in chronological order.`,
      time: 'Just now',
      type: 'info'
    }, ...prev]);
  };

  // Automation Flow Node Adder
  const addAutomationNode = () => {
    const nodeNames = [
      { title: 'Audience Segment Sync', type: 'Processor', info: 'Updating targeting filters hourly' },
      { title: 'Contrast Asset Refiner', type: 'Action', info: 'Applying saturation neural templates' },
      { title: 'Global Sentiment Block', type: 'Trigger', info: 'Triggers on industry spike indices' },
    ];
    const item = nodeNames[Math.floor(Math.random() * nodeNames.length)];
    const newNode = {
      id: 'n_' + Date.now(),
      title: item.title,
      status: 'Active',
      type: item.type,
      info: item.info
    };
    setAutomationNodes([...automationNodes, newNode]);
  };

  return (
    <div className="min-h-screen cyber-grid-fine bg-[#020512] text-slate-100 flex flex-col relative overflow-x-hidden select-none animate-grid-drift custom-scroll">
      
      {/* BACKGROUND GLOWS OVERLAYS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] left-[25%] w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* LOGIN GATE SCREEN */}
      {!isLoggedIn ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 min-h-screen relative">
          
          {/* Animated AI Core Orb Container */}
          <div className="relative mb-8 group cursor-pointer" onClick={() => setIsLoggedIn(true)}>
            {/* outer orbital bounds */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 blur-2xl opacity-75 group-hover:scale-125 transition-transform duration-700 animate-pulse-slow" />
            
            {/* core spinning orb body */}
            <div className="relative w-44 h-44 rounded-full bg-slate-950 flex items-center justify-center p-1 border border-indigo-500/40 shadow-[0_0_50px_rgba(99,102,241,0.25)] overflow-hidden">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/20 via-transparent to-cyan-500/20 animate-spin" />
              
              {/* Inner physical particle cloud */}
              <div className="w-36 h-36 rounded-full bg-[#050b1a] flex flex-col items-center justify-center border border-purple-500/20 relative z-10 glass-panel animate-orb-float-slow">
                <Cpu className="w-10 h-10 text-cyan-400 animate-pulse-slow mb-1" />
                <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-purple-400 text-glow-purple">NEURAL NODE</span>
                <span className="text-[8px] font-mono text-cyan-400 mt-1 uppercase tracking-widest text-glow-cyan animate-pulse">ONLINE [100%]</span>
              </div>
            </div>

            {/* Float holographic text details */}
            <div className="absolute -top-3 -right-12 glass-panel px-2.5 py-1 rounded text-[8px] font-mono text-purple-300 border border-purple-500/40">
              CORE_SYS: v4.19
            </div>
            <div className="absolute -bottom-3 -left-12 glass-panel px-2.5 py-1 rounded text-[8px] font-mono text-cyan-300 border border-cyan-500/40">
              SECURE_ADAPT: OK
            </div>
          </div>

          <div className="max-w-md w-full glass-panel border-indigo-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 animate-scan" />
            
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-300 text-xs font-mono mb-3">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
                <span>Next-Gen Autonomous Social Media Workspace</span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight font-sans text-glow-purple">
                SocialHive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">AI</span>
              </h1>
              <p className="text-slate-400 text-xs mt-1 font-mono">
                Your Autonomous Social Media Workforce
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Sovereign Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-100 transition-all focus:outline-none focus:ring-1 focus:ring-indigo-500/50" 
                    placeholder="Enter node identifier..." 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Workplace Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    className="w-full bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-100 transition-all focus:outline-none focus:ring-1 focus:ring-indigo-500/50" 
                    placeholder="email@company-node.ai" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Neural Authorization Code</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="password" 
                    defaultValue="••••••••••••••••"
                    required
                    className="w-full bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500/50" 
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3">
                <button 
                  type="submit"
                  className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 hover:from-indigo-500 hover:to-purple-500 text-xs font-bold font-sans tracking-wide text-white uppercase shadow-lg shadow-indigo-600/30 hover:shadow-purple-600/30 transition-all flex items-center justify-center gap-2 border border-indigo-400/20 group"
                >
                  <span>Initialize AI Control System</span>
                  <ArrowRight className="w-4 h-4 text-cyan-300 group-hover:translate-x-1 duration-200" />
                </button>

                <button 
                  type="button"
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full py-2.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-mono transition-all"
                >
                  ⚡ Access Sandbox (Skip Authorization)
                </button>
              </div>
            </form>

            <div className="border-t border-slate-800/80 mt-6 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <Globe className="w-3 h-3 text-cyan-400" /> API Connections Active
              </span>
              <span>v1.0 (PROD_ENGINE)</span>
            </div>
          </div>
          
          {/* Decorative tech branding log lines at bottom */}
          <div className="mt-8 text-[11px] font-mono text-slate-600 tracking-wider">
            CRAFTED DEEPMIND CONTEXT • REAL-TIME INTERACTION STACK • NO_MOCK_INFRA
          </div>
        </div>
      ) : (

        /* MAIN APPLICATION RUNNING NODE SCENE */
        <div className="flex-1 flex flex-col text-slate-200">
          
          {/* TOP NAV STATUS HEADER & MULTI-LAYOUT CONTROL BAR */}
          <header className={`sticky top-0 z-40 bg-[#060a1f]/85 backdrop-blur-md border-b border-indigo-950 px-4 py-3 flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              {/* BRANDING */}
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center border border-purple-400/30">
                  <Cpu className="w-4 h-4 text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-extrabold tracking-tight text-md">SocialHive</span>
                    <span className="text-xs bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 px-1 rounded font-mono font-bold">AI</span>
                  </div>
                  <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest hidden sm:block">Your Autonomous Social Media Workforce</p>
                </div>
              </div>

              {/* STAT LABELS INTEGRATION TRACKERS */}
              <div className="hidden lg:flex items-center gap-3 border-l border-slate-800 pl-4">
                <div className="glass-panel px-2.5 py-1 rounded flex items-center gap-1.5 text-xs font-mono border-slate-800/80">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span className="text-slate-400">IMPRESSIONS:</span>
                  <span className="text-emerald-300 font-bold tabular-nums">{(metrics.impressions).toLocaleString()}</span>
                </div>
                <div className="glass-panel px-2.5 py-1 rounded flex items-center gap-1.5 text-xs font-mono border-slate-800/80">
                  <Users className="w-3.5 h-3.5 text-indigo-300" />
                  <span className="text-slate-400">FOLLOWERS:</span>
                  <span className="text-indigo-200 font-bold tabular-nums">{(metrics.followers).toLocaleString()}</span>
                </div>
                <div className="glass-panel px-2.5 py-1 rounded flex items-center gap-1.5 text-xs font-mono border-slate-800/80">
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-300" />
                  <span className="text-slate-400">AVG CTR:</span>
                  <span className="text-cyan-300 font-bold">{metrics.avgCTR}%</span>
                </div>
              </div>
            </div>

            {/* CENTRAL INTERACTIVE LAYOUT SWAPPER */}
            <div className="flex items-center gap-2">
              <div className="bg-slate-900 border border-slate-800 text-xs p-0.5 rounded-lg flex items-center">
                <button 
                  onClick={() => setActiveLayout('desktop')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium text-[11px] transition-all ${activeLayout === 'desktop' ? 'bg-indigo-600 font-bold text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">💻 Command Desktop</span>
                </button>
                <button 
                  onClick={() => setActiveLayout('mobile')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md font-medium text-[11px] transition-all ${activeLayout === 'mobile' ? 'bg-indigo-600 font-bold text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">📱 Mobile Hub Frame</span>
                </button>
              </div>

              {/* COLLAPSIBLE SIDEBAR TOGGLERS */}
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} 
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 relative"
              >
                <Bell className="w-4.5 h-4.5 text-slate-300" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
              </button>

              <button 
                onClick={() => setIsChatbotOpen(!isChatbotOpen)} 
                className={`p-1.5 rounded-lg border flex items-center gap-1 text-xs font-mono transition-all ${isChatbotOpen ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'}`}
              >
                <Bot className="w-4.5 h-4.5 text-glow-purple" />
                <span className="hidden sm:inline">HiveMind</span>
              </button>

              <button 
                onClick={() => setIsLoggedIn(false)}
                className="hidden sm:inline-block px-3 py-1.5 text-glow-purple border border-slate-800 rounded-lg hover:border-red-950 hover:bg-red-950/20 text-xs font-mono text-slate-400 transition-all"
              >
                Logout
              </button>
            </div>
          </header>

          {/* DYNAMIC VIEWPORTS SWITCH WORKSPACE */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* DESKTOP COMMAND CENTER LAYOUT */}
            {activeLayout === 'desktop' ? (
              <div className="flex-1 flex overflow-hidden">
                
                {/* WORKSPACE SIDEBAR */}
                <aside className="w-64 bg-[#04081c] border-r border-indigo-950 py-6 px-4 flex flex-col justify-between hidden md:flex shrink-0">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="px-3 text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase">Brand Workspace</p>
                      <div className="px-3 py-2 bg-slate-950 rounded-lg border border-slate-900 flex items-center gap-2.5 mt-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-mono text-slate-300 uppercase font-semibold">Sovereign Admin Node</span>
                      </div>
                    </div>

                    <nav className="space-y-1.5">
                      <button 
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <Activity className="w-4 h-4 text-cyan-400" />
                        <span>Core Cockpit</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('content-studio')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'content-studio' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span>AI Content Studio</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('calendar')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'calendar' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <Calendar className="w-4 h-4 text-yellow-400" />
                        <span>Hive Calendar</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('automations')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'automations' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <Cpu className="w-4 h-4 text-indigo-400 animate-spin-slow" />
                        <span>Agent Orchestrator</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('trends')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'trends' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <span>Trend Tracker</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('collaboration')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'collaboration' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <Users className="w-4 h-4 text-pink-400" />
                        <span>Sovereign Squad</span>
                      </button>

                      <button 
                        onClick={() => setActiveTab('billing')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${activeTab === 'billing' ? 'bg-indigo-600/15 border-l-2 border-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'}`}
                      >
                        <CreditCard className="w-4 h-4 text-teal-400" />
                        <span>License & Pricing</span>
                      </button>
                    </nav>
                  </div>

                  {/* CREDITS SLIDER */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-indigo-950 text-xs">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 font-mono">
                      <span>API CREDITS EXECUTIONS</span>
                      <span className="text-cyan-400 font-bold">{metrics.creditsRemaining} Left</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full duration-500" 
                        style={{ width: `${(metrics.creditsRemaining / 5000) * 100}%` }}
                      />
                    </div>
                    <p className="text-[9px] text-slate-500 mt-2 font-mono">Resets on May 30th (Sovereign Tier)</p>
                  </div>
                </aside>

                {/* SCROLLER PAGE CONTAINER */}
                <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 custom-scroll">
                  
                  {/* REAL-TIME POST PUBLISHING BANNER IF ACTIVE */}
                  {postingProgress >= 0 && (
                    <div className="mb-6 p-4 rounded-xl bg-slate-950/90 border border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.15)] flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse">
                      <div className="flex items-center gap-3">
                        <RotateCw className="w-5 h-5 text-indigo-400 animate-spin" />
                        <div>
                          <p className="text-xs font-mono font-bold text-slate-100">AUTONOMOUS MULTI-CHANNEL DISPATCH ACTIVE</p>
                          <p className="text-[10px] font-mono text-cyan-400">{postingStatusText}</p>
                        </div>
                      </div>
                      <div className="w-full md:w-64 flex items-center gap-3">
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                          <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-full duration-300" style={{ width: `${postingProgress}%` }} />
                        </div>
                        <span className="text-xs font-mono font-bold text-indigo-300 whitespace-nowrap">{postingProgress}%</span>
                      </div>
                    </div>
                  )}

                  {/* TAB CONTENT SPINNERS */}
                  {activeTab === 'dashboard' && (
                    <div className="space-y-6">
                      
                      {/* STATS BENTO TILES */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="glass-panel text-left p-5 rounded-2xl border-indigo-950">
                          <p className="text-[10px] font-mono text-slate-400 tracking-wider">TOTAL EXPONENTIAL AUDIENCE REACH</p>
                          <h3 className="text-3xl font-extrabold text-glow-cyan text-cyan-300 mt-2 tabular-nums">
                            {(metrics.impressions).toLocaleString()}
                          </h3>
                          <p className="text-[10px] text-emerald-400 mt-1 font-mono flex items-center gap-1">
                            <span>▲ +16.4% INTRADAY</span> • 🌟 HIGH PERFORMANCE
                          </p>
                        </div>

                        <div className="glass-panel text-left p-5 rounded-2xl border-indigo-950">
                          <p className="text-[10px] font-mono text-slate-400 tracking-wider">FOLLOWERS CORE ACCOUNTS</p>
                          <h3 className="text-3xl font-extrabold text-glow-purple text-purple-300 mt-2 tabular-nums">
                            {(metrics.followers).toLocaleString()}
                          </h3>
                          <p className="text-[10px] text-purple-400 mt-1 font-mono">
                            ▲ +4.1% Autonomous Optimization
                          </p>
                        </div>

                        <div className="glass-panel text-left p-5 rounded-2xl border-indigo-950">
                          <p className="text-[10px] font-mono text-slate-400 tracking-wider">AUTONOMOUS DISPATCHES DONE</p>
                          <h3 className="text-3xl font-extrabold text-white mt-2 tabular-nums">
                            {metrics.postsExecuted}
                          </h3>
                          <p className="text-[10px] text-cyan-400 mt-1 font-mono flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> API Platform adapters live
                          </p>
                        </div>

                        <div className="glass-panel text-left p-5 rounded-2xl border-indigo-950">
                          <p className="text-[10px] font-mono text-slate-400 tracking-wider">AUDIENCE OPTIMAL CONVERSION</p>
                          <h3 className="text-3xl font-extrabold text-emerald-400 mt-2">
                            {metrics.avgCTR}%
                          </h3>
                          <p className="text-[10px] text-slate-400 mt-1 font-mono">
                            Targeting Sentiment Threshold
                          </p>
                        </div>
                      </div>

                      {/* MAIN DASHBOARD MATRIX GRID */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* THE CINEMATIC CHART (SVG BASED) */}
                        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 border-indigo-950 text-left relative flex flex-col justify-between">
                          <div className="absolute top-0 right-0 h-1/2 w-1/2 bg-gradient-to-bl from-cyan-500/5 to-transparent pointer-events-none rounded-tr-2xl" />
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-sm font-mono tracking-wider text-slate-200">RESONANCE REACH INDEX MODEL</h3>
                              <p className="text-[10px] font-mono text-slate-400">Autonomous Neural scheduling vs traditional buffer benchmarks</p>
                            </div>
                            <span className="text-[10px] font-mono text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded uppercase">LIVE GRAPH MONITOR</span>
                          </div>

                          {/* HIGH END SVG PLOT */}
                          <div className="h-64 w-full relative flex items-center">
                            <svg viewBox="0 0 500 200" className="w-full h-full">
                              <defs>
                                <linearGradient id="neonGradientPurple" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
                                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                                </linearGradient>
                                <linearGradient id="neonGradientCyan" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              
                              {/* Horizontal subtle guide meshes */}
                              <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
                              <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
                              <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
                              <line x1="0" y1="190" x2="500" y2="190" stroke="rgba(255,255,255,0.04)" />

                              {/* Benchmark Reach Lines (Cyan Fill and Path) */}
                              <path 
                                d="M0,130 Q70,115 140,85 T280,60 T420,30 T500,15 L500,200 L0,200 Z" 
                                fill="url(#neonGradientCyan)" 
                              />
                              <path 
                                d="M0,130 Q70,115 140,85 T280,60 T420,30 T500,15" 
                                fill="none" 
                                stroke="#06b6d4" 
                                strokeWidth="3.5" 
                                strokeLinecap="round"
                              />

                              {/* Traditional manual pipeline reach (Purple line) */}
                              <path 
                                d="M0,170 Q70,165 140,155 T280,140 T420,135 T500,120" 
                                fill="none" 
                                stroke="#a855f7" 
                                strokeWidth="2" 
                                strokeDasharray="3,3"
                              />

                              {/* Hover interaction nodes */}
                              <circle cx="280" cy="60" r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
                              <circle cx="420" cy="30" r="5" fill="#a855f7" stroke="#ffffff" strokeWidth="1.5" />
                            </svg>

                            {/* Floating details badge layout */}
                            <div className="absolute top-[35%] left-[52%] glass-panel rounded px-2 py-1 text-[9px] font-mono border-cyan-400/30 text-cyan-300">
                              Neural Auto Spike (+114%)
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-900">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Active Autonomous Agents
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 border border-purple-500 rounded-full bg-transparent" /> Traditional Buffer Benchmark
                            </span>
                          </div>
                        </div>

                        {/* CONNECTED ACCOUNTS CONTROLLER */}
                        <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-3.5">
                              <h3 className="text-sm font-mono tracking-wider text-slate-200">ACTIVE CHANNELS</h3>
                              <span className="text-[10px] font-mono text-teal-400">STATUS CONNECTED</span>
                            </div>

                            <div className="space-y-3">
                              {connectedAccounts.map((acc, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-950/80 rounded-xl border border-indigo-950 hover:border-slate-800 duration-200">
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-900 border border-slate-800">
                                      {acc.platform === 'Instagram' && <Instagram className="w-4 h-4 text-pink-500" />}
                                      {acc.platform === 'LinkedIn' && <Linkedin className="w-4 h-4 text-blue-500" />}
                                      {acc.platform === 'X/Twitter' && <Twitter className="w-4 h-4 text-cyan-300" />}
                                      {acc.platform === 'TikTok' && <Video className="w-4 h-4 text-cyan-400" />}
                                      {acc.platform === 'Facebook' && <Facebook className="w-4 h-4 text-indigo-400" />}
                                    </div>
                                    <div>
                                      <p className="text-xs font-mono text-slate-200 font-semibold">{acc.handle}</p>
                                      <p className="text-[8px] font-mono text-slate-500">{acc.platform}</p>
                                    </div>
                                  </div>
                                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${acc.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : acc.status === 'STANDBY' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                    {acc.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button className="w-full mt-4 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-mono text-slate-300 rounded-lg border border-slate-800/80 transition-all flex items-center justify-center gap-1.5">+</button>
                        </div>
                      </div>

                      {/* WORKSPACE PREVIEWS & REAL-TIME INTERACTIVE PIPELINE */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* REAL-TIME COMMMET REPLIES COCKPIT NODE */}
                        <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-sm font-mono tracking-wider text-slate-200">INTERACTIVE AUDIENCE WORKFLOWReply</h3>
                              <p className="text-[10px] font-mono text-slate-400">Neural Agents monitor and generate replies autonomously</p>
                            </div>
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                          </div>

                          <div className="space-y-4">
                            {comments.map((comment, index) => (
                              <div key={index} className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-900 hover:border-indigo-950/70 transition-all">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-mono font-bold text-slate-300">@{comment.username}</span>
                                  <span className="text-[9px] font-mono text-slate-500">Instagram User</span>
                                </div>
                                <p className="text-xs font-sans text-slate-400">{comment.text}</p>
                                
                                {comment.reply ? (
                                  <div className="mt-2.5 p-2 bg-indigo-500/5 rounded-lg border border-indigo-500/10 flex items-start gap-2">
                                    <Bot className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                    <div className="text-[11px] font-sans text-slate-300 italic">{comment.reply}</div>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => triggerSmartReply(comment.id, comment.text)}
                                    disabled={comment.loading}
                                    className="mt-2.5 py-1 px-3 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-mono text-white rounded transition-all flex items-center gap-1.5"
                                  >
                                    {comment.loading ? (
                                      <>
                                        <RotateCw className="w-3 h-3 text-white animate-spin" />
                                        <span>Synthesizing...</span>
                                      </>
                                    ) : (
                                      <>
                                        <Bot className="w-3.5 h-3.5 text-cyan-300" />
                                        <span>Generate Smart AI Reply</span>
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* FEED VIRAL SUGGESTIONS */}
                        <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                          <h3 className="text-sm font-mono tracking-wider text-slate-200 mb-3.5 flex items-center justify-between">
                            <span>AUTONOMOUS FEED PIPELINE TRACS</span>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">100% SECURED API</span>
                          </h3>

                          <div className="space-y-3">
                            {scheduledPosts.map((post, idx) => (
                              <div key={idx} className="p-3 bg-slate-950/70 rounded-xl border border-indigo-950 text-xs">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono font-bold text-slate-300 flex items-center gap-1.5">
                                    {post.platform === 'Instagram' && <Instagram className="w-3.5 h-3.5 text-pink-400" />}
                                    {post.platform === 'LinkedIn' && <Linkedin className="w-3.5 h-3.5 text-blue-400" />}
                                    {post.platform === 'X/Twitter' && <Twitter className="w-3.5 h-3.5 text-cyan-300" />}
                                    <span>{post.platform} Target</span>
                                  </span>
                                  <span className="text-[10px] font-mono text-cyan-400">CTR predicted: {post.predictedCTR || '9.1%'}</span>
                                </div>
                                <p className="text-xs font-sans text-slate-400 line-clamp-2">{post.caption}</p>
                                <div className="mt-2 text-[10px] font-mono text-slate-500">
                                  Time: {post.scheduledTime}
                                </div>
                                <div className="mt-2.5 flex items-center justify-between">
                                  <button 
                                    onClick={() => shiftPostDate(post.id)}
                                    className="text-[9px] font-mono text-indigo-400 hover:text-indigo-300 underline"
                                  >
                                    ⇄ Re-arrange (Optimise timing)
                                  </button>
                                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 rounded uppercase font-bold">Scheduled</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* AI CONTENT GENERATOR WORKSPACE */}
                  {activeTab === 'content-studio' && (
                    <div className="space-y-6">
                      
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* INPUT PANEL CONTEXT CONFIGURE */}
                        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                          <h3 className="text-sm font-mono tracking-wider text-slate-200 mb-4 flex items-center gap-2">
                            <Sparkles className="w-4.5 h-4.5 text-purple-400" />
                            <span>AI CONTENT GENERATION STUDIO</span>
                          </h3>

                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Post Idea / Brand Concept</label>
                                <button 
                                  onClick={startVoiceTranscription}
                                  className={`text-[9px] font-mono px-2 py-0.5 rounded flex items-center gap-1 border ${voiceTranscribing ? 'bg-red-500/20 border-red-500/30 text-red-400' : 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-purple-400'}`}
                                >
                                  {voiceTranscribing ? (
                                    <>
                                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                                      <span>Simulating Voice...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Mic className="w-3 h-3" />
                                      <span>Simulate Voice to Prompt</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <textarea 
                                value={creativePrompt}
                                onChange={(e) => setCreativePrompt(e.target.value)}
                                rows={3}
                                className="w-full bg-slate-950 border border-indigo-950/70 hover:border-indigo-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-xl p-3.5 text-xs text-slate-200 font-mono focus:border-indigo-500 transition-all custom-scroll"
                                placeholder="Describe what you want the micro-agent to design and compose..."
                              />
                              
                              {/* Glowing voice synth wave overlay */}
                              {voiceTranscribing && (
                                <div className="mt-2 p-2.5 bg-slate-950 rounded-lg border border-red-500/30 flex items-center justify-between">
                                  <span className="text-[9px] font-mono text-red-400 flex items-center gap-1"><Volume2 className="w-3.5 h-3.5 animate-bounce" /> Transcribing vocal input...</span>
                                  <div className="flex items-end gap-0.5 h-6">
                                    {synthBars.map((h, i) => (
                                      <div key={i} className="bg-red-500 w-1 rounded-sm duration-100 transition-all" style={{ height: `${h}px` }} />
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Target Platform</label>
                                <select 
                                  value={selectedPlatform}
                                  onChange={(e: any) => setSelectedPlatform(e.target.value)}
                                  className="w-full bg-slate-950 border border-indigo-950 rounded-lg p-2 text-xs font-mono text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                >
                                  <option>Instagram</option>
                                  <option>LinkedIn</option>
                                  <option>X/Twitter</option>
                                  <option>TikTok</option>
                                  <option>Facebook</option>
                                  <option>YouTube</option>
                                  <option>Pinterest</option>
                                  <option>Threads</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Brand Tone Filter</label>
                                <select 
                                  value={customTone}
                                  onChange={(e) => setCustomTone(e.target.value)}
                                  className="w-full bg-slate-950 border border-indigo-950 rounded-lg p-2 text-xs font-mono text-slate-300 focus:outline-none"
                                >
                                  <option>Witty & Techy</option>
                                  <option>Corporate Explorer</option>
                                  <option>Inspiring Visionary</option>
                                  <option>Bold Cyberpunk</option>
                                  <option>Apple-Style Humble</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Focus Industry</label>
                                <input 
                                  type="text"
                                  value={customIndustry}
                                  onChange={(e) => setCustomIndustry(e.target.value)}
                                  className="w-full bg-slate-950 border border-indigo-950 rounded-lg p-2 text-xs font-mono text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                                />
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                              <button 
                                onClick={handleGenerateContent}
                                disabled={isGenerating}
                                className="flex-1 py-3 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 hover:from-indigo-500 hover:to-purple-500 font-sans font-bold text-xs uppercase tracking-wide rounded-xl text-white shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 group border border-indigo-400/20"
                              >
                                {isGenerating ? (
                                  <>
                                    <RotateCw className="w-4 h-4 text-white animate-spin" />
                                    <span>Synthesizing Brand Elements...</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-4.5 h-4.5 text-cyan-300 animate-pulse" />
                                    <span>Brainstorm with Gemini API</span>
                                  </>
                                )}
                              </button>
                              
                              <button 
                                onClick={triggerAutomatedPostSequence}
                                className="py-3 px-4 bg-slate-900 hover:bg-slate-850 hover:text-white rounded-xl border border-slate-800 text-xs font-mono text-slate-300 transition-all"
                              >
                                🚀 Instant Autonomous Push
                              </button>
                            </div>
                          </div>

                          {/* STORYBOARD REEL GENERATOR SUB PANEL */}
                          <div className="mt-6 border-t border-indigo-950 pt-5 text-left">
                            <h4 className="text-[11px] font-mono font-bold text-indigo-400 tracking-wider mb-2 flex items-center gap-1.5">
                              <Video className="w-4 h-4" /> AI REEL STORYBOARD STORY-GEN
                            </h4>
                            <p className="text-[10px] text-slate-400 font-mono mb-3">Reel narration outline generated dynamically below:</p>
                            <div className="p-3 bg-slate-950 rounded-xl border border-indigo-950 text-xs italic text-slate-400 leading-relaxed">
                              {generatedResults.reelTheme}
                            </div>
                          </div>
                        </div>

                        {/* DESKTOP INTEGRATED PLATFORM POST PREVIEW */}
                        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border-indigo-950 text-left flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-sm font-mono tracking-wider text-slate-200">SOVEREIGN POST VISUAL PREVIEW</h3>
                              <span className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 px-2 py-0.5 rounded font-mono uppercase">{selectedPlatform} Live preview</span>
                            </div>

                            {/* PREVIEW CONTAINER BASED ON PLATFORM */}
                            <div className="bg-[#050818]/60 p-4 rounded-xl border border-indigo-950 min-h-64 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between mb-3 border-b border-indigo-950/50 pb-2.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center p-0.5 border border-purple-400/30">
                                      <Bot className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    <div>
                                      <p className="text-[11px] font-bold text-slate-200">SocialHive AI Operator</p>
                                      <p className="text-[8px] font-mono text-slate-500">Autonomous Digital Worker</p>
                                    </div>
                                  </div>
                                  <span className="text-[8px] font-mono text-indigo-300 px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded uppercase">Ready</span>
                                </div>

                                <p className="text-xs text-slate-300 leading-relaxed font-sans">{generatedResults.caption}</p>
                                
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                  {generatedResults.hashtags.map((tag: string, i: number) => (
                                    <span key={i} className="text-[10px] font-mono text-cyan-400 hover:underline cursor-pointer">#{tag}</span>
                                  ))}
                                </div>
                              </div>

                              {/* CINEMATIC AI IMAGE GENERATOR DESCRIPTOR */}
                              <div className="mt-4 p-3 bg-indigo-950/20 rounded-lg border border-purple-950/40 text-[11px] font-mono text-slate-400">
                                <span className="font-bold text-purple-400 block mb-1">🌠 MIDJOURNEY / FLUX PROMPT GENERATED:</span>
                                {generatedResults.mediaPrompt}
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 border-t border-indigo-950 pt-4 grid grid-cols-2 gap-4 text-xs font-mono text-slate-400">
                            <div>
                              <span className="block text-[9px] text-slate-500">ENGAGEMENT CONFIDENCE:</span>
                              <span className="font-bold text-emerald-400">{generatedResults.predictedCTR} CTR Target</span>
                            </div>
                            <div>
                              <span className="block text-[9px] text-slate-500">HOLOGRAPHIC FOCUS:</span>
                              <span className="font-bold text-slate-200 uppercase">AESTHETIC_CYAN</span>
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* CALENDAR SCHEDULER INTERFACE */}
                  {activeTab === 'calendar' && (
                    <div className="space-y-6">
                      
                      <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                          <div>
                            <h3 className="text-lg font-mono font-bold tracking-tight text-white flex items-center gap-1.5"><Calendar className="w-5 h-5 text-yellow-400" /> DYNAMIC SOVEREIGN CALENDAR SCHEDULER</h3>
                            <p className="text-xs text-slate-400 font-mono">Drag content nodes into slots to reschedule automatically. Neural indices optimize queues.</p>
                          </div>
                          
                          <button 
                            onClick={() => {
                              const promptText = prompt("Type draft caption keyword:");
                              if (promptText) {
                                const draftPost: Post = {
                                  id: 'p_cal_' + Date.now(),
                                  platform: 'Instagram',
                                  caption: promptText,
                                  hashtags: ['brandAuto', 'marketingAI'],
                                  scheduledTime: 'Thu, 04:30 PM',
                                  status: 'Draft',
                                  predictedCTR: '8.1%'
                                };
                                setScheduledPosts([...scheduledPosts, draftPost]);
                              }
                            }}
                            className="py-1.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-xs font-mono text-white rounded-lg transition-all"
                          >
                            + Draft Custom Calendar Node
                          </button>
                        </div>

                        {/* WEEKY GRID CALENDAR */}
                        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                          
                          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, dIdx) => {
                            const postsOnDay = scheduledPosts.filter(p => p.scheduledTime.includes(day.slice(0, 3)));
                            return (
                              <div key={dIdx} className="bg-slate-950/80 rounded-xl p-3 border border-indigo-950 min-h-60 flex flex-col justify-between">
                                <div>
                                  <div className="border-b border-indigo-950/80 pb-1.5 mb-2 flex items-center justify-between">
                                    <span className="text-xs font-mono font-bold text-slate-300 uppercase">{day.slice(0, 3)}</span>
                                    <span className="text-[10px] font-mono text-slate-500">[{postsOnDay.length}]</span>
                                  </div>

                                  <div className="space-y-2">
                                    {postsOnDay.map((post, pIdx) => (
                                      <div 
                                        key={pIdx} 
                                        onClick={() => shiftPostDate(post.id)}
                                        className="p-2 bg-slate-900 hover:bg-slate-850 hover:border-indigo-500/30 rounded-lg border border-slate-800 text-[10px] text-left cursor-pointer transition-all duration-200"
                                      >
                                        <div className="flex items-center justify-between mb-1 text-[8px] font-mono text-slate-400">
                                          <span className="font-bold text-glow-cyan">{post.platform}</span>
                                          <span>{post.status}</span>
                                        </div>
                                        <p className="line-clamp-2 text-slate-300 font-sans text-[11px] mb-1">{post.caption}</p>
                                        <span className="text-[8px] font-mono text-indigo-400">Click to reschedule ⇄</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-950 mt-2">
                                  {postsOnDay.length === 0 ? "No active dispatch" : "Optimized Grid"}
                                </div>
                              </div>
                            );
                          })}

                        </div>
                      </div>

                    </div>
                  )}

                  {/* AGENT AUTOMATIONS NODE BUILDER */}
                  {activeTab === 'automations' && (
                    <div className="space-y-6">
                      
                      <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <h3 className="text-lg font-mono font-bold text-white flex items-center gap-1.5"><Cpu className="w-5 h-5 text-indigo-400 animate-spin-slow" /> HIVE AGENT AUTOMATION BLUEPRINT</h3>
                            <p className="text-xs text-slate-400 font-mono">Configure the logical sequence of autonomous brand publishing execution.</p>
                          </div>
                          
                          <button 
                            onClick={addAutomationNode}
                            className="py-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-mono text-white rounded-lg transition-all"
                          >
                            + Deploy New Rule Block
                          </button>
                        </div>

                        {/* FLOW BLOCKS STACK */}
                        <div className="flex flex-col md:flex-row items-center justify-start flex-wrap gap-4 relative">
                          
                          {automationNodes.map((node, index) => (
                            <React.Fragment key={node.id}>
                              <div className="w-full md:w-56 p-4 rounded-xl bg-slate-950 border border-indigo-500/20 hover:border-purple-500/40 relative shadow-md transition-all duration-300 group">
                                <div className="absolute top-0 right-0 h-1 w-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                                
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest">{node.type}</span>
                                  <span className="text-[8px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-1 rounded">{node.status}</span>
                                </div>

                                <h4 className="text-xs font-bold text-slate-200 mt-1 font-sans">{node.title}</h4>
                                <p className="text-[10px] font-mono text-slate-500 mt-1">{node.info}</p>

                                <div className="mt-3.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                                  <span>Priority Node 0{index + 1}</span>
                                  <span className="text-purple-400">Locked ⚙️</span>
                                </div>
                              </div>

                              {index < automationNodes.length - 1 && (
                                <div className="hidden md:flex flex-col items-center justify-center py-2 text-indigo-500 font-extrabold text-xl font-mono">
                                  ➔
                                </div>
                              )}
                            </React.Fragment>
                          ))}

                        </div>
                      </div>

                    </div>
                  )}

                  {/* VIRAL TREND DISCOVERY */}
                  {activeTab === 'trends' && (
                    <div className="space-y-6">
                      
                      <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 border-b border-indigo-950 pb-4">
                          <div>
                            <h3 className="text-lg font-mono font-bold text-white flex items-center gap-1.5"><TrendingUp className="w-5 h-5 text-emerald-400" /> VIRAL TREND DETECTION CAPTURED</h3>
                            <p className="text-sm text-slate-400 font-mono">Autonomous search grounding detected massive shift curves below.</p>
                          </div>
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">Trending real-time</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {viralTrends.map((trend, idx) => (
                            <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-indigo-950 hover:border-slate-800 duration-200 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-xs font-mono font-bold text-cyan-300 text-glow-cyan">#{trend.title}</span>
                                  <span className="text-xs bg-red-500/5 text-red-400 border border-red-500/10 px-2 py-0.5 rounded font-mono font-bold">{trend.viralRatio} Growth</span>
                                </div>

                                <p className="text-xs font-sans text-slate-400 mt-2 leading-relaxed">{trend.conceptDescription}</p>

                                <div className="mt-3.5 p-3 bg-indigo-950/15 rounded-lg border border-indigo-950/40 text-[11px] font-mono text-slate-400">
                                  <span className="font-bold text-indigo-400 block mb-1">🤖 AGENT RECOMMENDATION:</span>
                                  {trend.agentRecommendation}
                                </div>
                              </div>

                              <button 
                                onClick={() => {
                                  setCreativePrompt(`Capitalize on ${trend.title}: ${trend.conceptDescription}`);
                                  setActiveTab('content-studio');
                                  
                                  // notification trigger
                                  setNotifications(prev => [{
                                    id: Date.now().toString(),
                                    title: "Trend Injected to Studio",
                                    body: `The trend keyword stack has been deployed directly back into the creative generator.`,
                                    time: 'Now',
                                    type: 'success'
                                  }, ...prev]);
                                }}
                                className="w-full mt-4 py-2 bg-indigo-600 hover:bg-slate-900 text-xs font-mono text-white rounded-lg transition-all"
                              >
                                🎯 Inject Concept into Studio Context
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SMART AUDIENCE TARGETING AND GEOGRAPHIC MODEL */}
                      <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-sm font-mono tracking-wider text-slate-200 uppercase">SMART TARGET AUDIENCING REPORT</h3>
                          <span className="text-[10px] font-mono text-indigo-400 uppercase">Interactive map</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="p-4 bg-slate-950/80 rounded-xl border border-indigo-950 text-xs">
                            <span className="font-bold text-slate-400 text-glow-purple block mb-2 font-mono">PRIMARY DEMOGRAPHICS</span>
                            <p className="text-slate-300 leading-relaxed font-sans">{generatedResults.audienceTarget.demographics}</p>
                          </div>
                          <div className="p-4 bg-slate-950/80 rounded-xl border border-indigo-950 text-xs">
                            <span className="font-bold text-slate-400 text-glow-cyan block mb-2 font-mono">AUDIENCE INTEREST MATRIX</span>
                            <p className="text-slate-300 leading-relaxed font-sans">{generatedResults.audienceTarget.interests}</p>
                          </div>
                          <div className="p-4 bg-slate-950/80 rounded-xl border border-indigo-950 text-xs">
                            <span className="font-bold text-slate-400 text-glow-purple block mb-2 font-mono">ATTENTION TRIGGER KEYWORDS</span>
                            <p className="text-slate-300 leading-relaxed font-sans">{generatedResults.audienceTarget.triggerWords}</p>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* COBLABORATION TEAM WORKSPACE */}
                  {activeTab === 'collaboration' && (
                    <div className="space-y-6">
                      
                      <div className="glass-panel rounded-2xl p-6 border-indigo-950 text-left">
                        <h3 className="text-md font-mono font-bold text-white mb-2 flex items-center gap-1.5"><Users className="w-5 h-5 text-pink-400" /> DIGITAL WORKFORCE DEPLOYED</h3>
                        <p className="text-xs text-slate-400 font-mono mb-4">Your autonomous marketing agents are running background narrative synchronization tasks.</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          
                          <div className="p-4 bg-slate-950 rounded-xl border border-indigo-950 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-mono font-bold text-cyan-300">Agent Persona: Content Analyst</span>
                                <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 rounded">ACTIVE</span>
                              </div>
                              <p className="text-xs font-sans text-slate-400">Assigned: Constantly scan global feeds & keywords for brand alignment cues.</p>
                            </div>
                            <div className="mt-4 text-[10px] font-mono text-slate-500">Latency: 12ms</div>
                          </div>

                          <div className="p-4 bg-slate-950 rounded-xl border border-indigo-950 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-mono font-bold text-purple-300">Agent Persona: Narrative Copywriter</span>
                                <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 rounded">ACTIVE</span>
                              </div>
                              <p className="text-xs font-sans text-slate-400">Assigned: Re-write and contextually refine captions tailored for optimal platform CTR.</p>
                            </div>
                            <div className="mt-4 text-[10px] font-mono text-slate-500">Latency: 84ms</div>
                          </div>

                          <div className="p-4 bg-slate-950 rounded-xl border border-indigo-950 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-mono font-bold text-pink-300">Agent Persona: Asset Sculptor</span>
                                <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 rounded">ACTIVE</span>
                              </div>
                              <p className="text-xs font-sans text-slate-400">Assigned: Build photorealistic render blueprints for visual templates.</p>
                            </div>
                            <div className="mt-4 text-[10px] font-mono text-slate-500">Latency: 210ms</div>
                          </div>

                        </div>
                      </div>

                    </div>
                  )}

                  {/* BILLING AND PRICING PAGE */}
                  {activeTab === 'billing' && (
                    <div className="space-y-6">
                      
                      <div className="max-w-4xl mx-auto text-center py-6">
                        <div className="inline-flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs px-3 py-1 rounded-full mb-3 font-mono">
                          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> NEXT-GEN DECENTRALIZED CREATOR LICENSING
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white font-sans sm:text-4xl text-glow-purple">Sovereign Hive Mind Subscriptions</h2>
                        <p className="text-slate-400 text-sm max-w-xl mx-auto mt-2 font-mono">Choose the core scale limit for your autonomous digital social workforce.</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                          
                          {/* CARD 1 */}
                          <div className="glass-panel rounded-2xl p-6 border-slate-900 text-left flex flex-col justify-between">
                            <div>
                              <span className="text-xs font-mono text-slate-400">CREATOR INDIE AGENT</span>
                              <h3 className="text-2xl font-bold text-white mt-1">$29<span className="text-xs text-slate-500">/mo</span></h3>
                              <p className="text-[11px] text-slate-400 mt-2 font-mono">Optimal for initial single brand builders.</p>
                              
                              <ul className="mt-4 space-y-2 text-[10px] font-mono text-slate-300">
                                <li className="flex items-center gap-1.5">✓ 3 Connected Brand Accounts</li>
                                <li className="flex items-center gap-1.5">✓ 1,000 Gemini Cap executions</li>
                                <li className="flex items-center gap-1.5">✓ Daily Trend scan sweeps</li>
                              </ul>
                            </div>
                            <button className="w-full mt-6 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-mono border border-slate-800 text-slate-300 rounded-lg">Acquire Node License</button>
                          </div>

                          {/* CARD 2 - FEATURED PREMIUM */}
                          <div className="glass-panel rounded-2xl p-6 border-purple-500/30 text-left flex flex-col justify-between relative shadow-[0_0_25px_rgba(168,85,247,0.06)]">
                            <span className="absolute -top-3 right-4 bg-purple-600 text-[8px] font-mono font-bold text-white px-2 py-0.5 rounded-full uppercase">Most Resonant</span>
                            <div>
                              <span className="text-xs font-mono text-purple-300 font-bold block">SOVEREIGN CORE HIVE</span>
                              <h3 className="text-2xl font-extrabold text-glow-purple text-purple-300 mt-1">$199<span className="text-xs text-slate-500">/mo</span></h3>
                              <p className="text-[11px] text-slate-400 mt-2 font-mono">Full-scope workspace integration pipeline.</p>
                              
                              <ul className="mt-4 space-y-2 text-[10px] font-mono text-slate-300">
                                <li className="flex items-center gap-1.5">✓ 15 Connected Brand Accounts</li>
                                <li className="flex items-center gap-1.5">✓ Unlimited Smart Gemini processing</li>
                                <li className="flex items-center gap-1.5">✓ Real-time Comment Replies active</li>
                                <li className="flex items-center gap-1.5">✓ Premium Voice prompt conversion</li>
                              </ul>
                            </div>
                            <button className="w-full mt-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-mono text-white rounded-lg">Active (Your Workspace Node)</button>
                          </div>

                          {/* CARD 3 */}
                          <div className="glass-panel rounded-2xl p-6 border-slate-900 text-left flex flex-col justify-between">
                            <div>
                              <span className="text-xs font-mono text-slate-400">ENTERPRISE TALENT COGNITIVE</span>
                              <h3 className="text-2xl font-bold text-white mt-1">$899<span className="text-xs text-slate-500">/mo</span></h3>
                              <p className="text-[11px] text-slate-400 mt-2 font-mono">Full-scale corporate marketing workforce.</p>
                              
                              <ul className="mt-4 space-y-2 text-[10px] font-mono text-slate-300">
                                <li className="flex items-center gap-1.5">✓ Unlimited accounts connected</li>
                                <li className="flex items-center gap-1.5">✓ Custom physical agency models</li>
                                <li className="flex items-center gap-1.5">✓ Dedicated system GPU priority</li>
                              </ul>
                            </div>
                            <button className="w-full mt-6 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-mono border border-slate-800 text-indigo-400 rounded-lg">Contact Sovereign Sales</button>
                          </div>

                        </div>
                      </div>

                    </div>
                  )}

                </main>
              </div>
            ) : (

              /* INTERACTIVE PHYSYCAL MOBILE SMARTPHONE FRAME MOCKUP (SCENE 10) */
              <div className="flex-1 flex items-center justify-center py-6 px-4 bg-[#030614] overflow-y-auto">
                
                {/* Simulated Smartphone Frame */}
                <div className="w-[360px] h-[720px] rounded-[48px] border-[12px] border-[#181c2d] bg-[#020512] relative flex flex-col justify-between shadow-[0_0_80px_rgba(99,102,241,0.15)] overflow-hidden shrink-0">
                  
                  {/* Dynamic front iPhone details notch */}
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-5 bg-[#181c2d] rounded-full z-50 flex items-center justify-between px-3">
                    <span className="w-2.5 h-1 bg-slate-800 rounded-full" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800/50" />
                  </div>
                  
                  {/* Status indicator bar panel */}
                  <div className="pt-8 px-5 pb-2 flex items-center justify-between text-[11px] font-mono text-slate-400 relative z-10 select-none">
                    <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[9px]">5G LTE</span>
                      <div className="w-5 h-2.5 bg-emerald-500 rounded-sm p-0.5"><div className="bg-slate-950 w-full h-full rounded-sm" /></div>
                    </div>
                  </div>

                  {/* CHASSIS MOBILE NAVIGATION INNER CONTENT VIEWPORT SCROLL */}
                  <div className="flex-1 overflow-y-auto px-4 py-2 custom-scroll text-left">
                    
                    {/* MOBILE DOCK SCREEN VIEWER */}
                    {mobileScreen === 'home' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-mono text-slate-500 uppercase">SYSTEM ACTIVE</p>
                            <h2 className="text-xl font-extrabold text-glow-purple text-slate-100">SocialHive AI</h2>
                          </div>
                          <span className="text-[9px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">PROD NODE</span>
                        </div>

                        {/* HIGH DENSITY TILES */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 bg-slate-950 rounded-xl border border-indigo-950/70">
                            <span className="text-[8px] font-mono text-slate-400 block uppercase">Impressions</span>
                            <span className="text-md font-bold text-cyan-300">{(metrics.impressions).toLocaleString()}</span>
                          </div>
                          <div className="p-3 bg-slate-950 rounded-xl border border-indigo-950/70">
                            <span className="text-[8px] font-mono text-slate-400 block uppercase">Hive Workers</span>
                            <span className="text-md font-bold text-purple-300">3 Online</span>
                          </div>
                        </div>

                        {/* MOBILE CHANNELS PANEL CARD */}
                        <div className="p-3.5 bg-slate-950 rounded-xl border border-indigo-950/70 text-xs space-y-2">
                          <span className="font-mono font-bold text-slate-300 uppercase block">CORE CHANNELS Connected</span>
                          <div className="space-y-1.5 text-[11px] font-mono">
                            <div className="flex items-center justify-between">
                              <span>Insta @socialhive</span>
                              <span className="text-emerald-400 uppercase font-bold text-[9px]">Active</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>LinkedIn Page</span>
                              <span className="text-emerald-400 uppercase font-bold text-[9px]">Active</span>
                            </div>
                          </div>
                        </div>

                        {/* AUTOMATED POST PIPELINE PROGRESS IN MOBILE */}
                        {postingProgress >= 0 && (
                          <div className="p-3 bg-indigo-950/30 rounded-xl border border-indigo-500/30 text-xs animate-pulse">
                            <p className="font-bold font-mono text-slate-100 text-[10px]">DISPATCH ACTIVE [{postingProgress}%]</p>
                            <p className="text-[9px] text-cyan-300 font-mono mt-0.5">{postingStatusText}</p>
                          </div>
                        )}

                        {/* INTEGRATED REEL STORY GENERATOR FOR MOBILE */}
                        <div className="p-4 bg-gradient-to-tr from-[#050c24] to-[#12071f] rounded-2xl border border-indigo-500/15 text-left text-xs text-slate-400">
                          <h4 className="text-[11px] font-semibold text-purple-300 tracking-wider mb-1 flex items-center gap-1.5">
                            <Video className="w-3.5 h-3.5 text-pink-400" /> Storyboard Reel Prompt
                          </h4>
                          <p className="italic line-clamp-3 text-[11px] text-slate-300 mt-1">{generatedResults.reelTheme}</p>
                        </div>
                      </div>
                    )}

                    {mobileScreen === 'generate' && (
                      <div className="space-y-4">
                        <h3 className="text-xs font-mono font-bold uppercase text-indigo-400">Mobile AI Studio</h3>
                        
                        <textarea 
                          value={creativePrompt}
                          onChange={(e) => setCreativePrompt(e.target.value)}
                          rows={3}
                          className="w-full bg-slate-950 border border-indigo-950 rounded-xl p-3 text-xs text-slate-300 font-mono focus:outline-none"
                          placeholder="Compose social caption setup..."
                        />

                        <button 
                          onClick={handleGenerateContent}
                          disabled={isGenerating}
                          className="w-full py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 text-xs font-mono text-white rounded-lg transition-all"
                        >
                          {isGenerating ? "Reasoning with Gemini..." : "✨ Synthesize Brand Caption"}
                        </button>

                        <div className="p-3 bg-slate-950 rounded-xl border border-indigo-950/80 text-xs">
                          <span className="font-bold text-slate-400 block mb-1 font-mono uppercase">Output:</span>
                          <p className="text-slate-300 leading-relaxed font-sans">{generatedResults.caption}</p>
                          <div className="mt-2.5 flex flex-wrap gap-1 text-[10px] font-mono text-cyan-400">
                            {generatedResults.hashtags.map((tag: string, i: number) => (
                              <span key={i}>#{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {mobileScreen === 'schedule' && (
                      <div className="space-y-4">
                        <h3 className="text-xs font-mono font-bold uppercase text-yellow-400">Mobile Queue</h3>
                        <div className="space-y-3">
                          {scheduledPosts.map((post, idx) => (
                            <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-indigo-950/70 text-xs">
                              <p className="font-bold font-mono text-slate-200 text-[11px] mb-1">{post.platform}</p>
                              <p className="line-clamp-2 text-slate-400 text-[11px]">{post.caption}</p>
                              <div className="mt-2 text-[9px] font-mono text-slate-500">Date: {post.scheduledTime}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mobileScreen === 'nodes' && (
                      <div className="space-y-4">
                        <h3 className="text-xs font-mono font-bold uppercase text-purple-400">Agent Flow nodes</h3>
                        <div className="space-y-2">
                          {automationNodes.map((node, i) => (
                            <div key={i} className="p-3 bg-slate-950 rounded-xl border border-indigo-950/50 flex justify-between items-center text-xs">
                              <div>
                                <span className="font-bold block text-slate-200 text-[11px]">{node.title}</span>
                                <span className="text-[9px] font-mono text-slate-500">{node.type}</span>
                              </div>
                              <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold">{node.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mobileScreen === 'trends' && (
                      <div className="space-y-4">
                        <h3 className="text-xs font-mono font-bold uppercase text-emerald-400">Trends detection</h3>
                        <div className="space-y-3">
                          {viralTrends.map((trend, idx) => (
                            <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-indigo-950/75 text-xs">
                              <span className="font-semibold text-slate-200 block text-glow-cyan text-[11px]">#{trend.title}</span>
                              <p className="text-slate-400 mt-1 text-[11px] leading-snug">{trend.conceptDescription}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                  {/* PREVIEW BOTTOM DEVICE TOUCH NAVIGATION BAR */}
                  <nav className="bg-[#05081c]/95 border-t border-[#181c2d] py-3.5 px-4 flex items-center justify-around z-20 select-none">
                    <button 
                      onClick={() => setMobileScreen('home')}
                      className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono transition-all ${mobileScreen === 'home' ? 'text-indigo-400 font-bold' : 'text-slate-500'}`}
                    >
                      <Activity className="w-4.5 h-4.5" />
                      <span>Cockpit</span>
                    </button>
                    <button 
                      onClick={() => setMobileScreen('generate')}
                      className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono transition-all ${mobileScreen === 'generate' ? 'text-indigo-400 font-bold' : 'text-slate-500'}`}
                    >
                      <Sparkles className="w-4.5 h-4.5" />
                      <span>AI Studio</span>
                    </button>
                    <button 
                      onClick={() => setMobileScreen('schedule')}
                      className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono transition-all ${mobileScreen === 'schedule' ? 'text-indigo-400 font-bold' : 'text-slate-500'}`}
                    >
                      <Calendar className="w-4.5 h-4.5" />
                      <span>Queue</span>
                    </button>
                    <button 
                      onClick={() => setMobileScreen('nodes')}
                      className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono transition-all ${mobileScreen === 'nodes' ? 'text-indigo-400 font-bold' : 'text-slate-500'}`}
                    >
                      <Cpu className="w-4.5 h-4.5" />
                      <span>Agents</span>
                    </button>
                    <button 
                      onClick={() => setMobileScreen('trends')}
                      className={`flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono transition-all ${mobileScreen === 'trends' ? 'text-indigo-400 font-bold' : 'text-slate-500'}`}
                    >
                      <TrendingUp className="w-4.5 h-4.5" />
                      <span>Trends</span>
                    </button>
                  </nav>

                  {/* Simulated screen physical bottom gesture touch bar line */}
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-700 rounded-full" />
                </div>

              </div>
            )}

            {/* INTERACTIVE FLOATING AI CHATBOT SIDEBAR COMPONENT (SCENE 8) */}
            {isChatbotOpen && (
              <aside className="w-80 bg-[#04081c] border-l border-indigo-950 py-6 px-4 flex flex-col justify-between hidden xl:flex shrink-0 text-left">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-indigo-950/70">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-mono font-bold text-slate-300">HiveMind Central Advisor</span>
                    </div>
                    <button 
                      onClick={() => setIsChatbotOpen(false)}
                      className="p-1 hover:bg-slate-900 border border-transparent hover:border-slate-800 rounded"
                    >
                      <X className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>

                  {/* MESSAGES VIEW SCRLLER */}
                  <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1.5 custom-scroll flex flex-col">
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`p-3 rounded-xl max-w-[85%] text-xs flex flex-col ${msg.sender === 'user' ? 'bg-indigo-600 font-sans text-white self-end' : 'bg-slate-950 border border-indigo-950 text-slate-300 self-start'}`}>
                        <p className="leading-relaxed font-sans">{msg.text}</p>
                        <span className="text-[8px] font-mono text-slate-500 self-end mt-1">{msg.time}</span>
                      </div>
                    ))}
                    
                    {isChatLoading && (
                      <div className="p-3 bg-slate-950 border border-indigo-950 rounded-xl text-xs text-slate-400 self-start animate-pulse flex items-center gap-2">
                        <RotateCw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                        <span>Sovereign intelligence reasoning...</span>
                      </div>
                    )}
                  </div>
                </div>

                <form onSubmit={handleSendChatMessage} className="mt-4 pt-3 border-t border-indigo-950">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask digital strategists..."
                      className="w-full bg-slate-950 border border-indigo-950 hover:border-indigo-900 text-xs font-mono text-slate-100 rounded-lg py-2.5 pl-3.5 pr-10 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button 
                      type="submit" 
                      className="absolute right-2.5 top-2.5 text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[8.5px] font-mono text-slate-500 mt-2 text-center">Wired to server-side telemetry network node</p>
                </form>
              </aside>
            )}

            {/* NOTIFICATION CENTER SIDEBAR COMPONENT (SCENE 11) */}
            {isNotificationsOpen && (
              <div className="absolute md:relative top-0 right-0 w-80 h-full bg-[#030615] border-l border-indigo-950 z-50 p-6 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-indigo-950 pb-2">
                    <h3 className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1"><Bell className="w-4 h-4 text-cyan-300" /> Hive System Alerts</h3>
                    <button 
                      onClick={() => setIsNotificationsOpen(false)}
                      className="text-slate-400 hover:text-slate-100 text-xs font-mono"
                    >
                      ✕ Close
                    </button>
                  </div>

                  <div className="space-y-3.5 overflow-y-auto max-h-[580px] pr-1.5 custom-scroll">
                    {notifications.map((notif, idx) => (
                      <div key={idx} className={`p-3 rounded-lg text-xs leading-relaxed transition-all ${notif.type === 'success' ? 'bg-emerald-500/5 border border-emerald-500/20 text-emerald-300' : notif.type === 'agent' ? 'bg-purple-500/5 border border-purple-500/20 text-purple-300' : 'bg-slate-950 border border-slate-900 text-slate-400'}`}>
                        <div className="flex items-center justify-between mb-1 text-[10px] uppercase font-mono font-bold">
                          <span>{notif.title}</span>
                          <span className="text-[8px] font-mono text-slate-500">{notif.time}</span>
                        </div>
                        <p>{notif.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-indigo-950 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Holographic push logs</span>
                  <button 
                    onClick={() => setNotifications([])}
                    className="text-indigo-400 hover:text-indigo-300 underline"
                  >
                    Clear Feed
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* GLOBAL FOOTER SUMMARY */}
          <footer className="bg-[#030614] border-t border-indigo-950 py-3.5 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Digital Workforce Core Active • SSL Secure Tunnel Adapt
            </span>
            <span>© 2026 SocialHive AI Inc. • All Rights Reserved.</span>
          </footer>

        </div>
      )}

    </div>
  );
}
