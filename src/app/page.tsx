"use client";

import { useEffect, useState, useRef } from "react";
import { useMotionValue, useTransform, animate, useAnimation, AnimatePresence, useScroll } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, ChevronRight, Terminal } from "lucide-react";
import { AntiGravityCanvas } from "@/components/ui/particle-effect-for-hero";
import AnimatedBackground from "@/components/AnimatedBackground";
import TechStack from "@/components/TechStack";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import EducationTimeline from "@/components/EducationTimeline";
import Certifications from "@/components/Certifications";
import ContactSection from "@/components/ContactSection";
import { motion, Variants } from "framer-motion";

const AnimatedCounter = ({ from, to, delay, suffix = "" }: { from: number, to: number, delay: number, suffix?: string }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);

  useEffect(() => {
    const controls = animate(count, to, {
      delay,
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [count, delay, to]);

  return <motion.span>{rounded}</motion.span>;
};

const letterVariants: Variants = {
  hidden: {
    opacity: 0,
    rotateX: 90,
    y: 50
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 10
    }
  }
};

const ScrambleName = ({ text }: { text: string }) => {
  const letters = Array.from(text);
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  const handleHover = async () => {
    await controls.start("hidden");
    controls.start("visible");
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.08 } 
    }
  };
  
  const letterVariants: Variants = {
    hidden: { opacity: 0, rotateX: -90, y: 20 },
    visible: { 
      opacity: 1, 
      rotateX: 0, 
      y: 0, 
      transition: { type: "spring" as const, stiffness: 200, damping: 10 } 
    }
  };

  return (
    <div 
      onMouseEnter={handleHover}
      className="flex items-center mb-4 cursor-pointer"
    >
      <motion.h1 
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none text-white flex items-center drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        style={{ letterSpacing: "-0.02em", perspective: 1000 }}
      >
        {letters.map((letter, i) => (
          <motion.span 
            key={i} 
            variants={letterVariants} 
            className="inline-block origin-bottom"
          >
            {letter}
          </motion.span>
        ))}
      </motion.h1>
    </div>
  );
};

const TypewriterRole = () => {
  const roles = [
    "turn ideas into scalable systems",
    "solve complex problems with simple solutions",
    "build fast and reliable full-stack apps",
    "design user-focused digital experiences"
  ];
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;
    
    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && text === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 500);
    } else {
      timeout = setTimeout(() => {
        setText(
          isDeleting 
            ? currentRole.substring(0, text.length - 1)
            : currentRole.substring(0, text.length + 1)
        );
      }, isDeleting ? 40 : 80); 
    }
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <div className="h-[40px] md:h-[50px] flex items-center mb-6 overflow-hidden">
      <h2 className="text-[14px] xs:text-[15px] sm:text-lg md:text-xl lg:text-2xl font-semibold flex items-center tracking-tight leading-none whitespace-nowrap">
        <span className="text-white/80 mr-2 mb-0.5">I</span>
        <span className="text-white">
          {text}
        </span>
        <motion.span 
          animate={{ opacity: [1, 0, 1] }} 
          transition={{ duration: 0.8, repeat: Infinity }} 
          className="inline-block w-[2px] md:w-[3px] h-[0.9em] bg-cyan-400 ml-1.5 shadow-[0_0_10px_rgba(34,211,238,0.5)] self-center"
        />
      </h2>
    </div>
  );
};

// Advanced SVG Robot Component to simulate 3D floating assistant
const AssistantRobot = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const waveControls = useAnimation();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1; 
      const y = (e.clientY / innerHeight) * 2 - 1; 
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    
    // Initial Wave Animation
    const triggerWave = async () => {
      await waveControls.start({
        rotateZ: [0, -60, 20, -50, 10, -40, 0],
        transition: { duration: 2.5, ease: "easeInOut" }
      });
    };
    setTimeout(triggerWave, 500);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, waveControls]);

  // Trigger wave on hover manually
  const handleHoverStart = () => {
    if (isHovered) return;
    setIsHovered(true);
    waveControls.start({
      rotateZ: [0, -60, 20, -50, 10, -40, 0],
      transition: { duration: 2.5, ease: "easeInOut" }
    });
  };

  // Parallax Transforms
  const headRotateX = useTransform(mouseY, [-1, 1], [15, -15]);
  const headRotateY = useTransform(mouseX, [-1, 1], [-25, 25]);
  const eyeX = useTransform(mouseX, [-1, 1], [-12, 12]);
  const eyeY = useTransform(mouseY, [-1, 1], [-12, 12]);
  
  return (
    <motion.div 
      initial={{ y: 0 }}
      animate={{ y: [-15, 15, -15], filter: ["hue-rotate(0deg)", "hue-rotate(360deg)"] }}
      transition={{ 
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        filter: { duration: 20, repeat: Infinity, ease: "linear" }
      }}
      className="relative w-[350px] h-[450px] mx-auto flex flex-col items-center justify-center cursor-pointer group [perspective:1000px] scale-110 md:scale-125 -mt-8 md:-mt-16"
      onMouseEnter={handleHoverStart}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Pulse Glow */}
      <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-[80px] group-hover:bg-cyan-400/25 transition-colors duration-700 animate-pulse z-[-2]"></div>

      {/* Speech Bubble */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute top-0 right-4 bg-white text-black px-5 py-2.5 rounded-2xl rounded-bl-sm font-bold text-xl shadow-[0_0_25px_rgba(255,255,255,0.6)] z-50 pointer-events-none"
          >
            Hyee! 👋
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        style={{ rotateX: headRotateX, rotateY: headRotateY }}
        className="relative flex flex-col items-center justify-center [transform-style:preserve-3d] z-10 w-full mt-10"
      >
        {/* Head */}
        <div className="relative w-56 h-56 rounded-full bg-gradient-to-br from-gray-600 via-[#111] to-black shadow-[inset_-10px_-10px_30px_rgba(0,0,0,0.9),_0_20px_40px_rgba(0,0,0,0.8)] z-10 flex items-center justify-center">
          
          {/* Top-left Glossy Highlight */}
          <div className="absolute top-4 left-6 w-20 h-10 bg-white/20 rounded-[50%] blur-[2px] transform -rotate-12 pointer-events-none"></div>

          {/* Left Ear */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-20 bg-[#111] rounded-l-full border-l-[4px] border-y-[2px] border-cyan-400 shadow-[0_0_20px_cyan,_inset_0_0_10px_rgba(0,0,0,1)] z-[-1]"></div>
          
          {/* Right Ear */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-20 bg-[#111] rounded-r-full border-r-[4px] border-y-[2px] border-cyan-400 shadow-[0_0_20px_cyan,_inset_0_0_10px_rgba(0,0,0,1)] z-[-1]"></div>

          {/* Face Plate */}
          <div className="relative w-44 h-44 bg-gradient-to-b from-[#0a0a0a] to-[#000] rounded-full shadow-[inset_0_10px_20px_rgba(0,0,0,1),_0_0_15px_rgba(255,255,255,0.05)] border border-white/5 flex flex-col items-center justify-center overflow-hidden">
            {/* Inner Face Gloss */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/5 rounded-t-full pointer-events-none"></div>
            
            {/* Eyes and Mouth Container (Tracks Mouse) */}
            <motion.div style={{ x: eyeX, y: eyeY }} className="flex flex-col items-center justify-center mt-2 z-10 w-full">
              {/* Eyes (n n shape) */}
              <div className="flex gap-10">
                <div className="w-10 h-12 border-t-[8px] border-x-[8px] border-cyan-400 border-b-0 rounded-t-full drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-pulse"></div>
                <div className="w-10 h-12 border-t-[8px] border-x-[8px] border-cyan-400 border-b-0 rounded-t-full drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-pulse"></div>
              </div>

              {/* Smile */}
              <div className="w-16 h-7 border-b-[7px] border-cyan-400 rounded-b-full mt-3 drop-shadow-[0_5px_15px_rgba(34,211,238,0.8)]"></div>
            </motion.div>
          </div>
        </div>

        {/* Body */}
        <div className="relative w-40 h-36 bg-gradient-to-br from-gray-700 via-[#111] to-black rounded-b-[70px] rounded-t-[40px] -mt-6 shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.9),_0_10px_30px_rgba(0,0,0,0.5)] flex justify-center pt-8 z-0">
          {/* Glowing Chest Ring */}
          <div className="w-14 h-14 rounded-full border-[5px] border-cyan-400 shadow-[0_0_20px_cyan,_inset_0_0_15px_cyan]"></div>
        </div>

      </motion.div>

      {/* Left Arm (Idle Base) */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute left-8 top-[240px] flex flex-col items-center z-[-1]"
      >
        <div className="w-10 h-20 bg-gradient-to-b from-gray-700 to-[#111] rounded-full shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.8)] transform rotate-12"></div>
        <div className="w-10 h-24 bg-gradient-to-b from-[#111] to-black rounded-full shadow-[inset_-2px_-2px_10px_rgba(0,0,0,0.9)] -mt-6 transform -rotate-12"></div>
      </motion.div>

      {/* Right Arm (Waving Origin) */}
      <motion.div 
        animate={waveControls}
        style={{ originY: 0.1, originX: 0.5 }}
        className="absolute right-8 top-[240px] flex flex-col items-center z-20"
      >
        <div className="w-10 h-20 bg-gradient-to-b from-gray-700 to-[#111] rounded-full shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.8)] transform -rotate-12 relative z-10"></div>
        <div className="w-10 h-24 bg-gradient-to-b from-[#111] to-black rounded-full shadow-[inset_-2px_-2px_10px_rgba(0,0,0,0.9)] -mt-8 transform rotate-[35deg] origin-top flex items-end justify-center pb-2">
            <div className="w-6 h-6 bg-cyan-400/20 rounded-full shadow-[0_0_15px_cyan] blur-[2px]"></div>
        </div>
      </motion.div>
      
    </motion.div>
  );
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

export default function Home() {
  return (
    <main className="min-h-screen pt-[100px] pb-24 px-6 md:px-12 max-w-7xl mx-auto selection:bg-white/20">

      {/* 1. HERO SECTION (Split Screen) */}
      <section id="home" className="relative min-h-[calc(100vh-100px)] flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 mb-16 md:mb-24 mt-0">
        
        {/* Confined Hero Background Effects */}
        <div className="absolute inset-0 z-[0] overflow-hidden bg-grid -mx-6 md:-mx-12 pointer-events-auto border-b border-white/5">
          <div className="absolute inset-0 pointer-events-auto">
            <AntiGravityCanvas />
          </div>
          <AnimatedBackground />
        </div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="flex-1 w-full order-2 md:order-1 flex justify-center relative z-10 pointer-events-none">
          <AssistantRobot />
        </motion.div>
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex-1 w-full order-1 md:order-2 relative z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <p className="text-gray-400 font-bold tracking-[0.3em] text-[10px] uppercase flex items-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-cyan-500/30"></span>
              Mission // Vision
            </p>
            
            <ScrambleName text="Abhimanyu" />
            <TypewriterRole />

            <p className="text-gray-500 mb-10 max-w-lg leading-relaxed font-light backdrop-blur-sm rounded-lg">
              A passionate Computer Science student and Full-Stack Developer specializing in Java, the MERN stack, and core problem-solving via DSA. I build clean, high-performance web applications.
            </p>

            <div className="grid grid-cols-3 gap-2 mb-10 border-y border-white/10 py-8 relative group/stats bg-black/20 backdrop-blur-md rounded-2xl pointer-events-auto">
              {/* Background Glow */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1/2 bg-white/5 blur-2xl rounded-full opacity-0 group-hover/stats:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              <a href="https://leetcode.com/" target="_blank" className="flex flex-col items-center justify-center group cursor-pointer hover:scale-105 transition-all duration-300 z-10 px-2 py-2">
                <span className="text-4xl md:text-5xl font-bold text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] transition-all">
                  <AnimatedCounter from={0} to={200} delay={1} suffix="+" />
                </span>
                <span className="text-[10px] md:text-xs text-gray-500 mt-3 font-medium text-center uppercase tracking-widest group-hover:text-gray-300 transition-colors">DSA Solved</span>
              </a>

              <a href="#projects" className="flex flex-col items-center justify-center border-x border-white/10 group cursor-pointer hover:scale-105 transition-all duration-300 z-10 px-2 py-2">
                <span className="text-4xl md:text-5xl font-bold text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] transition-all">
                  <AnimatedCounter from={0} to={5} delay={1} suffix="+" />
                </span>
                <span className="text-[10px] md:text-xs text-gray-500 mt-3 font-medium text-center uppercase tracking-widest group-hover:text-gray-300 transition-colors">Projects</span>
              </a>

              <a href="#tech-stack" className="flex flex-col items-center justify-center group cursor-pointer hover:scale-105 transition-all duration-300 z-10 px-2 py-2">
                <span className="text-4xl md:text-5xl font-bold text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] transition-all">
                  <AnimatedCounter from={0} to={5} delay={1} suffix="+" />
                </span>
                <span className="text-[10px] md:text-xs text-gray-500 mt-3 font-medium text-center uppercase tracking-widest group-hover:text-gray-300 transition-colors">Technologies</span>
              </a>
            </div>

            <div className="flex items-center gap-4 mt-6 pointer-events-auto">
              <a href="#contact" className="px-8 py-3.5 bg-white text-black font-bold rounded-full hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all duration-300">
                Contact Me
              </a>
              <a
                href="https://drive.google.com/file/d/1uQ5Z5rKAS-IqLW-GxgCmWqdDnDW2N_uN/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-3.5 font-bold rounded-full overflow-hidden border border-cyan-500/40 text-white hover:border-cyan-400/70 hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 group-hover:from-cyan-500/30 group-hover:to-purple-500/30 transition-all duration-300" />
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <span className="relative z-10">Resume</span>
              </a>
              <a href="https://github.com/Abhimanyuprabhakar" target="_blank" className="p-3.5 bg-white/5 border border-white/5 hover:border-white/20 rounded-full hover:scale-105 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300 backdrop-blur-sm">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/abhimanyu-prabhakar-0699a7298/" target="_blank" className="p-3.5 bg-white/5 border border-white/5 hover:border-white/20 rounded-full hover:scale-105 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300 backdrop-blur-sm">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. TECH STACK */}
      <motion.section id="tech-stack" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-24">
        <TechStack />
      </motion.section>

      {/* 3. PROJECTS SHOWCASE */}
      <section id="projects" className="mb-24 mt-32">
        <ProjectsShowcase />
      </section>

      {/* 4. EDUCATION & CERTIFICATES */}
      <section id="education" className="mb-20">
        <EducationTimeline />
      </section>

      {/* CERTIFICATIONS SECTION */}
      <motion.section id="certificates" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-12">
        <Certifications />
      </motion.section>

      {/* 5. CONTACT */}
      <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-16">
        <ContactSection />
      </motion.section>

      <footer className="text-center pb-8 text-gray-600 text-sm flex flex-col items-center gap-2">
        <div className="w-10 h-px bg-white/10 mb-4"></div>
        <p>Built exclusively in monochrome. Powered by Next.js & Framer Motion.</p>
        <p className="font-medium text-gray-500">© 2026 Abhimanyu Prabhakar. All rights reserved.</p>
      </footer>

    </main>
  );
}
