import React from "react";
import { motion } from "framer-motion";

const icons = {
  java: (
    <svg viewBox="0 0 256 256" width="24" height="24" fill="#f89820">
      <path d="M129.5 83.1c..."/> {/* Simplified Java coffee cup using a simpler representation to keep code clean */}
      <path d="M117.8 190.1c11.5 5.5 29.5 7.1 53 1.9 2.5-13.6-5.8-21.6-11.2-25.6-8.5-6.2-19.3-5-29.2-3.8-19.6 2.3-24.3 12.3-25.4 18.5-1.1 6 .8 10 12.8 9zm52.4-71.1c-14.7-2.7-32.9 6-41.2 16.5-6.7 8.3-5.3 16.4-3.6 20.3 3.6 8 13.9 14.7 26.6 12.6 15.3-2.5 24.5-9.4 27.6-18.7 3.5-10.3-2.3-20-9.4-30.7zM102.3 84.8c11-9.5 32-5.7 44-3.7 3.5.6 7-3 6.6-6.5-1.5-12.7-18.4-12.5-27-10.9-10.7 2-23.7 8.2-26.6 13.7-2.3 4.3-.9 7.7 3 7.4zm54.3-15.6c13.7-8.3 13.6-18 11.2-25.6-2-6.5-7.6-8-12.1-9.4-4.8-1.5-16.7-1.3-26.1 4-3.2 1.8-8.2 5.5-8.5 9-.4 4.5 5 6.9 8.2 7.7 5.8 1.5 16.1 3 27.3 14.3z"/>
    </svg>
  ),
  js: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#F7DF1E">
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.092-.206-.107-.601.436-.88.636-.328 1.855-.268 2.528.163l1.192-2.302c-1.393-1.085-3.957-1.428-5.385-.644-1.844.97-2.072 2.768-1.921 3.585.27 1.48 1.637 2.155 3.018 2.62.91.312 1.564.488 1.619 1.077.067.728-.696 1.082-1.633 1.02a3.84 3.84 0 0 1-2.583-1.39l-1.396 2.158c1.372 1.5 3.738 1.708 5.437.935 2.029-1.002 2.213-3.265 2.052-3.804zM8.91 18.24c.734-.336 1.134-.9 1.15-1.942V7.12H6.992v8.665c-.017 1.557-.905 1.798-1.635 1.66-1.125-.137-1.408-.854-1.429-1.028H.64c.068 1.536 1.156 3.197 3.301 3.82 1.474.434 3.71-.059 4.97-1.997z"/>
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#3776AB">
      <path d="M11.9 0c-2.4 0-2.3 1-2.3 1s-.1 1.2 1.3 1.2c1.4.1 2.4.1 2.4.1s1.3-.1 1.3-1.6c0-1.4-1.3-1.4-2.7-1.4v.7zm-2.4 2.8c-1.4 0-3.6.2-4.5 1.1s-1.1 2.3-1.1 4.5v1.1s.1 2.4 1.1 3.4 3.1 1.1 4.5 1.1h1.1v-2.3s0-2.4-1.1-3.4-3.4-1.1-4.5-1.1v-.1c0-1.3 1.1-2.3 2.3-2.3s2.3 1.1 2.3 2.3v1.1h2.2v-1.1c0-2.2-.2-3.6-1.1-4.5s-3.1-1.1-4.5-1.1v.1zm6.7 3.4c-1.4 0-2.4.1-2.4.1s-1.3.1-1.3 1.6c0 1.4 1.3 1.4 2.7 1.4h1.1v-.8c1.4 0 2.3-1 2.3-1s.1-1.2-1.3-1.2c-1.1-.1-1.1-.1-1.1-.1zm1.2 4.4v2.3s0 2.4 1.1 3.4 3.4 1.1 4.5 1.1v.1c0 1.3-1.1 2.3-2.3 2.3s-2.3-1.1-2.3-2.3v-1.1H13v1.1c0 2.2.2 3.6 1.1 4.5s3.1 1.1 4.5 1.1 3.6-.2 4.5-1.1 1.1-2.3 1.1-4.5v-1.1s-.1-2.4-1.1-3.4-3.1-1.1-4.5-1.1h-2.2v.1zM18.7 18.6c.4 0 .7.3.7.8s-.3.7-.7.7-.7-.3-.7-.7.3-.8.7-.8z"/>
    </svg>
  ),
  react: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="24" height="24">
      <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFFFFF">
      <path d="M11.987.014A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12 12 12 0 00-12-12zm4.187 18.06l-6.726-9.06v9.06H7.902V6.012h1.666l6.634 8.948V6.012h1.546v12.062h-1.574z"/>
    </svg>
  ),
  node: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#339933">
      <path d="M11.884 0l-10.42 6v12.001l10.42 6 10.42-6V6l-10.42-6zm6.545 15.655l-6.545 3.77-6.545-3.77v-7.31l6.545-3.772 6.545 3.771v7.311z"/>
    </svg>
  ),
  express: (
    <div className="flex font-bold text-white text-sm" style={{fontFamily: 'arial'}}>ex</div>
  ),
  php: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#777bb4">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.68 14h-1.5l1.62-5.7h1.49l-1.61 5.7zm.83-2.61c-.48 0-.82-.37-.82-.87 0-.57.4-.92.88-.92.51 0 .83.37.83.86 0 .58-.4.93-.89.93zm2.5-3.09h-1.5l1.62-5.7h1.49l-1.61 5.7zm.83-2.61c-.48 0-.82-.37-.82-.87 0-.57.4-.92.88-.92.51 0 .83.37.83.86 0 .58-.4.93-.89.93z"/>
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#47A248">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1 18c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z"/>
    </svg>
  ),
  mysql: (
    <div className="flex font-bold text-[#4479A1] text-sm" style={{fontFamily: 'arial'}}>SQL</div>
  ),
  aws: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#FF9900">
      <path d="M11.5 17c-1.5 0-3-.5-4-1.5-1.5-1.5-2.5-4-2.5-6.5C5 6 7.5 4 10 4c2.5 0 5 1.5 6 3.5.5-1 1-2 2-2C16.5 2 13.5 1 10 1 5 1 2 5 2 9c0 4.5 3.5 10 9 10 2.5 0 5-1 7-2.5-1-.5-2-1.5-3-1.5-1 1-2 2-3.5 2z"/>
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#F05032">
      <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l3.28 3.28c.606-.2 1.282-.047 1.743.413.465.466.621 1.15.412 1.761l3.228 3.227c.617-.209 1.306-.05 1.77.414.604.603.604 1.582 0 2.188-.604.603-1.582.603-2.188 0-.46-.46-.615-1.137-.414-1.745l-3.238-3.237v4.616c.205.201.353.486.353.8V19.5c0 .604-.603 1.582-1.206 1.582-.604 0-1.582-.978-1.582-1.582v-4.595c0-.315.148-.598.353-.8V7.575L2.834 15.35c-.603.603-.603 1.582 0 2.188l10.48 10.48c.604.604 1.582.604 2.188 0l8.044-8.044c.603-.604.603-1.585 0-2.19z"/>
    </svg>
  ),
  linux: (
    <div className="flex font-bold text-[#FCC624] text-sm" style={{fontFamily: 'arial'}}>UX</div>
  ),
  html: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#E34F26">
      <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm9.4 10.8h5.3l-.3 3.6-3.9 1-3.9-1-.2-2.1H5.8l.5 4.6 5.6 1.6 5.6-1.5.8-8h-8l-.1-1.6z"/>
    </svg>
  ),
  css: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#1572B6">
      <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm9.4 10.8h5.3l-.3 3.6-3.9 1-3.9-1-.2-2.1H5.8l.5 4.6 5.6 1.6 5.6-1.5.8-8h-8l-.1-1.6z"/>
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#06B6D4">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
    </svg>
  ),
  rest: (
    <div className="flex font-bold text-[#009688] text-sm" style={{fontFamily: 'arial'}}>{`{}`}</div>
  ),
  dsa: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#00BCD4">
      <path d="M12 2L4 6v8l8 8 8-8V6L12 2zm0 3.5L17.5 8 12 10.5 6.5 8 12 5.5zm-1 15v-6.5L6.5 11v6l4.5 3.5zm2 0l4.5-3.5V11l-4.5 3v7.5z"/>
    </svg>
  )
};

const row1 = [
  { name: "Java", icon: icons.java, color: "#f89820" },
  { name: "JavaScript", icon: icons.js, color: "#F7DF1E" },
  { name: "Node.js", icon: icons.node, color: "#339933" },
  { name: "Express", icon: icons.express, color: "#ffffff" },
  { name: "PHP", icon: icons.php, color: "#777bb4" },
  { name: "Python", icon: icons.python, color: "#3776AB" },
];

const row2 = [
  { name: "MongoDB", icon: icons.mongodb, color: "#47A248" },
  { name: "MySQL", icon: icons.mysql, color: "#4479A1" },
  { name: "AWS", icon: icons.aws, color: "#FF9900" },
  { name: "Git", icon: icons.git, color: "#F05032" },
  { name: "Linux", icon: icons.linux, color: "#FCC624" },
];

const row3 = [
  { name: "HTML & CSS", icon: icons.html, color: "#E34F26" },
  { name: "Tailwind CSS", icon: icons.tailwind, color: "#06B6D4" },
  { name: "REST APIs", icon: icons.rest, color: "#009688" },
  { name: "DSA", icon: icons.dsa, color: "#00BCD4" },
];

const TechCard = ({ tech }: { tech: {name: string, icon: React.ReactNode, color: string } }) => {
  return (
    <div 
      className="relative flex items-center gap-3 px-6 py-4 bg-[#0a0a0a] rounded-2xl min-w-max hover:-translate-y-1 transition-all duration-300 group/card cursor-pointer overflow-hidden border border-white/5"
      style={{
        // Dynamically apply box-shadow to hover state using CSS inline overriding. 
        // We use a CSS variable to pass the dynamic color safely into the hover effects.
        '--hover-color': tech.color,
      } as any}
    >
      {/* Moving gradient background for the premium shine effect */}
      <div className="absolute inset-0 z-0 animate-shine opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl border"
        style={{ borderColor: `color-mix(in srgb, var(--hover-color) 40%, transparent)` }}
      ></div>

      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover/card:opacity-10 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `0 0 30px var(--hover-color) inset` }}
      ></div>

      <div className="relative z-10 flex items-center justify-center w-6 h-6 group-hover/card:scale-110 transition-transform duration-300 drop-shadow-md">
        {tech.icon}
      </div>
      <span className="relative z-10 text-gray-300 font-medium group-hover/card:text-white transition-colors duration-300 text-sm md:text-base tracking-wide">
        {tech.name}
      </span>
    </div>
  );
};

export default function TechStack() {
  return (
    <div className="relative pt-2 pb-10 w-full">
      
      {/* Header Section */}
      <div className="mb-10 md:mb-12 relative cursor-default flex flex-col items-center text-center">
        {/* Ambient Glow behind heading */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/10 blur-[80px] pointer-events-none rounded-full"></div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_15px_rgba(34,211,238,0.2)] mb-3">
            Tech Stack
          </h2>
          <div className="w-24 md:w-32 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)] mb-4 md:mb-5"></div>
          <p className="text-sm md:text-base lg:text-lg font-light text-transparent bg-clip-text bg-gradient-to-r from-cyan-100 to-gray-400 max-w-xl leading-relaxed px-4">
            Building production-ready solutions using industry-standard tools and modern frameworks.
          </p>
        </motion.div>
      </div>

      {/* Scrolling Rows Area */}
      <div className="relative overflow-hidden -mx-6 md:-mx-12">
        {/* Gradient fade bounds */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none shadow-[inset_20px_0_40px_rgba(0,0,0,0.8)]"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none shadow-[inset_-20px_0_40px_rgba(0,0,0,0.8)]"></div>

        <div className="flex flex-col gap-8 relative">
        
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] px-4">
          {[...row1, ...row1, ...row1, ...row1].map((tech, index) => (
            <div key={`r1-${index}`} className="px-3">
              <TechCard tech={tech} />
            </div>
          ))}
        </div>

        {/* Row 2 (Reverse) */}
        <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused] -ml-20 px-4">
          {[...row2, ...row2, ...row2, ...row2].map((tech, index) => (
            <div key={`r2-${index}`} className="px-3">
              <TechCard tech={tech} />
            </div>
          ))}
        </div>

        {/* Row 3 */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] -ml-12 px-4">
          {[...row3, ...row3, ...row3, ...row3].map((tech, index) => (
            <div key={`r3-${index}`} className="px-3">
              <TechCard tech={tech} />
            </div>
          ))}
        </div>
        
      </div>
    </div>
    </div>
  );
}
