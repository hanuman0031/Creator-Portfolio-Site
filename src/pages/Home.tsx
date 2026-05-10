/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { 
  Video, 
  Gamepad2, 
  Share2, 
  Cpu, 
  Layers, 
  TrendingUp, 
  Users, 
  Youtube, 
  Instagram, 
  Mail, 
  ExternalLink, 
  ChevronDown,
  Monitor,
  Smartphone,
  Trophy,
  Calendar
} from "lucide-react";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const skills = [
  { 
    category: "Video Editing", 
    icon: <Video className="w-6 h-6" />, 
    items: ["Adobe Premiere Pro", "CapCut (Advanced)", "After Effects (Basic)", "InShot"],
    color: "neon-blue"
  },
  { 
    category: "Design & Tools", 
    icon: <Layers className="w-6 h-6" />, 
    items: ["Canva (Graphic Design)", "Thumbnails", "Mobile & PC Editing Tools"],
    color: "neon-purple"
  },
  { 
    category: "Social Media", 
    icon: <Share2 className="w-6 h-6" />, 
    items: ["YouTube Management", "Instagram Reels Optimization", "Trend Analysis", "Community Engagement"],
    color: "neon-green"
  },
  { 
    category: "Core Competencies", 
    icon: <Cpu className="w-6 h-6" />, 
    items: ["Gaming Content Creation", "Online Tournament Promotion", "Social Media Strategy", "Team Coordination"],
    color: "white"
  }
];

const experience = [
  {
    title: "Video Editor & Social Media Manager",
    company: "College Online Gaming Platform, Rajasthan",
    period: "Jan 2023 - Present",
    description: "Directed end-to-end management of video editing and social media operations. Produced high-quality reels, shorts, and gameplay highlights. Strategized digital campaigns, increasing participant turnout and engagement."
  },
  {
    title: "Content & Media Operations Associate",
    company: "Khelo India",
    period: "2023",
    description: "Played a pivotal role in digital media support and content operations for national-level sports events. Edited high-impact highlights and facilitated social media engagement strategies."
  }
];

const projects = [
  {
    title: "Gaming Tournament Management",
    description: "Successfully managed and promoted multiple college-level online gaming tournaments, overseeing both digital promotion and execution.",
    image: "/images/tournament-banner.png",
    type: "Tournament"
  },
  {
    title: "Content Consistency & Creation",
    description: "Maintained a consistent stream of gaming and event-based content across platforms, driving channel activity.",
    image: "/images/content-creation-banner.png",
    type: "Content"
  }
];

function GlitchOverlay() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setActive(true);
        setTimeout(() => setActive(false), 100);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none mix-blend-overlay opacity-20">
      <div className="absolute inset-0 bg-neon-blue translate-x-1" />
      <div className="absolute inset-0 bg-neon-purple -translate-x-1" />
    </div>
  );
}

function TypewriterName({ text }: { text: string }) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeNextChar = () => {
      if (index < text.length) {
        setTyped(text.slice(0, index + 1));
        index++;
        
        // Randomize speed to feel like raw human typing
        const isSpace = text[index - 1] === " " || text[index - 1] === "\n";
        const delay = isSpace ? 300 : Math.random() * 100 + 50; // Pause longer on spaces/newlines
        
        timeoutId = setTimeout(typeNextChar, delay);
      } else {
        setDone(true);
      }
    };

    timeoutId = setTimeout(typeNextChar, 500); // Initial delay
    return () => clearTimeout(timeoutId);
  }, [text]);

  return (
    <h1 className="text-5xl md:text-8xl font-display font-bold mb-4 tracking-tighter text-center leading-[1.1]">
      <span 
        className={done ? "glitch-text hover:text-neon-blue transition-colors duration-500 cursor-default whitespace-pre-line inline-block" : "whitespace-pre-line inline-block"} 
        data-text={text}
      >
        {typed}
        {!done && <span className="inline-block w-[0.1em] h-[0.9em] bg-neon-blue animate-pulse ml-1 align-baseline shadow-[0_0_15px_rgba(0,242,255,0.8)]" />}
      </span>
    </h1>
  );
}

function TypewriterSubtitle({ text }: { text: string }) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeNextChar = () => {
      if (index < text.length) {
        setTyped(text.slice(0, index + 1));
        index++;
        
        const delay = Math.random() * 40 + 20; // Faster typing for subtitle
        timeoutId = setTimeout(typeNextChar, delay);
      } else {
        setDone(true);
      }
    };

    timeoutId = setTimeout(typeNextChar, 1500); // Start typing after main name gets going
    return () => clearTimeout(timeoutId);
  }, [text]);

  return (
    <p className="text-lg md:text-2xl font-mono text-white/60 mb-8 uppercase tracking-widest min-h-[56px] md:min-h-[32px]">
      {typed}
      {!done && <span className="inline-block w-[0.5em] h-[1em] bg-white/60 animate-pulse ml-1 align-middle -mt-1" />}
    </p>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scrollYSpring = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });



  return (
    <div ref={containerRef} className="relative min-h-screen font-sans selection:bg-neon-blue selection:text-black">
      <GlitchOverlay />

      {/* Dark Gradient Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0a0a0a]" />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 -z-20 opacity-20">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover grayscale contrast-125"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-man-playing-a-video-game-with-a-controller-4244-large.mp4" type="video/mp4" />
          </video>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10 flex flex-col items-center"
        >
          {/* Profile Picture with Neon Glow Ring */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="relative mb-8"
          >
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-green blur-md opacity-75 animate-spin-slow" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple blur-md opacity-75 animate-spin-slow-reverse" />
            <motion.img
              src="/images/profile-pic.jpg"
              alt="Kanu Singh Rathore"
              whileHover={{ scale: 1.1 }}
              className="relative w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-black/50 shadow-[0_0_30px_rgba(0,242,255,0.3)]"
            />
          </motion.div>

          <TypewriterName text={"KANU SINGH\nRATHORE"} />
          <TypewriterSubtitle text="Video Editor | Social Media Manager | Gaming Content Creator" />
          
          <motion.a
            href="https://www.instagram.com/therajasthanigamer/reels/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 242, 255, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-neon-blue text-black font-bold rounded-full transition-all duration-300 neon-glow-blue inline-block"
          >
            VIEW MY REELS
          </motion.a>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-4xl w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-neon-purple mb-12"
            >
              THE CINEMATIC REVEAL
            </motion.h2>
            <div className="text-xl md:text-3xl leading-relaxed text-white/80 font-light">
              {experience[0].description.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: i * 0.02, duration: 0.5 }}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative min-h-screen px-6 py-24 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-20 text-center"
        >
          THE <span className="text-neon-green">ARSENAL</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className={cn(
                "absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40",
                skill.color === "neon-blue" ? "bg-neon-blue" :
                skill.color === "neon-purple" ? "bg-neon-purple" :
                skill.color === "neon-green" ? "bg-neon-green" : "bg-white"
              )} />
              
              <div className="flex items-center gap-4 mb-6">
                <div className={cn(
                  "p-3 rounded-lg",
                  skill.color === "neon-blue" ? "text-neon-blue bg-neon-blue/10" :
                  skill.color === "neon-purple" ? "text-neon-purple bg-neon-purple/10" :
                  skill.color === "neon-green" ? "text-neon-green bg-neon-green/10" : "text-white bg-white/10"
                )}>
                  {skill.icon}
                </div>
                <h3 className="text-2xl font-display font-bold">{skill.category}</h3>
              </div>
              
              <ul className="space-y-3">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/60">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="relative min-h-screen px-6 py-24 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-20"
        >
          TIMELINE
        </motion.h2>
        
        <div className="relative max-w-4xl w-full">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2">
            <motion.div 
              style={{ scaleY: scrollYSpring }}
              className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-neon-blue to-neon-purple origin-top"
            />
          </div>

          <div className="space-y-24">
            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-0",
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Node */}
                <div className="absolute left-0 md:left-1/2 w-6 h-6 bg-black border-4 border-neon-blue rounded-full -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(0,242,255,0.5)]" />
                
                <div className="w-full md:w-1/2 px-8">
                  <div className="glass-card p-8 rounded-2xl">
                    <div className="flex items-center gap-2 text-neon-blue font-mono text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-1">{exp.title}</h3>
                    <p className="text-white/40 font-medium mb-4">@ {exp.company}</p>
                    <p className="text-white/70 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative min-h-screen px-6 py-24 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-20"
        >
          SHOWCASE
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl w-full">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden glass-card aspect-video cursor-pointer"
            >
              <img 
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-500"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 text-neon-green font-mono text-xs mb-2 uppercase tracking-widest">
                  <Trophy className="w-4 h-4" />
                  {project.type}
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">{project.title}</h3>
                <p className="text-white/60 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="https://youtube.com/@ApnaGamingWallah"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="mt-20 flex items-center gap-4 px-10 py-5 bg-red-600 text-white font-bold rounded-full shadow-[0_0_30px_rgba(220,38,38,0.3)]"
        >
          <Youtube className="w-6 h-6" />
          VISIT APNAGAMINGWALLAH
        </motion.a>
      </section>

      {/* Education & Contact */}
      <footer className="relative min-h-screen px-6 py-24 flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl w-full space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-mono text-white/40 mb-4 uppercase tracking-widest">Education</h2>
            <p className="text-3xl md:text-4xl font-display font-bold">
              Bachelor of Engineering (Pursuing)
            </p>
            <p className="text-xl text-white/60 mt-2">
              Government Engineering College, Bikaner (2023 - 2027)
            </p>
          </motion.div>

          <div className="h-px w-full bg-white/10" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">
              LET'S BUILD YOUR NEXT <br />
              <span className="text-neon-blue">VIRAL CAMPAIGN</span>
            </h2>
            
            <div className="flex flex-wrap justify-center gap-6">
              <motion.a 
                href="https://mail.google.com/mail/?view=cm&to=privatekanu@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 px-8 py-4 glass-card rounded-full hover:text-neon-blue transition-colors"
              >
                <Mail className="w-5 h-5" />
                Email Me
              </motion.a>
              <motion.a 
                href="https://www.instagram.com/therajasthanigamer?igsh=MnFzend4YWJ2bjh0" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 px-8 py-4 glass-card rounded-full hover:text-neon-purple transition-colors"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </motion.a>
              <motion.a 
                href="https://www.linkedin.com/in/kanu-singh-rathore-3a358a3b5" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 px-8 py-4 glass-card rounded-full hover:text-neon-green transition-colors"
              >
                <TrendingUp className="w-5 h-5" />
                LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-10 text-white/20 font-mono text-xs"
        >
          © 2026 KANU SINGH RATHORE. ALL RIGHTS RESERVED.
        </motion.div>
      </footer>
    </div>
  );
}
