import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Download, Gamepad2 } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenResume: () => void;
  activeSection: string;
}

export default function Header({ darkMode, setDarkMode, onOpenResume, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Landing', target: 'landing' },
    { label: 'About Me', target: 'about' },
    { label: 'Skills & Projects', target: 'skills-projects' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Mini Game', target: 'game' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleScrollTo = (targetId: string) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const triggerResumeDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Create a simple styled text file representing the Resume
    const resumeText = `
==================================================
KHANDAKER IMRAN - SENIOR ORACLE DATABASE ADMINISTRATOR
==================================================
Email: khandakerimran1731@gmail.com
Location: Bangladesh
Portfolio: ${window.location.origin}

SUMMARY:
Highly experienced Senior Oracle Database Administrator specializing in high-availability
cluster setups (Oracle RAC), replication architectures (GoldenGate, Active Data Guard),
database security, and advanced query tuning (AWR, ASH, SQL Tuning Advisor).
Committed to ensuring 99.999% SLA uptime and robust database infrastructure.

TECHNICAL SKILLS:
- Database Administration: Oracle Database 19c/21c/23c, Multitenant (CDB/PDB), ASM Storage, RMAN
- High Availability & Replication: Oracle RAC, Active Data Guard, Oracle GoldenGate
- Operating Systems & Shell: RHEL, OEL Linux, Shell/Bash scripting, Python automation
- Tools & Cloud: Oracle Enterprise Manager (OEM) Cloud Control, Oracle Cloud Infrastructure (OCI)

SELECTED ACHIEVEMENTS:
1. High-Availability Oracle RAC Cluster Deployment (Oracle RAC, ASM, Grid Infrastructure)
2. Zero-Downtime Mission-Critical GoldenGate Migration (GoldenGate, OCI, Active Data Guard)
3. Automated Performance Diagnostics Engine (PL/SQL, Python, OEM Metric Extensions)
4. SOX/PCI-DSS Database Security Auditing (TDE, Database Vault, Audit Vault)

EDUCATION & CERTIFICATIONS:
- B.S. in Computer Science & Engineering
- Oracle Certified Professional (OCP) - Database Administrator
- Certified Cloud Architect (Oracle Cloud Infrastructure)
    `;
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Khandakar_jamil_md_Imran_fahim_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Also trigger preview modal for visual engagement
    onOpenResume();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-slate-200 dark:border-slate-800/80 py-3'
          : 'bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-900 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo - Geometric balance style */}
          <div 
            onClick={() => handleScrollTo('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="h-8 w-8 bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-display font-black text-sm rounded-none transition-transform">
              KI
            </div>
            <span className="font-display font-bold text-base tracking-widest uppercase text-slate-900 dark:text-white">
              Imran.dev
            </span>
          </div>

          {/* Desktop Navigation - UpperCase Geometric Tracking */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleScrollTo(item.target)}
                  className={`px-3 py-1 text-xs font-semibold uppercase tracking-widest transition-all relative ${
                    isActive
                      ? 'text-black dark:text-white'
                      : 'text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1.5 left-3 right-3 h-0.5 bg-black dark:bg-white"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions - High Contrast Monochrome */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-none border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Resume Button */}
            <button
              onClick={triggerResumeDownload}
              className="px-4 py-2 bg-black hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black text-xs font-bold uppercase tracking-widest rounded-none border border-black dark:border-white transition-all"
            >
              Resume ↓
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Dark Mode Toggle for Mobile */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-none border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-none border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-2 pb-6 shadow-sm overflow-hidden"
          >
            <div className="flex flex-col space-y-1.5 mt-2">
              {navItems.map((item) => (
                <button
                  key={item.target}
                  onClick={() => handleScrollTo(item.target)}
                  className={`text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                    activeSection === item.target
                      ? 'bg-slate-100 text-black dark:bg-slate-900 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col">
                <button
                  onClick={triggerResumeDownload}
                  className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold text-xs uppercase tracking-widest rounded-none border border-black dark:border-white transition-all text-center"
                >
                  Download Resume ↓
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
