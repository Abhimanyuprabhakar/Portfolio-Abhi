"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { GraduationCap, Building2, BookOpen } from "lucide-react";

// Robust data including safe full Tailwind typography/border classes.
const educationData = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology (CSE)",
    date: "Aug 2023 – Present",
    icon: <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" strokeWidth={2} />,
    colorClass: "text-cyan-400",
    hoverBorderClass: "hover:border-cyan-500/50",
    hoverShadowClass: "hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
    bgGlowClass: "to-cyan-500/5",
    connectorClass: "group-hover:bg-cyan-500/80"
  },
  {
    institution: "JANTA College",
    location: "Samastipur, Bihar",
    degree: "Intermediate (PCM)",
    date: "Mar 2021 – May 2023",
    icon: <Building2 className="w-5 h-5 md:w-6 md:h-6 text-purple-400" strokeWidth={2} />,
    colorClass: "text-purple-400",
    hoverBorderClass: "hover:border-purple-500/50",
    hoverShadowClass: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
    bgGlowClass: "to-purple-500/5",
    connectorClass: "group-hover:bg-purple-500/80"
  },
  {
    institution: "S.D.S.V.M Sainik School",
    location: "Samastipur, Bihar",
    degree: "Matriculation",
    date: "Mar 2020 – May 2021",
    icon: <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-orange-400" strokeWidth={2} />,
    colorClass: "text-orange-400",
    hoverBorderClass: "hover:border-orange-500/50",
    hoverShadowClass: "hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]",
    bgGlowClass: "to-orange-500/5",
    connectorClass: "group-hover:bg-orange-500/80"
  }
];

// Single Node Component resolving the Left / Right staggered alignment
const TimelineNode = ({ item, index }: { item: any; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  
  // Even nodes sit heavily on the right. Odd nodes sit gracefully on the left.
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`mb-16 md:mb-24 flex justify-between items-center w-full ${!isEven ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}>
       
       {/* Dead space forcing alternating layout logic smoothly on desktop screens */}
       <div className="hidden md:block md:w-5/12"></div>
       
       {/* Circle Node physically on the Timeline */}
       <div className="z-20 absolute left-[30px] md:left-1/2 -translate-x-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#0a0a0a] border-[3px] border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] flex items-center justify-center">
         {item.icon}
       </div>
       
       {/* Functional Card Content Frame */}
       <motion.div 
         initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
         animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: isEven ? 50 : -50, y: 20 }}
         transition={{ duration: 0.6, type: "spring", bounce: 0.4, delay: 0.1 }}
         className="w-full md:w-5/12 pl-[70px] md:pl-0 relative"
       >
         {/* Render visually dynamic backdrop panels containing Glassmorphism rules */}
         <div className={`p-6 md:p-8 bg-[#0f0f0f]/80 backdrop-blur-xl border border-white/5 rounded-2xl md:rounded-3xl ${item.hoverBorderClass} ${item.hoverShadowClass} hover:-translate-y-2 transition-all duration-500 relative group`}>
            
            {/* The micro-connector drawing a bridge directly from the panel frame to the timeline spine. */}
            <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-white/5 ${!isEven ? 'right-full' : 'left-full'} ${item.connectorClass} transition-colors duration-500`}></div>

            <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-wide mb-2">{item.institution}</h3>
            
            <p className={`${item.colorClass} font-semibold text-[15px] md:text-lg mb-1 tracking-wide`}>
                {item.degree}
            </p>
            
            <div className="flex flex-col xl:flex-row xl:items-center justify-between mt-6 gap-3">
              <span className="text-xs font-semibold text-gray-400 bg-white/5 px-3 py-1.5 rounded-full w-max tracking-widest uppercase">
                  {item.date}
              </span>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{item.location}</span>
            </div>

            {/* A hidden glow gradient that fully sweeps over the card boundary subtly when hovered over. */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-transparent ${item.bgGlowClass} rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
         </div>
       </motion.div>
    </div>
  );
};

export default function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Wire up the framer motion scroll hooks strictly to this container. 
  // Renders a smooth decimal ratio representing current user scroll depth perfectly corresponding to spine boundaries.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative w-full pb-20 pt-10" ref={containerRef}>
      
      <div className="flex flex-col items-center mb-24 md:mb-32">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600 mb-4 uppercase">
          Education Journey
        </h2>
        <div className="w-24 md:w-32 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent rounded-full shadow-[0_0_15px_rgba(34,211,238,0.6)]"></div>
      </div>

      <div className="relative flex flex-col w-full h-full max-w-5xl mx-auto px-4 md:px-0">
        
        {/* Background Static Line marking the entire span */}
        <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 rounded-full"></div>
        
        {/* Animated Fill Line actively generating corresponding to the scroll wheel scale */}
        <motion.div 
          style={{ height: lineHeight }} 
          className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-cyan-500 via-purple-500 to-orange-500 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)] origin-top hidden md:block"
        />

        {/* Traveling Light/Dot Tracker strictly following the scroll parameters. Mobile hidden to maintain UI cleanliness. */}
        <motion.div 
          style={{ top: lineHeight }}
          className="absolute left-[30px] md:left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-black border-[3px] border-white shadow-[0_0_20px_rgba(255,255,255,0.8)] z-30 hidden md:block -mt-3"
        >
           <div className="w-full h-full bg-cyan-400 rounded-full animate-ping opacity-60"></div>
        </motion.div>

        {/* Timeline Dynamic Nodes */}
        <div className="relative z-10 pt-4">
          {educationData.map((item, index) => (
            <TimelineNode key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
