import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, Github, Linkedin, Mail, ArrowUpRight, Award, Brain, ShieldCheck } from 'lucide-react';
import { PROJECTS_DATA, EXPERIENCE_DATA } from '../data';
import { HeroFluidMesh } from './HeroFluidMesh';

export function HeroSection() {
  const [istTime, setIstTime] = useState('');

  // Live India Standard Time Clock
  useEffect(() => {
    const updateISTTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      const formatted = new Intl.DateTimeFormat('en-US', options).format(new Date());
      setIstTime(formatted);
    };
    updateISTTime();
    const interval = setInterval(updateISTTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  // Mouse Coordinates for kinetic 3D parallax on the floating cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for fluid easing
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  // Map to range (parallax offsets)
  const floatX1 = useTransform(springX, [-0.5, 0.5], [-25, 25]);
  const floatY1 = useTransform(springY, [-0.5, 0.5], [-25, 25]);

  const floatX2 = useTransform(springX, [-0.5, 0.5], [30, -30]);
  const floatY2 = useTransform(springY, [-0.5, 0.5], [30, -30]);

  const floatX3 = useTransform(springX, [-0.5, 0.5], [-40, 40]);
  const floatY3 = useTransform(springY, [-0.5, 0.5], [40, -40]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { width, height, left, top } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5; // -0.5 to 0.5
    const y = (event.clientY - top) / height - 0.5; // -0.5 to 0.5
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-between pt-24 pb-12 px-6 overflow-hidden md:px-0"
      id="hero-wrapper"
    >
      {/* Custom React Three Fiber Fluid Mesh Background */}
      <HeroFluidMesh />

      {/* Dynamic top Pill Nav */}
      <div className="w-full max-w-5xl flex items-center justify-between py-4 select-none z-30" id="hero-navbar">
        <div className="flex items-center gap-2 font-mono text-[10px]/normal text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block animate-ping" />
          <span>🇮🇳 IND {istTime ? `• ${istTime} IST` : ''}</span>
        </div>
        
        <div className="flex items-center gap-2.5">
          <img
            src="https://res.cloudinary.com/dodhvvewu/image/upload/v1768406215/31bf4861-6535-4127-b55d-b6be23cc4749_xxzvff.jpg"
            alt="Sourish Dey Top Profile Picture"
            referrerPolicy="no-referrer"
            className="w-7 h-7 md:w-8 md:h-8 rounded-full object-cover border border-[#8c7a65]/50 shadow-xs shrink-0"
          />
          <h1 className="font-serif text-base md:text-xl tracking-widest text-[#1e293b] font-bold">
            SOURISH DEY
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-800 inline-block animate-breathe" />
          <span className="font-display text-[10px] uppercase tracking-widest font-semibold text-slate-700">
            CSE KIIT 2027
          </span>
        </div>
      </div>

      {/* Main Core Content Overlay */}
      <div className="flex-1 w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center z-10 my-auto">
        
        {/* Left Side: Editorial Typography & Persona */}
        <div className="md:col-span-7 flex flex-col justify-center text-left space-y-6 md:pr-4">
          
          {/* Subtle Tag */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <span className="h-[1px] w-6 bg-slate-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] font-semibold">
              Quant Finance &amp; Data Science Undergraduate
            </span>
          </motion.div>

          {/* Heading with layout pairing */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-slate-800 leading-[1.05] tracking-tight font-semibold"
          >
            Sensing <span className="font-display italic text-[#8c7a65] block sm:inline font-normal">Risk</span>
            <br />
            Configuring <span className="font-mono text-3xl sm:text-4xl md:text-5xl border border-slate-300 px-3 py-1 rounded-sm bg-slate-100/50 inline-block align-middle my-1 font-normal tracking-tighter">Alpha</span>
          </motion.h2>

          {/* Short description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm text-slate-500 max-w-lg leading-relaxed font-sans"
          >
            Hi, I&apos;m Sourish Dey, an engineer deploying random matrices, Black-Litterman posteriors, and federated learning protocols to build mathematically sound indicators and predictive systems.
          </motion.p>

          {/* Buttons Group */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#professional-summary"
              className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-display text-xs font-semibold shadow-md transition-all flex items-center gap-2 ring-1 ring-white/10"
              id="hero-btn-playground"
            >
              <span>View Core Background</span>
              <ArrowDownRight size={14} className="text-[#d8d8ce]" />
            </a>
            <a
              href="#projects-section"
              className="px-5 py-3 bg-[#f2efe9] hover:bg-[#eae6db] text-slate-800 rounded-full font-display text-xs font-semibold border border-slate-200/60 transition-all flex items-center gap-2"
              id="hero-btn-research"
            >
              <span>Explore Research</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* Circular Round Pills for Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-3 pt-6"
            id="social-icons-wrapper"
          >
            <a
              href="https://github.com/sourishdey2005"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all shadow-xs"
              title="GitHub"
              id="social-link-github"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/sourish-dey-20b170206"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all shadow-xs"
              title="LinkedIn"
              id="social-link-linkedin"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:sourish713321@gmail.com"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all shadow-xs"
              title="Email"
              id="social-link-email"
            >
              <Mail size={16} />
            </a>
          </motion.div>

        </div>

        {/* Right Side: Immersive, Kinetic 3D-feeling Floating Cards Wrapper */}
        <div className="md:col-span-5 h-[400px] w-full relative flex items-center justify-center pt-8 md:pt-0">
          
          {/* Centralized Glassmorphic Core Node representing Sourish's Portrait / AI Brain */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative w-48 h-48 rounded-full border border-slate-200/80 bg-slate-50 shadow-md flex items-center justify-center overflow-hidden ring-8 ring-slate-100/40 select-none cursor-pointer group"
          >
            <img
              src="https://res.cloudinary.com/dodhvvewu/image/upload/v1768406215/31bf4861-6535-4127-b55d-b6be23cc4749_xxzvff.jpg"
              alt="Sourish Dey"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[15%] group-hover:grayscale-0"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-75 group-hover:opacity-50 transition-opacity" />

            {/* Pulsing Mathematical wireframe nodes inside portrait */}
            <div className="absolute w-40 h-40 border border-dashed border-[#8d7e6c]/40 rounded-full animate-spin-slow pointer-events-none" />
            <div className="absolute w-32 h-32 border border-dashed border-[#8d7e6c]/30 rounded-full animate-spin-reverse pointer-events-none" />
            
            <div className="absolute bottom-4 z-10 text-center flex flex-col items-center">
              <span className="font-serif text-sm font-bold tracking-tight text-white drop-shadow-md">Sourish Dey</span>
              <span className="text-[7px] font-mono text-[#f2efe9] mt-0.5 uppercase tracking-widest block bg-[#8c7a65]/90 border border-[#8c7a65]/60 px-1.5 py-0.5 rounded shadow-xs">
                Quant Engine
              </span>
            </div>
          </motion.div>

          {/* Floating Card #1: Eigenportfolio */}
          <motion.a
            href="#projects-section"
            style={{ x: floatX1, y: floatY1 }}
            className="absolute top-8 -left-2 sm:left-4 p-3.5 w-44 rounded-xl glass-card text-left select-none shadow-md border hover:scale-105 transition-transform cursor-pointer"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            id="hero-floating-card-rmt"
          >
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#8c7a65] font-semibold uppercase tracking-wide">
              <Brain size={12} />
              <span>Marchenko-Pastur</span>
            </div>
            <h4 className="text-[11px] font-display font-bold text-slate-800 mt-1">
              Eigenportfolio Terminal
            </h4>
            <span className="text-[8px] font-mono text-slate-400 block mt-1">
              Denoised Portfolio matrices using Random Matrix Theory
            </span>
          </motion.a>

          {/* Floating Card #2: Research Intern */}
          <motion.a
            href="#experience-section"
            style={{ x: floatX2, y: floatY2 }}
            className="absolute -right-2 sm:right-6 top-16 p-3.5 w-44 rounded-xl glass-card text-left select-none shadow-md border hover:scale-105 transition-transform cursor-pointer"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            id="hero-floating-card-iiser"
          >
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#8c7a65] font-semibold uppercase tracking-wide">
              <ShieldCheck size={12} />
              <span>Research: Cryptography</span>
            </div>
            <h4 className="text-[11px] font-display font-bold text-slate-800 mt-1">
              Federated Edge AI Security
            </h4>
            <span className="text-[8px] font-mono text-slate-400 block mt-1">
              Researching AES-256 protocols and IoT nodes privacy at IISER
            </span>
          </motion.a>

          {/* Floating Card #3: Black-Litterman */}
          <motion.a
            href="#professional-summary"
            style={{ x: floatX3, y: floatY3 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 p-3.5 w-48 rounded-xl glass-card text-left select-none shadow-md border hover:scale-105 transition-transform cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            id="hero-floating-card-bl"
          >
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#8c7a65] font-semibold uppercase tracking-wide">
              <Award size={12} />
              <span>Bayesian Models</span>
            </div>
            <h4 className="text-[11px] font-display font-bold text-slate-800 mt-1">
              Black-Litterman Optimization
            </h4>
            <span className="text-[8px] font-mono text-slate-400 block mt-1">
              Combining CAPM equilibrium with confidence values
            </span>
          </motion.a>

        </div>

      </div>

      {/* Decorative Arrow Indicator */}
      <div className="w-full max-w-5xl flex items-center justify-center z-10 pt-8 md:pt-0">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-slate-400 text-xs gap-1 flex items-center select-none font-mono"
        >
          <span>Decipher Markets</span>
          <ArrowDownRight size={13} />
        </motion.div>
      </div>

    </div>
  );
}
