import React from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Cpu,
  Award,
  Sparkles,
  Terminal,
  FileText
} from 'lucide-react';

import { ThreeBackground } from './components/ThreeBackground';
import { HeroSection } from './components/HeroSection';
import { AiChatbot } from './components/AiChatbot';
import { ResumeSection } from './components/ResumeSection';
import { CertificatesGallery } from './components/CertificatesGallery';
import { TechnicalSkills } from './components/TechnicalSkills';

import {
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  PATENTS_DATA,
  SKILL_CATEGORIES,
  LEADERSHIP_AND_ACHIEVEMENTS
} from './data';

export default function App() {
  return (
    <div className="relative font-sans text-slate-800 bg-[#fbfaf6] min-h-screen selection:bg-slate-800 selection:text-white pb-20">
      
      {/* Three.js Particle and Line network terrain */}
      <ThreeBackground />

      {/* Floating subtle radial backgrounds representing beautiful studio cloud lighting */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] rounded-full light-glow pointer-events-none -z-20 transform -translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full light-glow pointer-events-none -z-20 transform translate-x-1/2 translate-y-1/2" />

      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* Main Core Structured Divisions */}
      <div className="relative z-10 space-y-28 pb-16">

        {/* SECTION: PROFESSIONAL SUMMARY */}
        <section id="professional-summary" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="glass-card rounded-3xl p-8 border border-slate-200/50 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient from-[#8c7a65]/5 to-transparent pointer-events-none rounded-full" />
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="md:w-1/4 flex-shrink-0">
                <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full inline-block mb-3">
                  Summary
                </span>
                <h2 className="font-serif text-2xl text-slate-800 font-bold tracking-tight">
                  Professional Core
                </h2>
              </div>
              <div className="md:w-3/4 border-l-0 md:border-l border-slate-200/65 md:pl-8">
                <p className="text-sm font-sans text-slate-600 leading-relaxed font-normal">
                  Results-oriented Computer Science undergraduate specializing in quantitative finance, machine learning, and cloud-native data engineering. Proven capability to design end-to-end predictive models, optimize algorithmic trading frameworks, and deploy scalable analytics pipelines. Demonstrates deep proficiency in applying mathematical rigor, statistical modeling, and micro-controller Cryptography to address complex high-security challenges.
                </p>
                <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-slate-200/40 text-[10px] font-mono text-[#8c7a65]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8c7a65]"></span>
                    <span>STATISTICAL MODELING</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8c7a65]"></span>
                    <span>ALGORITHMIC EXECUTION</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8c7a65]"></span>
                    <span>SECURE DATA PIPELINES</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* SECTION: ACADEMIC FOCUS & EDUCATION (BENTO GRID STYLE) */}
        <section id="education-bento" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* Bento Grid Item 1: High-contrast introduction to competencies */}
            <div className="md:col-span-5 bg-slate-900 text-slate-100 rounded-3xl p-8 flex flex-col justify-between shadow-md border border-slate-800">
              <div className="space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d8d75] font-semibold bg-slate-800/80 px-2.5 py-1 rounded inline-block">
                  Mission
                </span>
                <h3 className="font-serif text-2xl tracking-normal mt-2 leading-tight">
                  Applying <span className="italic text-[#d9c5b2]">mathematical rigor</span> to risk engineering.
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  My purpose is translating high-dimensional dataset matrices, mathematical random walks, and machine learning models into live, robust alpha-generating algorithms.
                </p>
              </div>

              {/* Education Block nested in Bento */}
              <div className="border-t border-slate-800 pt-6 mt-6 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                  Education Background
                </span>
                {EDUCATION_DATA.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <h4 className="text-xs font-display font-semibold text-slate-200">
                      {edu.institution}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-sans flex justify-between">
                      <span>{edu.degree}</span>
                      <span className="shrink-0 italic text-slate-500 ml-2">{edu.period}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento Grid Item 2: Interactive grid list of technical competencies */}
            <div className="md:col-span-7 glass-card rounded-3xl p-8 shadow-sm border border-slate-200/50 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8c7a65] font-semibold bg-[#f2efe9] px-2.5 py-1 rounded inline-block">
                  Competencies
                </span>
                <h3 className="font-serif text-2xl text-slate-800 mt-3 font-semibold tracking-tight">
                  Quantitative Stack
                </h3>
                <p className="text-xs text-slate-500 font-sans max-w-lg mt-1leading-relaxed">
                  Specialized toolkit spanning high performance analysis, data architectures, and deep neural engineering.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="space-y-1.5 p-3 rounded-xl bg-[#fbfaf5]/80 border border-slate-200/40 relative">
                    <h4 className="text-[11px] font-display font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                      <Cpu size={12} className="text-[#8c7a65]" />
                      <span>{cat.name}</span>
                    </h4>
                    
                    {/* Skills pills row representation */}
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[9px] font-sans text-slate-500 bg-[#f4f2eb] border border-slate-200/60 px-1.5 py-0.5 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* SECTION: TECHNICAL SKILLS MATRIX */}
        <TechnicalSkills />

        {/* SECTION: ACADEMIC & INDUSTRY EXPERIENCE PROGRESSION */}
        <section id="experience-section" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full">
              Progression
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mt-3 font-semibold tracking-tight">
              Academic &amp; Industry Positions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCE_DATA.map((exp) => (
              <div 
                key={exp.id} 
                className="glass-card rounded-3xl p-6 shadow-sm border border-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all group"
                id={`exp-card-${exp.id}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest italic block">
                        {exp.period}
                      </span>
                      <h3 className="font-display font-bold text-slate-800 text-sm mt-1 uppercase tracking-wide">
                        {exp.role}
                      </h3>
                      <h4 className="font-serif text-xs italic text-[#8c7a65] mt-0.5">
                        {exp.company}
                      </h4>
                    </div>
                    
                    {/* Tiny custom icons mapping for interns */}
                    <span className="w-8 h-8 rounded-full bg-slate-900/5 text-slate-700 hover:text-slate-900 flex items-center justify-center shrink-0">
                      <Briefcase size={12} />
                    </span>
                  </div>

                  <hr className="border-t border-slate-200/60" />

                  {/* Bullets mapped out cleanly */}
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-500 font-sans flex items-start gap-2 leading-relaxed">
                        <span className="text-[#8c7a65] font-bold mt-1 shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: PORTFOLIO CRAFT - KEY PROJECTS */}
        <section id="projects-section" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full">
              Portfolio
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mt-3 font-semibold tracking-tight">
              A Glimpse of My Craft
            </h2>
            <p className="text-xs font-display text-slate-500 mt-1 uppercase tracking-wider">
              Explore open-source quantitative &amp; visual projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {PROJECTS_DATA.map((proj) => (
              <div 
                key={proj.id} 
                className="glass-card rounded-3xl p-6 border border-slate-200/50 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors group relative"
                id={`project-card-${proj.id}`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono text-[#8c7a65] font-semibold bg-[#f2efe9] px-2 py-0.5 rounded tracking-wide">
                        {proj.subtitle}
                      </span>
                      <h3 className="font-serif text-lg text-slate-800 mt-1.5 font-bold tracking-tight">
                        {proj.title}
                      </h3>
                    </div>

                    {/* Code/Live external Links */}
                    <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-slate-700 transition-colors shrink-0">
                      {proj.github && (
                        <a 
                          href={proj.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="p-1 hover:bg-slate-200/50 rounded transition-all"
                          title="View Repository"
                          id={`proj-github-${proj.id}`}
                        >
                          <Terminal size={14} />
                        </a>
                      )}
                      {proj.live && (
                        <a 
                          href={proj.live} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="p-1 hover:bg-[#856543]/10 text-[#856543] rounded transition-all"
                          title="Open Live Web Application"
                          id={`proj-live-${proj.id}`}
                        >
                          <FileText size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t, tIdx) => (
                      <span key={tIdx} className="text-[9px] font-mono text-slate-400 bg-slate-100 p-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <hr className="border-t border-slate-200/60" />

                  {/* Bullet features */}
                  <ul className="space-y-1.5">
                    {proj.bullets.slice(0, 3).map((bullet, idx) => (
                      <li key={idx} className="text-[10px] text-slate-500 font-sans leading-relaxed flex items-start gap-1.5">
                        <span className="text-[#8c7a65]">›</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: INNOVATIVE PATENTS */}
        <section id="patents-section" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full">
              Innovations
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mt-3 font-semibold tracking-tight">
              Intellectual Property &amp; Patents
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
              Granted utility design patents bridging multi-sensory physical robotics with analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PATENTS_DATA.map((pat, idx) => (
              <div 
                key={idx} 
                className="bg-[#f2efe9]/40 border border-slate-200/50 hover:bg-[#eae6db]/30 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-all"
                id={`patent-card-${idx}`}
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-full bg-slate-900/5 flex items-center justify-center text-[#8d7c62] shrink-0">
                    <Sparkles size={14} />
                  </div>
                  <h3 className="font-serif text-sm font-bold text-slate-800 tracking-tight leading-snug">
                    {pat.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    {pat.description}
                  </p>
                </div>
                
                <div className="border-t border-slate-300/40 pt-4 mt-4 font-mono text-[9px] text-[#8d7c62] flex items-center gap-1">
                  <span>UTILITY DESIGN PATENT GRANTED</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: HONORS & RECOGNITIONS */}
        <section id="achievements-section" className="w-full max-w-5xl mx-auto px-6 md:px-0">
          <div className="glass-card rounded-3xl p-8 border border-slate-200/50 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="p-2 bg-slate-100 rounded-full text-slate-600">
                <Award size={18} />
              </span>
              <h2 className="font-serif text-2xl text-slate-800 font-bold tracking-tight">
                Honors &amp; Achievements
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LEADERSHIP_AND_ACHIEVEMENTS.map((ach, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-3 p-3 bg-white/45 border border-slate-200/40 rounded-xl hover:border-slate-300 transition-colors"
                  id={`ach-item-${idx}`}
                >
                  <span className="text-xs text-[#8c7a65] mt-0.5 font-mono">({idx + 1})</span>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    {ach}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: CERTIFICATE GALLERY */}
        <CertificatesGallery />

        {/* SECTION: RESUME VIEW */}
        <ResumeSection />

      </div>

      {/* FOOTER & CONTACT CHANNELS */}
      <footer className="w-full max-w-5xl mx-auto px-6 md:px-0 border-t border-slate-200/60 pt-10 mt-20 relative z-30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 select-none text-center md:text-left">
          
          <div className="space-y-1">
            <h4 className="font-serif text-lg tracking-widest text-[#1e293b] font-bold">
              SOURISH DEY
            </h4>
            <span className="text-xs text-slate-400 font-mono">
              Quantitative Portfolio Science &amp; Neural Engineering
            </span>
          </div>

          <div className="text-[10px] text-slate-400 font-mono text-center md:text-right space-y-1">
            <p>© 2026 Sourish Dey. All rights respected.</p>
            <p>Designed modeled meticulously under Ivory Glass cloud guidelines.</p>
          </div>

        </div>
      </footer>

      {/* INTEGRATE SERVER-SIDE REPRESENTATIVE CHATBOT Drawer */}
      <AiChatbot />

    </div>
  );
}
