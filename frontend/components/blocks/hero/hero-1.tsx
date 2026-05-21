"use client";

/**
 * Description: Revolutionary 3D Hero Section with mouse tracking, floating elements, and an animated code card.
 * Function: Acts as the main landing hero for the home page, displaying key value propositions, stats, and a tech-focused visual identity.
 * Author: Emilio Torres
 */

import { Mail, Code2, Zap, Terminal, Star, TrendingUp, Users, Sparkles, ArrowRight, Rocket } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { stegaClean } from "@sanity/client/stega";

type Hero1Props = {
  _key: string;
  tagLine?: string;
  title?: string;
  highlightedWord?: string;
  description?: string;
  links?: Array<{ _key: string; title: string; href?: string; target?: boolean }>;
  socialLinks?: Array<{ _key: string; platform: string; url: string }>;
  codeCard?: {
    name?: string;
    passion?: string;
    superpower?: string;
    mission?: string;
    skills?: string[];
    status?: string;
  };
  stats?: Array<{ _key: string; value: string; label: string; icon: string }>;
};

export default function Hero1({
  tagLine = "Desarrollador Full Stack Innovador",
  title = "Creando el",
  highlightedWord = "Futuro Digital",
  description = "Transformando ideas audaces en experiencias digitales extraordinarias.",
  links = [],
  socialLinks = [],
  codeCard = {
    name: "Emilio Torres",
    passion: "Innovation",
    superpower: "Clean Code",
    mission: "Build Amazing Products",
    skills: ["React", "Node.js", "TypeScript", "Design", "Architecture", "AI"],
    status: "Building the future..."
  },
  stats = []
}: Hero1Props) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const getSocialIcon = (platform: string) => {
    switch (stegaClean(platform)) {
      case "github": return FaGithub;
      case "linkedin": return FaLinkedin ;
      case "email": return Mail;
      default: return Mail;
    }
  };

  const getStatIcon = (iconName: string) => {
    switch (stegaClean(iconName)) {
      case "star": return Star;
      case "trending-up": return TrendingUp;
      case "users": return Users;
      default: return Star;
    }
  };

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden py-32 lg:py-24">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E303D] via-[#0A5F83] to-[#1E303D]">
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(137, 203, 208, 0.3) 0%, transparent 50%)`
            }}
          />
        </div>
      </div>

      {/* Animated Mesh Gradient */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{ background: 'radial-gradient(circle at 20% 50%, rgba(137, 203, 208, 0.15) 0%, transparent 50%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-0 right-0 w-full h-full"
          style={{ background: 'radial-gradient(circle at 80% 50%, rgba(10, 95, 131, 0.2) 0%, transparent 50%)' }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* 3D Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${(i * 15) % 100}%`, top: `${(i * 23) % 100}%` }}
            animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
            transition={{ duration: 8 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          >
            <div 
              className="w-20 h-20 bg-gradient-to-br from-[#89CBD0]/10 to-[#0A5F83]/10 backdrop-blur-3xl rounded-3xl"
              style={{ transform: `rotateX(${i * 30}deg) rotateY(${i * 45}deg)` }}
            />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-8 items-center mt-12 lg:mt-0">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ y: y1, opacity }}
            className="lg:col-span-7 space-y-12"
          >
            {/* Floating Badge */}
            {tagLine && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} whileHover={{ scale: 1.05 }}>
                <Badge className="mb-6 px-6 py-3 bg-white/20 backdrop-blur-2xl border-2 border-[#89CBD0] text-white hover:bg-white/30 transition-all shadow-[0_0_20px_rgba(137,203,208,0.3)]">
                  <Sparkles className="size-4 mr-2 animate-pulse text-[#89CBD0]" />
                  {tagLine}
                </Badge>
              </motion.div>
            )}

            {/* Main Title with 3D Effect */}
            <div className="relative">
              <motion.h1 
                className="text-5xl sm:text-7xl lg:text-8xl text-white mb-10 font-black tracking-tighter leading-[0.9]"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {title && <span className="block mb-2">{title}</span>}
                {highlightedWord && (
                  <span className="block relative">
                    <span className="relative inline-block">
                      <span className="absolute -inset-1 bg-gradient-to-r from-[#89CBD0] to-[#0A5F83] blur-2xl opacity-50"></span>
                      <span className="relative bg-gradient-to-r from-[#89CBD0] via-white to-[#E6E6E0] bg-clip-text text-transparent drop-shadow-2xl">
                        {highlightedWord}
                      </span>
                    </span>
                  </span>
                )}
              </motion.h1>
              <motion.div className="h-2 bg-gradient-to-r from-[#89CBD0] via-[#0A5F83] to-transparent rounded-full shadow-lg" initial={{ width: 0 }} animate={{ width: "60%" }} transition={{ delay: 1, duration: 1 }} />
            </div>

            {/* Description with Glassmorphism */}
            {description && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="relative p-8 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] shadow-2xl">
                <p className="text-xl text-white font-medium leading-relaxed drop-shadow-md">{description}</p>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-wrap gap-4">
              {links && links.length > 0 ? links.map((link, i) => (
                <Button 
                  key={link._key || i} 
                  size="lg" 
                  className={i === 0 
                    ? "bg-[#89CBD0] text-[#1E303D] hover:bg-white hover:shadow-[0_0_20px_rgba(137,203,208,0.5)] transition-all duration-300 group px-8 py-6 text-lg font-bold" 
                    : "border-2 border-[#89CBD0] text-[#89CBD0] hover:bg-[#89CBD0] hover:text-[#1E303D] backdrop-blur-xl px-8 py-6 text-lg font-bold"} 
                  variant={i === 0 ? "default" : "outline"} 
                  asChild
                >
                  <Link href={link.href || "#"} target={link.target ? "_blank" : undefined}>
                    {i === 0 && <Rocket className="mr-2 size-6 group-hover:rotate-45 transition-transform duration-300" />}
                    {link.title}
                    {i === 0 && <ArrowRight className="ml-2 size-6 group-hover:translate-x-2 transition-transform" />}
                  </Link>
                </Button>
              )) : (
                <>
                  <Button size="lg" className="bg-[#89CBD0] text-[#1E303D] hover:bg-white hover:shadow-[0_0_20px_rgba(137,203,208,0.5)] transition-all duration-300 group px-8 py-6 text-lg font-bold">
                    <Rocket className="mr-2 size-6 group-hover:rotate-45 transition-transform duration-300" /> Explorar Proyectos <ArrowRight className="ml-2 size-6 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </>
              )}
            </motion.div>

            {/* Social Links */}
            {socialLinks && socialLinks.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = getSocialIcon(social.platform);
                  return (
                    <motion.a key={social._key || index} href={social.url} target="_blank" rel="noopener noreferrer" className="relative p-4 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 hover:bg-[#89CBD0] hover:border-[#89CBD0] transition-all group overflow-hidden" aria-label={social.platform} whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.95 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + (index * 0.1) }}>
                      <Icon className="size-6 text-white group-hover:text-[#1E303D] relative z-10 transition-colors" />
                      <div className="absolute inset-0 bg-[#89CBD0] opacity-0 group-hover:opacity-100 transition-all" />
                    </motion.a>
                  );
                })}
              </motion.div>
            )}
          </motion.div>

          {/* Right Column - Visual Element */}
          <motion.div initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ y: y2 }} className="lg:col-span-5 hidden lg:block">
            {/* 3D Card Stack */}
            <div className="relative h-[600px]">
              <motion.div className="absolute inset-0 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl" animate={{ rotateY: [0, 5, 0], rotateX: [0, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ transformStyle: "preserve-3d", transform: "translateZ(0px)" }} />
              
              {/* Main Card */}
              <motion.div className="absolute inset-4 bg-[#1E303D] rounded-2xl border-2 border-[#89CBD0]/50 shadow-2xl overflow-hidden" animate={{ rotateY: [0, -5, 0], rotateX: [0, 5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}>
                <div className="flex items-center gap-2 px-6 py-4 bg-[#0A5F83] border-b border-[#89CBD0]/30">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
                  </div>
                  <div className="text-white text-sm ml-4 font-mono font-bold">~/portfolio/magic.tsx</div>
                </div>

                <div className="p-6 font-mono text-sm space-y-3 overflow-hidden">
                  {[
                    { text: "const developer = {", color: "text-[#89CBD0]", delay: 0.8 },
                    { text: `  name: '${codeCard?.name || ''}',`, color: "text-white", delay: 1 },
                    { text: `  passion: '${codeCard?.passion || ''}',`, color: "text-white", delay: 1.2 },
                    { text: `  superpower: '${codeCard?.superpower || ''}',`, color: "text-white", delay: 1.4 },
                    { text: `  mission: '${codeCard?.mission || ''}',`, color: "text-white", delay: 1.6 },
                    { text: "  skills: [", color: "text-white", delay: 1.8 },
                    { text: `    ${codeCard?.skills?.map(s => `'${s}'`).join(", ") || "'React', 'Node.js', 'TypeScript'"}`, color: "text-[#89CBD0] font-bold", delay: 2 },
                    { text: "  ],", color: "text-white", delay: 2.4 },
                    { text: `  status: '${codeCard?.status || ''}'`, color: "text-green-400 font-bold", delay: 2.6 },
                    { text: "};", color: "text-[#89CBD0]", delay: 2.8 },
                  ].map((line, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: line.delay, duration: 0.3 }} className={line.color}>
                      {line.text}
                    </motion.div>
                  ))}
                  <motion.div className="inline-block w-2 h-5 bg-[#89CBD0]" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                </div>

                <div className="absolute inset-0 pointer-events-none">
                  {[
                    { Icon: Code2, position: "top-20 right-10", delay: 3 },
                    { Icon: Zap, position: "bottom-20 left-10", delay: 3.2 },
                    { Icon: Terminal, position: "top-40 left-12", delay: 3.4 },
                  ].map((item, i) => (
                    <motion.div key={i} className={`absolute ${item.position} bg-[#89CBD0]/10 backdrop-blur-md rounded-xl p-3 border border-[#89CBD0]/30`} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }} transition={{ delay: item.delay, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}>
                      <item.Icon className="size-6 text-[#89CBD0]" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Front Card - Stats */}
              {stats && stats.length > 0 && (
                <motion.div className="absolute -bottom-8 -left-2 right-8 bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 shadow-2xl" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.5 }} whileHover={{ scale: 1.02 }} style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    {stats.map((stat, i) => {
                      const Icon = getStatIcon(stat.icon);
                      return (
                        <motion.div key={stat._key || i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.7 + i * 0.1 }}>
                          <Icon className="size-5 mx-auto mb-2 text-[#89CBD0]" />
                          <div className="text-2xl text-white">{stat.value}</div>
                          <div className="text-xs text-white/70">{stat.label}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 2, repeat: Infinity }} className="flex flex-col items-center gap-3">
          <span className="text-white/70 text-sm font-mono">Descubre más</span>
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div animate={{ y: [0, 16, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-4 bg-[#89CBD0] rounded-full shadow-lg shadow-[#89CBD0]/50" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
