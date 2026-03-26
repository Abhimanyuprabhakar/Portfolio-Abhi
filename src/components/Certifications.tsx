"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Terminal, Database, Layout, Cloud, Award, ExternalLink, ChevronRight } from "lucide-react";

const categories = ["All", "Programming", "Web Development", "Cloud / DevOps", "Problem Solving"];

const mockCertifications = [
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "Oct 2025",
    category: "Cloud / DevOps",
    icon: <Cloud className="w-8 h-8 text-rose-400" strokeWidth={1.5} />,
    color: "rose",
    link: "https://drive.google.com/file/d/1j7bSyMhDTK4l0EHkQd67C51GAioWarqk/view?usp=drive_link",
    image: "/nptel-cert.png?v=2"
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "Feb 2026",
    category: "Programming",
    icon: <Terminal className="w-8 h-8 text-purple-400" strokeWidth={1.5} />,
    color: "purple",
    link: "https://drive.google.com/file/d/1cVhNMBQW5NqfSYZe1eeJw9qODIhcxfu1/view?usp=sharing",
    image: "/hackerrank-java.png?v=2"
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Cipher Schools",
    date: "July 2025",
    category: "Problem Solving",
    icon: <Code2 className="w-8 h-8 text-orange-400" strokeWidth={1.5} />,
    color: "orange",
    link: "https://drive.google.com/file/d/1DxskPg1uiLAdHPhzF1o0nTKbv0eHwJjo/view?usp=drive_link",
    image: "/cipher-cert.png"
  },
  {
    title: "SQL Essential Training",
    issuer: "LinkedIn Learning",
    date: "Feb 2024",
    category: "Web Development",
    icon: <Database className="w-8 h-8 text-emerald-400" strokeWidth={1.5} />,
    color: "emerald",
    link: "https://drive.google.com/file/d/1zuQskUDf8yUiV1E--tumYI4zil5DLpNQ/view?usp=drive_link",
    image: "/sql-cert.png?v=2"
  },
  {
    title: "Git Essential Training (2023)",
    issuer: "LinkedIn Learning",
    date: "Feb 2024",
    category: "Cloud / DevOps",
    icon: <Terminal className="w-8 h-8 text-blue-400" strokeWidth={1.5} />,
    color: "blue",
    link: "https://drive.google.com/file/d/1kyMQ7LbMkne_V6z3t06VR8hwRYUPrLj1/view?usp=drive_link",
    image: "/git-cert.png?v=2"
  },
  {
    title: "ChatGPT-4 Prompt Engineering",
    issuer: "Infosys Springboard",
    date: "Aug 2025",
    category: "Programming",
    icon: <Terminal className="w-8 h-8 text-blue-400" strokeWidth={1.5} />,
    color: "blue",
    link: "https://drive.google.com/file/d/195ZX8b6JctyHqyda5MsdLCJYsrtYxnkf/view?usp=drive_link",
    image: "/infosys-cert.png?v=2"
  }
];

// Holographic 3D Tilt Card Component
function TiltCertificateCard({ cert }: { cert: typeof mockCertifications[0] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  // Map mouse position to rotation degrees
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12.5deg", "-12.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12.5deg", "12.5deg"]);

  // Radial gradient offset based strictly on spring variables
  const background = useTransform(
    [mouseXSpring, mouseYSpring],
    ([x, y]) => {
      const xPos = (x as number + 0.5) * 100;
      const yPos = (y as number + 0.5) * 100;
      return `radial-gradient(circle at ${xPos}% ${yPos}%, rgba(255,255,255,0.08) 0%, transparent 60%)`;
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // Calculate normalized position -0.5 to 0.5
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a 
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className={`relative flex flex-col justify-between p-6 lg:p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl md:min-h-[220px] transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] cursor-pointer group hover:border-${cert.color}-500/50`}
    >
      {/* Dynamic Holographic Glass Glare overlay */}
      <motion.div 
        className="absolute inset-0 z-10 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-screen"
        style={{ background }}
      />
      
      {/* 3D Content Container mapping transforms strictly inward to pop content */}
      <div style={{ transform: "translateZ(30px)" }} className="relative z-20 flex flex-col h-full pointer-events-none">
        
        {/* Optional Image Preview Block */}
        {cert.image && (
          <div className="-mx-2 -mt-2 mb-4 rounded-xl overflow-hidden relative h-32 md:h-40 border border-white/10 shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
             <img src={cert.image} alt={cert.title} className="w-full h-full object-cover opacity-100 group-hover:scale-110 transition-all duration-700" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
             
             {/* Hover Zoom Link Indicator */}
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20 backdrop-blur-[2px]">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-wider uppercase border border-white/20 flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                   View Certificate <ExternalLink size={14} />
                </div>
             </div>
          </div>
        )}

        <div className="flex justify-between items-start mb-6">
          <div className={`p-3 bg-white/5 rounded-xl border border-white/5 group-hover:bg-${cert.color}-500/10 transition-colors duration-500`}>
            {cert.icon}
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
            <ExternalLink size={14} className="text-white" />
          </div>
        </div>

        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-2">
            <Award size={14} className={`text-${cert.color}-400`} />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {cert.issuer} &bull; {cert.date}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300">
            {cert.title}
          </h3>
        </div>
      </div>
      
      {/* Localized Bottom Glow Shadow */}
      <div className={`absolute -bottom-4 left-4 right-4 h-8 bg-${cert.color}-500 blur-[30px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full pointer-events-none -z-10`}></div>
    </motion.a>
  );
}

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCerts = activeCategory === "All" 
    ? mockCertifications 
    : mockCertifications.filter(c => c.category === activeCategory);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-32">
      
      <div className="flex flex-col items-center mb-16 relative">
        {/* Subtle Ambient Background Glow behind header */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-cyan-700/20 blur-[80px] pointer-events-none rounded-full"></div>

        <h2 className="relative z-10 text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 mb-4 capitalize">
          Certifications
        </h2>
        <div className="relative z-10 w-24 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full shadow-[0_0_12px_rgba(34,211,238,0.4)] mb-6"></div>
        <p className="relative z-10 text-gray-400 text-center max-w-md text-sm md:text-base font-light">
          Validated skills through industry-recognized certifications and continuous learning paths.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 border ${
              activeCategory === cat 
                ? "bg-cyan-500/10 border-cyan-500/50 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]" 
                : "bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Certifications Grid directly tied to AnimatePresence for smooth structural interpolations */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 perspective-[2000px]">
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert) => (
            <motion.div
              layout
              key={cert.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
            >
              <TiltCertificateCard cert={cert} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {/* Empty State Fallback */}
      {filteredCerts.length === 0 && (
         <div className="w-full py-20 flex flex-col items-center justify-center text-gray-500">
             <Award size={48} className="mb-4 opacity-20" />
             <p>No certifications found in this category.</p>
         </div>
      )}

      {/* View All CTA Button */}
      <div className="flex justify-center mt-20">
        <button className="group relative px-8 py-3.5 bg-transparent overflow-hidden rounded-full border border-cyan-500/50 hover:border-cyan-400 transition-all duration-300">
           <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors duration-300"></div>
           <div className="absolute top-0 right-full w-full h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></div>
           <span className="relative flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest text-cyan-50 group-hover:text-white drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
             View All Certificates <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
           </span>
        </button>
      </div>

    </div>
  );
}
