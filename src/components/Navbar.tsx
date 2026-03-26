"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastY && latest > 50) setHidden(true);
    else setHidden(false);
    setLastY(latest);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-2xl"
    >
      <div className="relative w-full rounded-full">
        {/* Animated Glowing Neon Border */}
        <div className="absolute -inset-[1.5px] rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-violet-500 opacity-30 blur-[4px] animate-pulse pointer-events-none" />
        
        <nav className="relative flex items-center justify-between px-6 py-2.5 rounded-full bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 shadow-xl">
          <div className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-gray-400 uppercase">
            {["Home", "Tech Stack", "Projects", "Education", "Certificates"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="relative hover:text-white transition-colors duration-300 group">
                {item}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-cyan-400/80 transition-all duration-300 group-hover:w-full rounded-full shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              </a>
            ))}
          </div>
          
          <div className="flex w-full md:w-auto justify-center md:justify-end items-center gap-3">
            <a href="https://github.com/Abhimanyuprabhakar" target="_blank" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all border border-transparent hover:border-white/20 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] group">
              <Github size={16} className="text-gray-300 group-hover:text-white" />
            </a>
            <a href="https://www.linkedin.com/in/abhimanyu-prabhakar-0699a7298/" target="_blank" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all border border-transparent hover:border-white/20 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] group">
              <Linkedin size={16} className="text-gray-300 group-hover:text-white" />
            </a>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
