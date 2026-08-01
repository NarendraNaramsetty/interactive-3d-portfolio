import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import { 
  Sparkles, 
  Mic, 
  CheckCircle2, 
  Bot, 
  FileText, 
  BarChart3, 
  ArrowRight, 
  UserCheck,
  Cpu,
  Database,
  Server,
  Award,
  Zap,
  Code2,
  FileCheck,
  TrendingUp,
  History,
  Terminal,
  Target,
  ShieldCheck,
  MessageSquare,
  Moon,
  Bell,
  Play,
  LayoutDashboard
} from 'lucide-react';
import { usePortfolioStore } from '../../store/usePortfolioStore';

// Interactive Dashboard UI rendered directly onto the 3D Monitor Screen
// Modeled accurately after the real PrepAI platform (Screenshot 1)
const ScreenDashboard = () => {
  const [typedText, setTypedText] = useState('');
  const fullQuestion = 'Explain JWT Authentication & Token Security.';

  useEffect(() => {
    let timeout;
    if (typedText.length < fullQuestion.length) {
      timeout = setTimeout(() => {
        setTypedText(fullQuestion.slice(0, typedText.length + 1));
      }, 75);
    } else {
      timeout = setTimeout(() => {
        setTypedText('');
      }, 4500);
    }
    return () => clearTimeout(timeout);
  }, [typedText]);

  return (
    <div className="w-[540px] h-[350px] bg-slate-950 text-white font-outfit p-3.5 rounded-xl shadow-2xl flex flex-col justify-between select-none border border-slate-800/90 overflow-hidden relative">
      {/* Top Navbar matching PrepAI Platform */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-400 font-mono font-bold text-xs">
            {`{}`}
          </div>
          <div>
            <span className="text-xs font-bold text-slate-100 tracking-wide font-outfit">PrepAI</span>
            <span className="text-[9px] text-slate-400 font-normal ml-2 hidden sm:inline">
              Welcome back! Practice makes perfect.
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
            <Moon className="w-2.5 h-2.5" />
          </div>
          <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
            <Bell className="w-2.5 h-2.5" />
          </div>
          <div className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-bold flex items-center space-x-1 shadow-sm">
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Start Session</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Hero Header */}
      <div className="my-1.5 bg-slate-900/60 border border-slate-800/80 rounded-lg p-2.5 flex items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-100 flex items-center space-x-1">
            <span>Welcome, Narendra Naramsetty</span>
          </h4>
          <p className="text-[9.5px] text-slate-400 mt-0.5 leading-snug">
            Monitor progress, benchmark ATS keywords, and manage technical readiness.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 shrink-0">
          <span className="text-[9px] font-medium bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded">
            Upload Resume
          </span>
          <span className="text-[9px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded shadow">
            + New Session
          </span>
        </div>
      </div>

      {/* Metric Cards Row (Matching Screenshot 1 Stats) */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-lg p-1.5 text-center">
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Mocks Done</span>
          <span className="text-sm font-bold text-purple-400">12</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-lg p-1.5 text-center">
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Avg Readiness</span>
          <span className="text-sm font-bold text-teal-400">85%</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-lg p-1.5 text-center">
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Technical</span>
          <span className="text-sm font-bold text-indigo-400">92%</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-lg p-1.5 text-center">
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">ATS Match</span>
          <span className="text-sm font-bold text-emerald-400">88%</span>
        </div>
      </div>

      {/* Live Active Interview Lab Simulation Panel */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-2.5 mt-1.5 flex flex-col justify-between shadow-inner">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center space-x-1.5">
            <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/60 flex items-center space-x-1">
              <Mic className="w-2.5 h-2.5 text-indigo-400 animate-pulse" />
              <span>Interview Lab • Question 3/10</span>
            </span>
            <span className="text-[9px] text-emerald-400 font-mono bg-emerald-950/60 border border-emerald-800/40 px-1.5 py-0.5 rounded">
              Speech Sandbox Active
            </span>
          </div>
          <span className="text-[9px] text-slate-400 font-mono">ATS Benchmark: High</span>
        </div>

        <div className="min-h-[32px] my-1">
          <h4 className="text-xs font-semibold text-slate-100 leading-snug font-outfit">
            "{typedText}"
            <span className="inline-block w-1.5 h-3.5 bg-indigo-400 ml-1 translate-y-0.5 animate-pulse" />
          </h4>
        </div>

        {/* Live Speech-to-Text Audio Waveform Bar */}
        <div className="flex items-center justify-between bg-slate-950/90 border border-slate-800/80 rounded-lg px-2.5 py-1.5 mt-1">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center animate-pulse">
              <Mic className="w-3 h-3" />
            </div>
            <span className="text-[10px] font-mono text-slate-300">Live Speech Recording...</span>
          </div>

          <div className="flex items-center space-x-1 h-4 px-1">
            <span className="w-1 bg-indigo-400 rounded-full animate-pulse h-2.5" style={{ animationDuration: '0.6s' }} />
            <span className="w-1 bg-teal-400 rounded-full animate-pulse h-4" style={{ animationDuration: '0.4s' }} />
            <span className="w-1 bg-emerald-400 rounded-full animate-pulse h-2" style={{ animationDuration: '0.7s' }} />
            <span className="w-1 bg-indigo-400 rounded-full animate-pulse h-3.5" style={{ animationDuration: '0.5s' }} />
            <span className="w-1 bg-amber-400 rounded-full animate-pulse h-2" style={{ animationDuration: '0.8s' }} />
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-[9.5px] font-bold text-amber-400">Score: 88%</span>
            <ArrowRight className="w-3 h-3 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Footer Info Bar */}
      <div className="flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[9.5px] text-slate-400 font-mono">
        <span className="flex items-center space-x-1">
          <LayoutDashboard className="w-3 h-3 text-indigo-400" />
          <span>PrepAI Engine • Deployed Vercel App</span>
        </span>
        <span className="flex items-center space-x-1 text-teal-400 font-semibold">
          <Sparkles className="w-3 h-3" />
          <span>Generative AI Active</span>
        </span>
      </div>
    </div>
  );
};

// Soft Ambient Particle Field around the 3D Scene
const ParticleField = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4
      ],
      color: Math.random() > 0.5 ? '#6366F1' : (Math.random() > 0.5 ? '#14B8A6' : '#A855F7'),
      size: Math.random() * 0.05 + 0.03
    }));
  }, []);

  return (
    <group>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
};

export const LaptopScene = () => {
  const laptopGroupRef = useRef();
  const scrollPercent = usePortfolioStore((state) => state.scrollPercent);
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      const tablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsTablet(tablet);

      if (mobile) {
        setScale(0.38);
      } else if (tablet) {
        setScale(0.72);
      } else {
        setScale(1.0);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Subtle floating motion for laptop centerpiece
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (laptopGroupRef.current) {
      laptopGroupRef.current.position.y = Math.sin(t * 0.6) * 0.08 - 0.2;
      laptopGroupRef.current.rotation.y = Math.sin(t * 0.15) * 0.12 + scrollPercent * 0.01;
      laptopGroupRef.current.rotation.x = scrollPercent * 0.004;
    }
  });

  return (
    <group scale={scale} position={[0, 0, 0]}>
      {/* Lighting Setup */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 10, 5]} intensity={1.5} color="#6366F1" />
      <directionalLight position={[-8, -5, -4]} intensity={0.7} color="#A855F7" />
      <pointLight position={[0, 2, 2]} intensity={1.2} color="#14B8A6" distance={6} />

      {/* Background Soft Particles */}
      <ParticleField />

      {/* Main 3D Laptop Centerpiece */}
      <group ref={laptopGroupRef} position={[0, -0.2, 0]}>
        {/* LAPTOP BASE CHASSIS */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[3.4, 0.08, 2.3]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.85} />
        </mesh>

        {/* LAPTOP BASE GLOW EDGE */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[3.42, 0.09, 2.32]} />
          <meshBasicMaterial color="#6366F1" wireframe transparent opacity={0.25} />
        </mesh>

        {/* KEYBOARD AREA */}
        <mesh position={[0, -0.01, 0.15]}>
          <boxGeometry args={[3.0, 0.01, 1.1]} />
          <meshStandardMaterial color="#020617" roughness={0.6} />
        </mesh>

        {/* TRACKPAD */}
        <mesh position={[0, -0.005, 0.85]}>
          <boxGeometry args={[0.9, 0.005, 0.55]} />
          <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.5} />
        </mesh>

        {/* HINGE & SCREEN LID */}
        <group position={[0, 0.04, -1.1]} rotation={[-0.15, 0, 0]}>
          {/* Hinge */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 3.0, 16]} />
            <meshStandardMaterial color="#020617" metalness={0.9} />
          </mesh>

          {/* Screen Outer Lid Back */}
          <mesh position={[0, 1.15, -0.02]}>
            <boxGeometry args={[3.4, 2.3, 0.05]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.85} />
          </mesh>

          {/* Screen Bezel Glow Border */}
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[3.42, 2.32, 0.06]} />
            <meshBasicMaterial color="#14B8A6" wireframe transparent opacity={0.2} />
          </mesh>

          {/* Active Screen Base Surface */}
          <mesh position={[0, 1.15, 0.01]}>
            <planeGeometry args={[3.2, 2.1]} />
            <meshStandardMaterial 
              color="#020617" 
              emissive="#6366F1" 
              emissiveIntensity={0.15} 
              roughness={0.1}
            />
          </mesh>

          {/* Embedded HTML Interactive Screen UI */}
          <Html 
            transform 
            distanceFactor={3.15} 
            position={[0, 1.15, 0.02]} 
            rotation={[0, 0, 0]}
          >
            <ScreenDashboard />
          </Html>
        </group>
      </group>

      {/* Project Explanation Floating 3D Cards around Laptop (Desktop & Tablet) */}
      {!isMobile && (
        <>
          {/* Card 1: ATS Resume Matcher (Top Left) */}
      <Float speed={1.8} rotationIntensity={0.1} floatIntensity={0.4}>
        <Html 
          position={isTablet ? [-2.9, 1.6, 0.4] : [-3.35, 1.65, 0.4]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-indigo-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-indigo-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0 group-hover:scale-110 transition-transform">
                <FileCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-indigo-600 tracking-wide uppercase bg-indigo-50 px-1.5 py-0.5 rounded">01. ATS MATCHING</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">Resume & ATS Optimizer</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Automated resume parser, keyword matching & ATS readiness score audit.
            </p>
            <div className="flex flex-wrap gap-1">
              {['ATS Audit', 'Keyword Sync', 'PDF Parser'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-indigo-50/80 border border-indigo-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-indigo-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Card 2: Interactive Interview Lab (Top Right) */}
      <Float speed={2.2} rotationIntensity={0.12} floatIntensity={0.5}>
        <Html 
          position={isTablet ? [2.9, 1.6, 0.3] : [3.35, 1.65, 0.3]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-teal-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-teal-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-teal-50 text-teal-600 shrink-0 group-hover:scale-110 transition-transform">
                <Mic className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-600" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-teal-700 tracking-wide uppercase bg-teal-50 px-1.5 py-0.5 rounded">02. MOCK LAB</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">Speaking Interview Lab</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Practice speaking rounds with speech-to-text pronunciation insights.
            </p>
            <div className="flex flex-wrap gap-1">
              {['Voice Mocks', 'Speech-to-Text', 'AI Prompts'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-teal-50/80 border border-teal-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-teal-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Card 3: AI Coding Sandbox (Middle Left) */}
      <Float speed={2.0} rotationIntensity={0.1} floatIntensity={0.4}>
        <Html 
          position={isTablet ? [-3.0, 0.0, 0.6] : [-3.45, 0.0, 0.7]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-purple-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-purple-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-purple-50 text-purple-600 shrink-0 group-hover:scale-110 transition-transform">
                <Code2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-purple-700 tracking-wide uppercase bg-purple-50 px-1.5 py-0.5 rounded">03. CODING SANDBOX</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">Live Code Sandbox</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Solve technical problems with live code execution & structured hints.
            </p>
            <div className="flex flex-wrap gap-1">
              {['Code Solver', 'DSA Drills', 'Live Sandbox'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-purple-50/80 border border-purple-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-purple-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Card 4: 24/7 AI Coach Chat (Middle Right) */}
      <Float speed={1.7} rotationIntensity={0.08} floatIntensity={0.35}>
        <Html 
          position={isTablet ? [3.0, 0.0, 0.5] : [3.45, 0.0, 0.6]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-rose-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-rose-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-rose-50 text-rose-600 shrink-0 relative group-hover:scale-110 transition-transform">
                <Bot className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-rose-600" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-rose-700 tracking-wide uppercase bg-rose-50 px-1.5 py-0.5 rounded">04. AI COACH</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">24/7 AI Coach Chat</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Conversational AI assistant delivering real-time interview advice.
            </p>
            <div className="flex flex-wrap gap-1">
              {['AI Coach', '24/7 Guidance', 'Live Q&A'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-rose-50/80 border border-rose-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-rose-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Card 5: Readiness Track & Progress (Bottom Left) */}
      <Float speed={1.9} rotationIntensity={0.1} floatIntensity={0.4}>
        <Html 
          position={isTablet ? [-2.9, -1.5, 0.7] : [-3.35, -1.65, 0.9]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-emerald-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-emerald-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-emerald-700 tracking-wide uppercase bg-emerald-50 px-1.5 py-0.5 rounded">05. PROGRESS</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">Readiness & Skill Track</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Track readiness scores (0-100%), skill radar & milestone progress.
            </p>
            <div className="flex flex-wrap gap-1">
              {['Readiness %', 'Radar Track', 'Checklists'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-emerald-50/80 border border-emerald-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-emerald-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>

      {/* Card 6: Mock History & Audit Logs (Bottom Right) */}
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.3}>
        <Html 
          position={isTablet ? [2.9, -1.5, 0.6] : [3.35, -1.65, 0.8]} 
          distanceFactor={isTablet ? 4.1 : 3.65} 
          center
        >
          <div className="bg-white/95 backdrop-blur-md border border-amber-100 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-xl min-w-[150px] sm:min-w-[200px] max-w-[220px] select-none hover:border-amber-300 transition-colors duration-200 group">
            <div className="flex items-center space-x-2 mb-1.5">
              <div className="p-1.5 sm:p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0 group-hover:scale-110 transition-transform">
                <History className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </div>
              <div>
                <span className="text-[7.5px] sm:text-[9.5px] font-mono font-bold text-amber-700 tracking-wide uppercase bg-amber-50 px-1.5 py-0.5 rounded">06. HISTORY</span>
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 font-outfit leading-tight mt-0.5">Mock History & Logs</h5>
              </div>
            </div>
            <p className="text-[8.5px] sm:text-[10.5px] text-zinc-600 font-outfit leading-snug mb-2">
              Review past mock audio sessions, scorecards & candidate analytics.
            </p>
            <div className="flex flex-wrap gap-1">
              {['Mock History', 'Scorecards', 'Audit Logs'].map((tech) => (
                <span key={tech} className="px-1.5 py-0.5 rounded bg-amber-50/80 border border-amber-200/60 text-[8px] sm:text-[9.5px] font-mono font-medium text-amber-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </Float>
        </>
      )}
    </group>
  );
};

export default LaptopScene;
