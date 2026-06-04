import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, X, ZoomIn, ChevronLeft, ChevronRight, Award } from 'lucide-react';

interface VisualCertificate {
  id: string;
  url: string;
  title: string;
  date: string;
}

const INITIAL_CERTIFICATES: VisualCertificate[] = [
  {
    id: 'cert-1',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373830/Screenshot_20260114_120229_LinkedIn_rfqzrp.jpg',
    title: 'LinkedIn Professional Certification',
    date: 'Jan 2026'
  },
  {
    id: 'cert-2',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373830/Screenshot_20260114_120242_LinkedIn_gpjt6j.jpg',
    title: 'LinkedIn Advanced Engineering',
    date: 'Jan 2026'
  },
  {
    id: 'cert-3',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373828/image_78f30a48-eb0e-4b61-9983-246a9b7e605e20260114_122402_cvarem.jpg',
    title: 'Technical Milestone Award',
    date: 'Jan 2026'
  },
  {
    id: 'cert-4',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373822/image_ae6c90dd-75a8-4f9c-b1a9-80008ab7cdc920260114_122424_a9ubdv.jpg',
    title: 'Engineering Achievement',
    date: 'Jan 2026'
  },
  {
    id: 'cert-5',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373594/Screenshot_20260114_120146_LinkedIn_oodrn2.jpg',
    title: 'Cloud Infrastructure Honors',
    date: 'Jan 2026'
  },
  {
    id: 'cert-6',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373593/Screenshot_20260114_120131_LinkedIn_l1jrpd.jpg',
    title: 'MLOps Specialization',
    date: 'Jan 2026'
  },
  {
    id: 'cert-7',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373593/Screenshot_20260114_120229_LinkedIn_npj28y.jpg',
    title: 'Data Science Excellence',
    date: 'Jan 2026'
  },
  {
    id: 'cert-8',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373594/Screenshot_20260114_120210_LinkedIn_tdkezn.jpg',
    title: 'AI Solutions Architect',
    date: 'Jan 2026'
  },
  {
    id: 'cert-9',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373820/image_b7073090-6c81-45ec-b3d8-6f8f1d2c64f420260114_122605_lgbbzd.jpg',
    title: 'System Design Mastery',
    date: 'Jan 2026'
  },
  {
    id: 'cert-10',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768373821/Screenshot_20260114_122546_LinkedIn_b01s3v.jpg',
    title: 'Professional Engineering Lead',
    date: 'Jan 2026'
  },
  {
    id: 'cert-11',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768374300/bb0ac7e8-0831-4ac6-8c4d-599396414524_fe28hy.jpg',
    title: 'Deep Learning Specialization',
    date: 'Feb 2026'
  },
  {
    id: 'cert-12',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768374600/072bd8d0-24c0-4060-85f0-d943cd777d0b_efbyyx.jpg',
    title: 'Natural Language Processing',
    date: 'Feb 2026'
  },
  {
    id: 'cert-13',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768374966/d9cd6d94-a9f5-4214-8e99-63af89c298a1_qavnfu.jpg',
    title: 'TensorFlow Developer Certificate',
    date: 'Feb 2026'
  },
  {
    id: 'cert-14',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768374974/747c66b3-ba95-4b3e-ac65-f5cda20d6263_m4ewgw.jpg',
    title: 'PyTorch for Deep Learning',
    date: 'Feb 2026'
  },
  {
    id: 'cert-15',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768375367/a94de537-d9a6-4d17-ab1f-0cd328bb004c_h1hlwr.jpg',
    title: 'Cloud Native Engineering',
    date: 'Feb 2026'
  },
  {
    id: 'cert-16',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768375365/1835488d-ca6d-4e14-9402-081b8c86e25b_tjjlab.jpg',
    title: 'Kubernetes Administrator (CKA)',
    date: 'Feb 2026'
  },
  {
    id: 'cert-17',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768375362/b2e9f0b3-37cb-46d8-bd1d-07c374889d14_ijhcg9.jpg',
    title: 'Docker Certified Associate',
    date: 'Feb 2026'
  },
  {
    id: 'cert-18',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768375523/22212bbd-55e3-497a-8953-861c12407510_judjaw.jpg',
    title: 'Advanced MLOps Systems',
    date: 'Feb 2026'
  },
  {
    id: 'cert-19',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768375524/4832d3c4-6ba1-4aaa-8577-e9d1dfd2a186_d1t6e9.jpg',
    title: 'Enterprise AI Governance',
    date: 'Feb 2026'
  },
  {
    id: 'cert-20',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376475/8b073af5-856d-4f0c-bbe9-11b03b213f36_ggcivy.jpg',
    title: 'Advanced Neural Architectures',
    date: 'March 2026'
  },
  {
    id: 'cert-21',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376265/0f547785-bb73-45bb-9f17-e67bf078900f_wo0set.jpg',
    title: 'Generative AI Specialist',
    date: 'March 2026'
  },
  {
    id: 'cert-22',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376269/cecb2c7f-b3f8-42c3-b804-835b539cac6b_yalvse.jpg',
    title: 'Cloud Infrastructure Security',
    date: 'March 2026'
  },
  {
    id: 'cert-23',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376280/f978da1a-7c72-42cc-8cbd-c97cd85ce853_cw7zfy.jpg',
    title: 'Data Engineering Professional',
    date: 'March 2026'
  },
  {
    id: 'cert-24',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376485/eb2a82d6-8e14-4e59-a317-953b3c53aeaa_hp8ps9.jpg',
    title: 'ML Pipeline Optimization',
    date: 'March 2026'
  },
  {
    id: 'cert-25',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768376497/69aaa0dd-7d04-481c-bd06-ae07a9c58fd7_nlexsd.jpg',
    title: 'Quantum Computing Fundamentals',
    date: 'March 2026'
  },
  {
    id: 'cert-26',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768377789/fb50e9e9-c1dc-488f-9cd1-4b6c53fce23e_mkt3xh.jpg',
    title: 'Enterprise Architecture Professional',
    date: 'March 2026'
  },
  {
    id: 'cert-27',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768377763/0b42da04-d96c-4b9f-95e6-78956dcda02b_ajcs3k.jpg',
    title: 'Cloud Governance Mastery',
    date: 'March 2026'
  },
  {
    id: 'cert-28',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768377760/a048c3e5-0550-4362-9436-13a52c7b13e0_n5c3qf.jpg',
    title: 'Distributed Systems Specialist',
    date: 'March 2026'
  },
  {
    id: 'cert-29',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768378487/919f92f7-5951-4b7f-b9ca-42fef49b609c_vtdh0z.jpg',
    title: 'Advanced AI Ethics',
    date: 'April 2026'
  },
  {
    id: 'cert-30',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768378181/e1f1a90c-854f-4cd8-8210-f725a6b6a12a_r9dffl.jpg',
    title: 'Cybersecurity Analyst Professional',
    date: 'April 2026'
  },
  {
    id: 'cert-31',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768378142/b3adb396-7ebe-4ea2-99f5-7e997da85069_lzijec.jpg',
    title: 'Cloud Automation Architect',
    date: 'April 2026'
  },
  {
    id: 'cert-32',
    url: 'https://res.cloudinary.com/dodhvvewu/image/upload/v1768378490/b4c172cd-453d-44cd-8877-d66984c54d90_hwxtlt.jpg',
    title: 'Machine Learning Engineering Lead',
    date: 'April 2026'
  }
];

export function CertificatesGallery() {
  const [certs] = useState<VisualCertificate[]>(INITIAL_CERTIFICATES);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % certs.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + certs.length) % certs.length);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="certificates-section" className="w-full max-w-5xl mx-auto px-6 md:px-0 relative z-10 my-20">
      <div className="text-center mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-[#9d8d75] bg-[#f2efe9] px-3 py-1.5 rounded-full">
          Credentials
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mt-3 font-semibold tracking-tight">
          Digital Credential Gallery
        </h2>
        <p className="text-xs text-slate-500 max-w-xl mx-auto mt-2 leading-relaxed">
          Visual verification of professional milestones, technical certifications, and academic excellence. Click any credential to launch the enhanced viewer.
        </p>
      </div>

      {/* Horizontal sidewise swipe-friendly list grid */}
      <div className="relative">
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-200 snap-x snap-mandatory">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.id}
              onClick={() => setSelectedIndex(index)}
              className="group relative flex-none w-72 h-48 bg-white/40 glass-card rounded-2xl overflow-hidden cursor-zoom-in snap-start shadow-sm hover:shadow-lg transition-all border border-slate-200/50"
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <img
                src={cert.url}
                alt={cert.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              {/* Overlay styling for metadata description */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end h-2/3">
                <span className="text-[8px] font-mono text-[#8c7a65] tracking-widest uppercase mb-1">{cert.date}</span>
                <h4 className="text-xs text-white font-bold leading-tight truncate">{cert.title}</h4>
                <div className="mt-2 flex items-center gap-1 text-[9px] text-[#eae6db] font-mono">
                  <ZoomIn size={10} />
                  <span>Interactive Zoom</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Enhanced Modal Lightbox Viewer */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-950/98 backdrop-blur-2xl flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Header Description Label */}
            <div className="absolute top-6 left-6 z-[210] max-w-md">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8c7a65]">
                {certs[selectedIndex].date} • Certified milestone
              </span>
              <h3 className="text-white font-serif text-lg md:text-xl font-bold mt-1">
                {certs[selectedIndex].title}
              </h3>
            </div>

            {/* Close Button overlay */}
            <div className="absolute top-6 right-6 z-[210]">
              <button
                onClick={() => setSelectedIndex(null)}
                className="p-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all cursor-pointer border border-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Controls inside viewport bounds */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-12 pointer-events-none z-[210]">
              <button
                onClick={handlePrev}
                className="p-3.5 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all pointer-events-auto backdrop-blur-md border border-white/10 cursor-pointer"
                aria-label="Previous Certificate"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                className="p-3.5 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all pointer-events-auto backdrop-blur-md border border-white/10 cursor-pointer"
                aria-label="Next Certificate"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Framed Image Element */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative max-w-4xl max-h-[75vh] w-full flex items-center justify-center pointer-events-none"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={certs[selectedIndex].url}
                alt={certs[selectedIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] rounded-xl shadow-2xl object-contain border border-white/10"
              />
            </motion.div>

            {/* Dot page index indicators */}
            <div className="absolute bottom-6 flex gap-1.5 max-w-full overflow-x-auto px-4 z-[210]">
              {certs.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex(idx); }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    idx === selectedIndex ? 'bg-[#8c7a65] w-6' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
