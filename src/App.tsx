import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import SkillsProjects from './components/SkillsProjects';
import Gallery from './components/Gallery';
import MiniGame from './components/MiniGame';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import CPanel from './components/CPanel';
import { ArrowUp, Github, Heart, Mail, Shield, Linkedin, Youtube, Facebook, Twitter } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('imran_portfolio_dark_mode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    // Default to dark mode for a pristine developer look
    return true;
  });

  const [activeSection, setActiveSection] = useState('landing');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Dynamic portfolio DB state
  const [isCPanelOpen, setIsCPanelOpen] = useState<boolean>(() => {
    return sessionStorage.getItem('cpanel_open') === 'true';
  });
  const [dbProjects, setDbProjects] = useState<any[]>([]);
  const [dbGallery, setDbGallery] = useState<any[]>([]);
  const [dbMessages, setDbMessages] = useState<any[]>([]);
  const [dbProfile, setDbProfile] = useState<any>(null);
  const [dbSkills, setDbSkills] = useState<any[]>([]);
  const [dbLanguages, setDbLanguages] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('cpanel_open', isCPanelOpen ? 'true' : 'false');
  }, [isCPanelOpen]);

  const fetchDatabaseState = async () => {
    try {
      const [pRes, gRes, mRes, profRes, sRes, lRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/gallery'),
        fetch('/api/messages'),
        fetch('/api/profile'),
        fetch('/api/skills'),
        fetch('/api/languages')
      ]);

      if (pRes.ok) setDbProjects(await pRes.json());
      if (gRes.ok) setDbGallery(await gRes.json());
      if (mRes.ok) setDbMessages(await mRes.json());
      if (profRes.ok) setDbProfile(await profRes.json());
      if (sRes.ok) setDbSkills(await sRes.json());
      if (lRes.ok) setDbLanguages(await lRes.json());
      setIsLoaded(true);
    } catch (err) {
      console.error("Error synchronizing database metrics:", err);
    }
  };

  useEffect(() => {
    fetchDatabaseState();
  }, []);

  // Sync dark mode class and localStorage
  useEffect(() => {
    localStorage.setItem('imran_portfolio_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll detection for navbar highlighting and Scroll-To-Top button
  useEffect(() => {
    const handleScroll = () => {
      // Toggle scroll-to-top button
      setShowScrollTop(window.scrollY > 400);

      const sections = ['landing', 'about', 'skills-projects', 'gallery', 'game', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset for navbar height

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (targetId: string) => {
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

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white">
        {/* Navigation Header */}
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenResume={() => setIsResumeOpen(true)}
          activeSection={activeSection}
        />

        {/* Portfolio Content Sections */}
        <main>
          {/* Landing / Hero Section */}
          <Hero onScrollToSection={handleScrollToSection} profile={dbProfile} />

          {/* About Me Section */}
          <About profile={dbProfile} languages={dbLanguages} />

          {/* Skills & Projects Section */}
          <SkillsProjects
            projects={isLoaded ? dbProjects : undefined}
            skills={isLoaded ? dbSkills : undefined}
          />

          {/* Gallery Section */}
          <Gallery items={isLoaded ? dbGallery : undefined} />

          {/* Mini Game Section */}
          <MiniGame />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Elegant Footer */}
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {/* Left Column */}
            <div className="flex items-center space-x-2">
              <span className="font-display font-black text-slate-900 dark:text-white">Imran.dev</span>
              <span>© {new Date().getFullYear()} [ All Rights Reserved ]</span>
            </div>

            {/* Middle Credits */}
            <div className="flex items-center gap-1.5">
              <span>Compiled with React 19 by Imran</span>
            </div>

            {/* Right Column Social links */}
            <div className="flex items-center gap-5">
              <a
                href={dbProfile?.github || 'https://github.com/Namelessguykg'}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
                title="GitHub"
              >
                <Github size={14} />
              </a>
              <a
                href={dbProfile?.linkedin || 'https://www.linkedin.com/in/khandakar-jamil-md-imran-fahim-a90760404/'}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={dbProfile?.facebook || 'https://www.facebook.com/K.J.MDIFahim'}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
                title="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href={dbProfile?.youtube || 'https://www.youtube.com/@notsoinnocentguy69'}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
                title="YouTube"
              >
                <Youtube size={14} />
              </a>
            </div>
          </div>
        </footer>

        {/* Control Panel (cPanel) Management Overlay */}
        <CPanel
          isOpen={isCPanelOpen}
          onClose={() => setIsCPanelOpen(false)}
          projects={dbProjects}
          gallery={dbGallery}
          messages={dbMessages}
          profile={dbProfile}
          skills={dbSkills}
          languages={dbLanguages}
          onRefresh={fetchDatabaseState}
        />

        {/* Floating Administrative Key Button */}
        <button
          onClick={() => setIsCPanelOpen(true)}
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-3.5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest border border-red-700 shadow-xl active:scale-95 transition-all cursor-pointer rounded-none"
          title="Open Admin cPanel Console"
        >
          <Shield size={11} className="animate-pulse text-white" />
          <span>Admin cPanel</span>
        </button>

        {/* Floating Resume Preview */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} profile={dbProfile} languages={dbLanguages} />

        {/* Scroll-To-Top Button */}
        {showScrollTop && (
          <button
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 bg-black text-white hover:bg-slate-800 border border-slate-700/50 rounded-none shadow-lg active:scale-95 transition-all cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
