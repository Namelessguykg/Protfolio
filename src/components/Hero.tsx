import { motion } from 'motion/react';
import { ArrowRight, Github, Mail, Code2, Sparkles, Terminal, ChevronDown, Linkedin, Youtube, Facebook, Twitter } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  profile?: any;
}

export default function Hero({ onScrollToSection, profile }: HeroProps) {
  const displayName = profile?.aboutName || 'Khandakar jamil md Imran fahim';
  const displayRole = profile?.aboutRole || 'Senior Oracle Database Administrator';
  const displaySubtitle = profile?.heroSubtitle || 'Administering, optimizing, and securing enterprise-scale Oracle database clusters. Committed to 99.999% SLA uptime, sub-millisecond query execution, and flawless backup resilience.';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  const techStack = [
    { name: 'Oracle 19c / 23c', color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' },
    { name: 'Oracle RAC', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20' },
    { name: 'Data Guard', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
    { name: 'GoldenGate', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
    { name: 'PL/SQL Tuning', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' },
    { name: 'Linux Bash', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  ];

  return (
    <section
      id="landing"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950"
    >
      {/* Structural Wireframe Grid Lines - Geometric aesthetic */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-slate-200 dark:bg-slate-800" />
        <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-slate-200 dark:bg-slate-800" />
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-slate-200 dark:bg-slate-800" />
        <div className="absolute bottom-1/4 left-0 right-0 h-[1px] bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="max-w-5xl mx-auto text-center z-10 relative -translate-y-10 md:-translate-y-14 px-6 sm:px-16 py-16 sm:py-20 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-none shadow-sm">
        {/* Subtle geometric corners decorator */}
        <div className="absolute -top-[1px] -left-[1px] w-5 h-5 border-t-2 border-l-2 border-black dark:border-white" />
        <div className="absolute -top-[1px] -right-[1px] w-5 h-5 border-t-2 border-r-2 border-black dark:border-white" />
        <div className="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b-2 border-l-2 border-black dark:border-white" />
        <div className="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b-2 border-r-2 border-black dark:border-white" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Greeting Badge - Geometric balanced layout */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 border border-black dark:border-white bg-slate-50 dark:bg-slate-900 rounded-none">
            <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-widest font-mono">
              [ PORTFOLIO v1.0 ]
            </span>
          </motion.div>
 
          {/* Main Display Typography */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-slate-900 dark:text-white uppercase leading-none"
          >
            Hi, I'm{' '}
            <span className="text-black dark:text-white block sm:inline relative">
              {displayName}
              <span className="absolute bottom-1 left-0 right-0 h-1.5 bg-indigo-500/30 dark:bg-indigo-400/30" />
            </span>
          </motion.h1>

          <motion.div variants={itemVariants} className="flex justify-center items-center space-x-4">
            <div className="h-[1px] w-12 bg-slate-300 dark:bg-slate-700" />
            <span className="text-xs sm:text-sm uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono font-medium">
              {displayRole}
            </span>
            <div className="h-[1px] w-12 bg-slate-300 dark:bg-slate-700" />
          </motion.div>
 
          {/* Subheader */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 font-sans font-light max-w-2xl mx-auto leading-relaxed"
          >
            {displaySubtitle}
          </motion.p>
 
          {/* Tech Stack Pills - Structured Grid Style */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto pt-3"
          >
            {techStack.map((tech) => (
              <span
                key={tech.name}
                className="px-3.5 py-1.5 rounded-none border border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-widest bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-mono font-medium hover:border-slate-400 dark:hover:border-slate-650 transition-colors"
              >
                {tech.name}
              </span>
            ))}
          </motion.div>
 
          {/* Interactive CTAs - Monochrome Sharp Controls */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4"
          >
            <button
              onClick={() => onScrollToSection('skills-projects')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-black hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-black font-bold text-xs uppercase tracking-widest rounded-none border border-black dark:border-white transition-all group"
            >
              <span>Explore My Work</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onScrollToSection('game')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-xs uppercase tracking-widest rounded-none border border-slate-200 dark:border-slate-800 transition-all"
            >
              <Terminal size={14} className="text-slate-400 dark:text-slate-500" />
              <span>Play Mini Game</span>
            </button>
          </motion.div>
 
          {/* Quick Connect Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-6 pt-6"
          >
            <a
              href={profile?.github || 'https://github.com/Namelessguykg'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={profile?.linkedin || 'https://www.linkedin.com/in/khandakar-jamil-md-imran-fahim-a90760404/'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={profile?.facebook || 'https://www.facebook.com/K.J.MDIFahim'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
              title="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href={profile?.youtube || 'https://www.youtube.com/@notsoinnocentguy69'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
              title="YouTube"
            >
              <Youtube size={18} />
            </a>
            <button
              onClick={() => onScrollToSection('about')}
              className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors text-xs uppercase font-bold tracking-widest font-mono flex items-center space-x-1.5"
            >
              <Code2 size={12} />
              <span>[ Profile Specs ]</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
 
      {/* Elegant Scroll Indicator - Sharp Minimal */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 cursor-pointer">
        <motion.div
          onClick={() => onScrollToSection('skills-projects')}
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop',
          }}
          className="flex flex-col items-center space-y-1 hover:opacity-80 transition-opacity"
        >
          <span className="text-[9px] uppercase tracking-widest text-slate-400 dark:text-slate-600 font-mono select-none">SCROLL</span>
          <div className="w-[1px] h-6 bg-slate-300 dark:bg-slate-700" />
          <ChevronDown size={14} className="text-slate-400 dark:text-slate-500" />
        </motion.div>
      </div>
    </section>
  );
}
