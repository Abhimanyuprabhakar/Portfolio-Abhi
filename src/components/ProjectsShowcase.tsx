"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Terminal, ExternalLink, Code2, Database, Layout, Sparkles } from "lucide-react";

// --- Minimal Tech Setup ---
const miniIcons = {
  react: <svg viewBox="-11.5 -10.23174 23 20.46348" width="14" height="14"><circle cx="0" cy="0" r="2.05" fill="#61dafb"/><g stroke="#61dafb" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></g></svg>,
  typescript: <svg viewBox="0 0 24 24" width="14" height="14" fill="#3178C6"><path d="M13.19 14.86c-.57.34-1.28.52-2.12.52-2.22 0-3.41-1.32-3.41-3.69V7.12H5.06v4.73c0 2.22 1 4 2.89 4.88 1.77.83 4.18.91 5.95-.31l-.71-1.56zm9.35 1.87c-1.29 1.65-3.66 2.06-5.46 1.25-1.94-.88-2.3-2.61-2.3-3.65 0-1.81.9-2.73 3.03-3.08 1.93-.32 2.62-.63 2.62-1.33 0-.69-.58-1-1.57-1-1.22 0-2.03.49-2.69 1.17l-1.32-1.74c1-1.1 2.58-1.77 4.2-1.77 2.08 0 3.51.98 3.51 3.01 0 1.97-1.19 2.53-3.14 2.87-1.63.28-2.48.51-2.48 1.22 0 .54.49 1 1.6 1 1.25 0 2-.45 2.59-1.05l1.41 1.61z"/></svg>,
  nextjs: <svg viewBox="0 0 24 24" width="14" height="14" fill="#FFFFFF"><path d="M11.987.014A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12 12 12 0 00-12-12zm4.187 18.06l-6.726-9.06v9.06H7.902V6.012h1.666l6.634 8.948V6.012h1.546v12.062h-1.574z"/></svg>,
  tailwind: <svg viewBox="0 0 24 24" width="14" height="14" fill="#06B6D4"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>,
  python: <div className="text-blue-500 font-bold text-[10px]">Py</div>,
  node: <svg viewBox="0 0 24 24" width="14" height="14" fill="#339933"><path d="M11.884 0l-10.42 6v12.001l10.42 6 10.42-6V6l-10.42-6zm6.545 15.655l-6.545 3.77-6.545-3.77v-7.31l6.545-3.772 6.545 3.771v7.311z"/></svg>,
  mongodb: <svg viewBox="0 0 24 24" width="14" height="14" fill="#47A248"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1 18c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z"/></svg>,
  graphql: <svg viewBox="0 0 24 24" width="14" height="14" fill="#E10098"><path d="M22.614 7.214l-9.428-5.45c-0.73-0.422-1.642-0.422-2.373 0l-9.428 5.45c-0.73 0.422-1.187 1.213-1.187 2.057v10.9c0 0.843 0.456 1.635 1.187 2.057l9.428 5.45c0.73 0.422 1.642 0.422 2.373 0l9.428-5.45c0.73-0.422 1.187-1.213 1.187-2.057v-10.9c0-0.844-0.457-1.635-1.187-2.057z"/></svg>,
  tensorflow: <div className="text-orange-500 font-bold text-[10px]">TF</div>,
  express: <div className="text-gray-300 font-bold text-[10px]">EX</div>,
  php: <div className="text-indigo-400 font-bold text-[10px]">PHP</div>,
  html: <div className="text-orange-600 font-bold text-[10px]">HTML</div>,
  css: <div className="text-blue-500 font-bold text-[10px]">CSS</div>,
  javascript: <svg viewBox="0 0 24 24" width="14" height="14" fill="#F7DF1E"><path d="M0 0h24v24H0V0zm22.034 18.252c-.667-1.117-1.509-2-2.703-2.613l-1.117 1.89c.784.405 1.35.927 1.701 1.566.351.639.526 1.341.526 2.106 0 1.035-.306 1.863-.918 2.484s-1.557.931-2.835.931c-1.143 0-2.025-.261-2.646-.783s-1.008-1.296-1.161-2.322l-2.16.351c.144 1.44.639 2.547 1.485 3.321s2.007 1.161 3.483 1.161c1.863 0 3.321-.504 4.374-1.512s1.584-2.349 1.584-4.023c0-1.134-.207-2.061-.612-2.781zm-10.26-.702c-.774-1.071-1.638-1.917-2.592-2.538l-1.08 1.917c.729.432 1.251.963 1.566 1.593.315.63.473 1.323.473 2.079 0 1.053-.306 1.899-.918 2.538-.612.639-1.539.954-2.781.954-1.107 0-1.971-.252-2.592-.756s-.981-1.269-1.08-2.295l-2.133.324c.126 1.449.612 2.574 1.458 3.375s1.953 1.206 3.348 1.206c1.782 0 3.168-.486 4.158-1.458s1.485-2.277 1.485-3.915c0-1.107-.153-2.034-.405-2.781z"/></svg>,
  mysql: <svg viewBox="0 0 24 24" width="14" height="14" fill="#00758F"><path d="M12.001 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.187 18.06l-6.726-9.06v9.06H7.902V6.012h1.666l6.634 8.948V6.012h1.546v12.062h-1.574z"/></svg>,
  default: <Code2 size={14} className="text-gray-400" />
};

const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes('react')) return miniIcons.react;
  if (t.includes('typescript')) return miniIcons.typescript;
  if (t.includes('next.js')) return miniIcons.nextjs;
  if (t.includes('tailwind')) return miniIcons.tailwind;
  if (t.includes('node')) return miniIcons.node;
  if (t.includes('python')) return miniIcons.python;
  if (t.includes('mongo')) return miniIcons.mongodb;
  if (t.includes('graphql')) return miniIcons.graphql;
  if (t.includes('tensor')) return miniIcons.tensorflow;
  if (t.includes('express')) return miniIcons.express;
  if (t.includes('php')) return miniIcons.php;
  if (t.includes('html')) return miniIcons.html;
  if (t.includes('css')) return miniIcons.css;
  if (t.includes('javascript')) return miniIcons.javascript;
  if (t.includes('mysql')) return miniIcons.mysql;
  return miniIcons.default;
};

// --- Data ---
const projects = [
  {
    title: "Traffic Manager",
    description: "Traffic Manager is a smart system that helps manage heavy traffic and reduce congestion. It analyzes real-time data and automatically suggests better routes to improve flow and reduce delays.",
    features: [
      "Real-time traffic monitoring and route optimization",
      "Helps reduce congestion and improve traffic flow",
      "Provides simple and clear data insights",
      "Improves efficiency in high-traffic areas"
    ],
    tech: ["HTML", "CSS", "Tailwind CSS", "React", "JavaScript", "TypeScript", "PHP"],
    gradient: "from-blue-900/40 via-[#0a0a0a] to-indigo-900/20",
    themeDash: "bg-blue-500",
    imagePlaceholder: "Traffic Dashboard",
    image: "/projects/traffic-manager.png",
    link: "http://smart-traffic-control.42web.io/"
  },
  {
    title: "PriceMate",
    tag: "Smart Shopping Tool",
    description: "PriceMate is a web application that compares product prices across popular e-commerce platforms like Flipkart, Amazon, and Myntra. It helps users find the best deals quickly by showing price differences in one place.",
    features: [
      "Compare product prices across multiple e-commerce platforms",
      "Helps users find the best deal instantly",
      "Displays price differences in a simple and clear interface",
      "Saves time by avoiding manual searching on different websites"
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Node.js"],
    gradient: "from-cyan-900/40 via-[#0a0a0a] to-blue-900/20",
    themeDash: "bg-cyan-500",
    image: "/projects/pricemate.png"
  },
  {
    title: "FITQUEST",
    description: "FITQUEST is a fitness tracking web app that helps users monitor their workouts, set goals, and track their progress over time. It provides personalized suggestions to improve fitness routines.",
    features: [
      "Track workouts and daily fitness activities",
      "Get personalized workout suggestions",
      "Set goals and monitor progress easily",
      "View long-term fitness performance"
    ],
    tech: ["React", "JavaScript", "MySQL", "Tailwind CSS"],
    gradient: "from-orange-900/40 via-[#0a0a0a] to-red-900/20",
    themeDash: "bg-[#f05033]",
    imagePlaceholder: "Fitness Central UI",
    image: "/projects/fitquest.png",
    link: "https://fitquest-psi.vercel.app/"
  }
];

// --- Custom Cursor ---
const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 200, mass: 0.5 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 48); 
      mouseY.set(e.clientY - 48);
      
      const target = e.target as HTMLElement;
      setIsVisible(!!target.closest('.cursor-hover-target'));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.2 }}
          style={{ x: cursorX, y: cursorY }}
          className="fixed top-0 left-0 w-24 h-24 bg-transparent border-2 border-white text-white font-bold text-xs uppercase tracking-widest rounded-full pointer-events-none z-[100] flex items-center justify-center text-center shadow-[0_0_15px_rgba(255,255,255,0.5),_inset_0_0_10px_rgba(255,255,255,0.4)] backdrop-blur-sm"
        >
          <div className="absolute w-2 h-2 rounded-full bg-white animate-pulse"></div>
          <svg className="absolute w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
            <path id="curve" d="M 50 50 m -35 0 a 35 35 0 1 1 70 0 a 35 35 0 1 1 -70 0" fill="transparent" />
            <text className="text-[10px] fill-white tracking-[2px] uppercase">
              <textPath href="#curve" startOffset="0%">
                Visit Project • Visit Project •
              </textPath>
            </text>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Desktop Mockup Feature ---
function DesktopMockup({ project }: { project: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, rotateX: -10, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`cursor-hover-target w-full h-full max-h-[600px] lg:max-h-[650px] rounded-[24px] md:rounded-[36px] overflow-hidden border border-white/10 bg-gradient-to-br ${project.gradient} shadow-[0_40px_80px_rgba(0,0,0,0.8)] flex flex-col cursor-none relative perspective-[1200px] group`}
    >
      <a 
        href={project.link || "#"} 
        target="_blank" 
        rel="noopener noreferrer"
        className="absolute inset-x-4 inset-y-6 md:inset-x-8 md:inset-y-10 bg-black/60 rounded-[12px] md:rounded-[20px] border border-white/10 shadow-[inset_0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md flex flex-col overflow-hidden z-20 group-hover:scale-[1.02] transition-transform duration-500 cursor-none"
      >
        {/* Browser Header Bar */}
        <div className="flex items-center gap-1.5 md:gap-2 px-3 md:px-5 py-3 border-b border-white/5 bg-white/5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          <div className="ml-auto w-24 md:w-48 h-3 md:h-4 bg-white/5 rounded-full flex items-center px-3">
             <div className="w-full h-1 bg-white/10 rounded-full"></div>
          </div>
        </div>
        
        {/* Main Interface */}
        <div className="flex-1 flex flex-col relative overflow-hidden bg-black/40">
          {project.image ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full p-2 md:p-4"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-top rounded-lg border border-white/5 shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="px-6 py-2.5 bg-white text-black font-bold rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                   Visit Site <ExternalLink size={16} />
                 </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
              <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-30 pointer-events-none rounded-b-[20px]`}></div>
              <Terminal size={56} className="text-white/30 mb-8 drop-shadow-2xl z-10" />
              <h4 className="text-white font-extrabold text-2xl md:text-3xl lg:text-4xl tracking-widest uppercase text-center mb-6 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] px-4 z-10">
                {project.imagePlaceholder}
              </h4>
              <p className="text-gray-400 text-sm md:text-base text-center max-w-[80%] mb-12 leading-relaxed hidden md:block z-10">
                Seamless industry-standard web dashboard interface. Built for performance and designed for massive scale.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center w-full max-w-md px-4 z-10">
                <div className="flex-1 h-12 border border-white/20 bg-white/10 rounded-full flex items-center justify-center text-xs tracking-wider font-bold text-white shadow-xl hover:bg-white/20 transition-all">View Details &rarr;</div>
              </div>
            </div>
          )}
        </div>
        
        {/* Desktop Interface Footer metrics */}
        {!project.image && (
          <div className="mt-auto px-6 py-4 md:py-5 border-t border-white/5 grid grid-cols-3 gap-4 text-center bg-black/60 backdrop-blur-md z-10">
             <div><span className="block text-white font-bold md:text-lg">24/7</span><span className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-widest">Support</span></div>
             <div><span className="block text-white font-bold md:text-lg">Free</span><span className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-widest">Access</span></div>
             <div><span className="block text-white font-bold md:text-lg">V1</span><span className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-widest">In Dev</span></div>
          </div>
        )}
      </a>
    </motion.div>
  );
}

// --- Main Scroll-driven Layout ---
export default function ProjectsShowcase() {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="relative w-full pb-20">
      <CustomCursor />

      {/* Header aligned with the rest of the page */}
      <div className="flex items-center gap-4 mb-10 md:mb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-500 uppercase">
          Venture Showcase
        </h2>
        <div className="h-[2px] bg-gradient-to-r from-white/20 to-transparent flex-grow rounded-full"></div>
      </div>

      {/* Layout Split Container */}
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-6 md:px-12 gap-8 lg:gap-16 relative">
        
        {/* LEFT COLUMN: SCROLLING TEXT */}
        <div className="w-full md:w-5/12 flex flex-col relative z-10 lg:pr-10">
          
          {/* Vertical Progress Line (In between columns) */}
          <div className="absolute right-[-1rem] lg:right-[-2rem] xl:right-[-3rem] top-0 bottom-0 hidden md:block">
            <div className="sticky top-1/4 h-[50vh] w-[2px] bg-white/5 rounded-full">
              {/* Animated Bar Height */}
              <motion.div 
                className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-[#f05033] to-yellow-500 rounded-full"
                animate={{ 
                  height: `${(100 / projects.length) * (activeProject + 1)}%`
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              {/* Tracking Knob (Avatar / Dot) */}
              <motion.div 
                className="absolute w-8 h-8 rounded-full bg-[#111] border-[3px] border-[#222] flex items-center justify-center overflow-hidden z-20 -translate-x-1/2 left-[1px] shadow-[0_0_15px_rgba(240,80,51,0.5)] pointer-events-none"
                animate={{ 
                  top: `calc(${(100 / projects.length) * (activeProject + 1)}% - 16px)`
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="w-full h-full bg-gradient-to-tr from-[#f05033]/80 to-yellow-500/80 rounded-full backdrop-blur-sm" />
                <div className="absolute w-[6px] h-[6px] bg-white rounded-full animate-pulse"></div>
              </motion.div>
            </div>
          </div>

          {/* Render individual text blocks that naturally stretch to force layout scrolling */}
          <div className="flex flex-col w-full pb-[10vh]">
            {projects.map((proj, idx) => (
              <ProjectTextBlock 
                  key={idx} 
                  project={proj} 
                  index={idx} 
                  setActiveProject={setActiveProject} 
                  isActive={activeProject === idx}
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY VISUALS */}
        <div className="hidden md:flex w-full md:w-7/12 sticky top-32 h-[calc(100vh-200px)] max-h-[700px] flex-col justify-center items-center">
          <AnimatePresence mode="wait">
             <DesktopMockup key={activeProject} project={projects[activeProject]} />
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

// Separate component handles intersecting its own padding range naturally down the page.
function ProjectTextBlock({ project, index, setActiveProject, isActive }: any) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Use a balanced margin so changes occur exactly as the block's vertical center aligns
  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (isInView) {
      setActiveProject(index);
    }
  }, [isInView, index, setActiveProject]);

  return (
    <div ref={ref} className={`min-h-screen md:min-h-[85vh] flex flex-col justify-center py-20 pr-4 transition-all duration-700 ${isActive ? 'opacity-100 scale-100' : 'opacity-30 scale-95'}`}>
      {project.tag && (
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-cyan-400" />
          <span className="text-[10px] uppercase tracking-[3px] font-bold text-cyan-400/80">
            {project.tag}
          </span>
        </div>
      )}
      <div className={`flex items-center gap-4 mb-6 ${project.tag ? 'mt-0' : 'mt-8 md:mt-0'}`}>
        <div className={`w-8 h-1 ${project.themeDash}`}></div>
        <h3 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
          {project.title}
        </h3>
      </div>
      
      <p className="text-gray-400 font-light text-base lg:text-[17px] mb-10 leading-relaxed max-w-[95%]">
        🚀 {project.description}
      </p>

      <div className="space-y-5 mb-12 text-[14px] lg:text-[15px]">
        {project.features.map((feature: string, i: number) => (
          <div key={i} className="flex items-start gap-4">
            <Sparkles className="w-[18px] h-[18px] text-[#f05033] flex-shrink-0 mt-[2px]" strokeWidth={2} />
            <span className="text-gray-300 font-light leading-relaxed">{feature}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2.5 mt-auto pb-4">
        {project.tech.map((tech: string, i: number) => (
          <span key={i} className="flex items-center gap-2 px-3 py-[5px] bg-[#111] border border-white/10 text-gray-300 text-[11px] rounded-full font-medium transition-colors hover:bg-white/5 hover:border-white/20">
            {getTechIcon(tech)}
            {tech}
          </span>
        ))}
      </div>

      {/* Mobile Inline Mockup (Displays under text on mobile, hidden on desktop) */}
      <div className="md:hidden w-full mt-12 h-[400px] sm:h-[500px] relative">
        <DesktopMockup project={project} />
      </div>
    </div>
  );
}
