import React from 'react';
import { FileText, Download, ExternalLink, RefreshCw } from 'lucide-react';

export function ResumeSection() {
  // Google Drive preview URL specifically adapted to render beautifully inside iframe viewports
  const pdfEmbedUrl = "https://drive.google.com/file/d/1yQQk4wJGgxMhe-zfMXijzPUuvV0PS29O/preview";
  const pdfDownloadUrl = "https://drive.google.com/file/d/1yQQk4wJGgxMhe-zfMXijzPUuvV0PS29O/view?usp=sharing";

  return (
    <section id="resume-section" className="w-full max-w-5xl mx-auto px-6 md:px-0 relative z-10 my-20">
      <div className="text-center mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full">
          Prospects
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mt-3 font-semibold tracking-tight">
          Curriculum Vitae
        </h2>
        <p className="text-xs text-slate-500 max-w-xl mx-auto mt-2 leading-relaxed">
          Embed of verified qualifications, publications index, research, and cloud architecture certifications. For standalone printing, download a copies directly below.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 border border-slate-200/50 shadow-md bg-white/40 backdrop-blur-md flex flex-col gap-6">
        
        {/* Dynamic Context Header Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-[#f2efe9] shrink-0">
              <FileText size={16} />
            </div>
            <div className="text-left">
              <h4 className="font-display font-bold text-xs text-slate-800 uppercase tracking-wide">
                Sourish_Dey_Resume.pdf
              </h4>
              <span className="text-[10px] font-mono text-slate-400">
                Verified Cryptography, Quant, &amp; Cloud Profile
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={pdfDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-display text-[11px] font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              id="btn-resume-direct-download"
            >
              <Download size={13} />
              <span>Download Copy</span>
            </a>
            <a
              href={pdfDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-[#f2efe9] hover:bg-[#eae6db] text-slate-800 rounded-full font-display text-[11px] font-semibold border border-slate-200/50 transition-colors flex items-center gap-1.5 cursor-pointer"
              id="btn-resume-external-window"
            >
              <ExternalLink size={13} />
              <span>Full Screen</span>
            </a>
          </div>
        </div>

        {/* Embedded Iframe Wrapper */}
        <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/60 shadow-inner bg-slate-50/50 flex flex-col justify-center items-center aspect-[1/1.4] sm:aspect-[1/1.4] md:aspect-[1/1.3] lg:h-[960px]">
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-3 select-none">
            <RefreshCw size={24} className="text-[#8c7a65]/50 animate-spin" style={{ animationDuration: '3s' }} />
            <span className="text-[10px] font-mono text-slate-400">CONNECTING SECURE DRIVE...</span>
          </div>
          
          <iframe
            src={pdfEmbedUrl}
            className="relative z-10 w-full h-full border-0 bg-transparent rounded-2xl overflow-hidden"
            style={{ overflow: 'hidden' }}
            scrolling="no"
            title="Sourish Dey - Academic & Professional Resume"
            allow="autoplay"
            referrerPolicy="no-referrer"
            id="iframe-resume-viewer"
          />
        </div>

      </div>
    </section>
  );
}
