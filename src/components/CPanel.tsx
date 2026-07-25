import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Unlock, Mail, Plus, Trash2, Check, FileText, Code,
  LayoutGrid, Image, Inbox, Eye, EyeOff, RefreshCw, X, Shield, ExternalLink, Clock, Globe
} from 'lucide-react';
import { Project, GalleryItem, ContactMessage, Skill, Language } from '../types';

interface CPanelProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
  profile: any;
  skills?: Skill[];
  languages?: Language[];
  onRefresh: () => void;
}

export default function CPanel({ 
  isOpen, 
  onClose, 
  projects, 
  gallery, 
  messages, 
  profile, 
  skills = [],
  languages = [],
  onRefresh 
}: CPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('cpanel_authenticated') === 'true';
  });
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'inbox' | 'projects' | 'gallery' | 'profile' | 'skills' | 'resume' | 'languages'>(() => {
    const saved = sessionStorage.getItem('cpanel_active_tab');
    return (saved as any) || 'inbox';
  });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('cpanel_authenticated', isAuthenticated ? 'true' : 'false');
  }, [isAuthenticated]);

  useEffect(() => {
    sessionStorage.setItem('cpanel_active_tab', activeTab);
  }, [activeTab]);

  // Languages Form state
  const [langName, setLangName] = useState('');
  const [langRead, setLangRead] = useState('rookie');
  const [langWrite, setLangWrite] = useState('rookie');
  const [langSpeak, setLangSpeak] = useState('rookie');
  const [editingLangId, setEditingLangId] = useState<string | null>(null);

  // New Project Form state
  const [pTitle, setPTitle] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pCategory, setPCategory] = useState<string>('infrastructure');
  const [pTags, setPTags] = useState('');
  const [pImage, setPImage] = useState('');
  const [pGithub, setPGithub] = useState('');
  const [pLiveUrl, setPLiveUrl] = useState('');
  const [pBullets, setPBullets] = useState('');

  // New Gallery Form state
  const [gTitle, setGTitle] = useState('');
  const [gDesc, setGDesc] = useState('');
  const [gCategory, setGCategory] = useState<string>('work');
  const [gImageUrl, setGImageUrl] = useState('');

  // Skills Form state
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [sName, setSName] = useState('');
  const [sLevel, setSLevel] = useState(85);
  const [sCategory, setSCategory] = useState('Oracle Database Administration');
  const [sCustomCategory, setSCustomCategory] = useState('');

  // Profile Form state
  const [profHeroTitle, setProfHeroTitle] = useState('');
  const [profHeroSubtitle, setProfHeroSubtitle] = useState('');
  const [profAboutName, setProfAboutName] = useState('');
  const [profAboutRole, setProfAboutRole] = useState('');
  const [profAboutLocation, setProfAboutLocation] = useState('');
  const [profAboutPassion, setProfAboutPassion] = useState('');
  const [profAboutFocus, setProfAboutFocus] = useState('');
  const [profAboutPara1, setProfAboutPara1] = useState('');
  const [profAboutPara2, setProfAboutPara2] = useState('');

  // Resume Form states
  const [resSummary, setResSummary] = useState('');
  const [resTechSkills, setResTechSkills] = useState('');
  const [resExp1Title, setResExp1Title] = useState('');
  const [resExp1CompanyDate, setResExp1CompanyDate] = useState('');
  const [resExp1Desc, setResExp1Desc] = useState('');
  const [resExp2Title, setResExp2Title] = useState('');
  const [resExp2CompanyDate, setResExp2CompanyDate] = useState('');
  const [resExp2Desc, setResExp2Desc] = useState('');
  const [resEducation, setResEducation] = useState('');
  const [resAccolades, setResAccolades] = useState('');
  const [uploadStatus, setUploadStatus] = useState('');

  // Sync profile text state when profile changes
  useEffect(() => {
    if (profile) {
      setProfHeroTitle(profile.heroTitle || 'Senior Oracle Database Administrator');
      setProfHeroSubtitle(profile.heroSubtitle || '');
      setProfAboutName(profile.aboutName || 'Khandakar jamil md Imran fahim');
      setProfAboutRole(profile.aboutRole || 'Senior Oracle Database Administrator');
      setProfAboutLocation(profile.aboutLocation || 'Bangladesh');
      setProfAboutPassion(profile.aboutPassion || '');
      setProfAboutFocus(profile.aboutCurrentFocus || '');
      setProfAboutPara1(profile.aboutPara1 || '');
      setProfAboutPara2(profile.aboutPara2 || '');

      // Resume states
      setResSummary(profile.resumeSummary || 'Highly experienced Senior Oracle Database Administrator specializing in high-availability cluster setups (Oracle RAC), replication architectures (GoldenGate, Active Data Guard), database security, and advanced query tuning (AWR, ASH, SQL Tuning Advisor). Committed to ensuring 99.999% SLA uptime, flawless disaster recovery validation, and secure, high-performance database infrastructure.');
      setResTechSkills(profile.resumeTechSkills || '• Database Administration: Oracle Database 19c / 21c / 23c, Multitenant CDB / PDB Architecture, ASM Storage, RMAN Backup & Recovery\n• High Availability & Replication: Oracle RAC (Real Application Clusters), Active Data Guard, Oracle GoldenGate\n• Infrastructure & Automation: Linux System Administration (RHEL/OEL), Shell/Bash/Python, Oracle Enterprise Manager (OEM) Cloud Control, Oracle Cloud Infrastructure (OCI)');
      setResExp1Title(profile.resumeExp1_title || 'Senior Oracle Database Administrator');
      setResExp1CompanyDate(profile.resumeExp1_company_date || 'TeleEnterprise Solutions  |  2024 - PRESENT');
      setResExp1Desc(profile.resumeExp1_desc || 'Administered over 80+ mission-critical multi-tenant database systems (CDBs/PDBs) on Oracle 19c. Designed and deployed 3-node Oracle RAC configurations, optimizing active-active failovers. Streamlined replication feeds with Oracle GoldenGate, reducing source-to-target latency to sub-second.');
      setResExp2Title(profile.resumeExp2_title || 'Database Administrator');
      setResExp2CompanyDate(profile.resumeExp2_company_date || 'CoreData Systems  |  2022 - 2024');
      setResExp2Desc(profile.resumeExp2_desc || 'Monitored database health, configured automated SQL tuning advisors, and resolved critical lock contentions. Optimized physical I/O layout and storage boundaries using ASM dynamic rebalancing. Designed secure administrative realms using Oracle Database Vault and TDE tablespace encryption.');
      setResEducation(profile.resumeEducation || 'B.S. in Computer Science & Engineering (2018 - 2022)\nOracle Certified Professional (OCP) - Database Administrator (2023 | Oracle)\nCertified Cloud Architect (2024 | Oracle Cloud Infrastructure)');
      setResAccolades(profile.resumeAccolades || '• Optimized a critical payroll database query performance, reducing execution time from 14 minutes to 3.2 seconds.\n• Achieved 100% success rate in monthly failover drill scenarios across multi-site disaster recovery sites.\n• Maintained perfect compliance scores under SOX and PCI-DSS external audits for enterprise banking database clients.');
    }
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (password === 'k.j. md imran fahim') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('ACC_DENIED: Invalid administrative password credentials.');
    }
  };

  // Delete message
  const handleDeleteMessage = async (id: string) => {
    if (confirm('Are you sure you want to purge this message packet from database log?')) {
      setActionLoading(true);
      try {
        const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
        if (res.ok) {
          onRefresh();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setActionLoading(false);
      }
    }
  };

  // Mark message as read
  const handleMarkRead = async (id: string) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/messages/${id}/read`, { method: 'PUT' });
      if (res.ok) {
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle hide/unhide message from public website
  const handleToggleHideMessage = async (id: string) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/messages/${id}/toggle-hide`, { method: 'PUT' });
      if (res.ok) {
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Add project
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle || !pDesc) {
      alert('Please fill out the Title and Description.');
      return;
    }
    setActionLoading(true);

    const tagsArray = pTags.split(',').map(t => t.trim()).filter(Boolean);
    const bulletsArray = pBullets.split('\n').map(b => b.trim()).filter(Boolean);

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: pTitle,
          description: pDesc,
          category: pCategory,
          tags: tagsArray,
          image: pImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          github: pGithub,
          liveUrl: pLiveUrl,
          bullets: bulletsArray
        })
      });

      if (res.ok) {
        setPTitle('');
        setPDesc('');
        setPTags('');
        setPImage('');
        setPGithub('');
        setPLiveUrl('');
        setPBullets('');
        onRefresh();
        alert('Transaction Successful: Dynamic Project Indexed.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (id: string) => {
    if (confirm('Are you sure you want to drop this project row from Oracle relational space?')) {
      setActionLoading(true);
      try {
        const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
        if (res.ok) {
          onRefresh();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setActionLoading(false);
      }
    }
  };

  // Add Gallery Item
  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle || !gImageUrl) {
      alert('Title and Image URL are required.');
      return;
    }
    setActionLoading(true);

    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: gTitle,
          description: gDesc,
          category: gCategory,
          imageUrl: gImageUrl
        })
      });

      if (res.ok) {
        setGTitle('');
        setGDesc('');
        setGImageUrl('');
        onRefresh();
        alert('Transaction Successful: Gallery Asset Indexed.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Gallery Item
  const handleDeleteGallery = async (id: string) => {
    if (confirm('Are you sure you want to wipe this image asset from gallery db?')) {
      setActionLoading(true);
      try {
        const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
        if (res.ok) {
          onRefresh();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setActionLoading(false);
      }
    }
  };

  // Save Profile Texts
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heroTitle: profHeroTitle,
          heroSubtitle: profHeroSubtitle,
          aboutName: profAboutName,
          aboutRole: profAboutRole,
          aboutLocation: profAboutLocation,
          aboutPassion: profAboutPassion,
          aboutCurrentFocus: profAboutFocus,
          aboutPara1: profAboutPara1,
          aboutPara2: profAboutPara2
        })
      });

      if (res.ok) {
        onRefresh();
        alert('SGA RAM BUFFER REALLOCATED: Biography parameters compiled successfully.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('ACC_DENIED: Only PDF formatted files are accepted.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('ACC_DENIED: File payload exceeds maximum database bounds of 5MB.');
      return;
    }

    setUploadStatus('READING_PAYLOAD...');
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      setUploadStatus('TRANSMITTING_TO_SGA...');
      try {
        const res = await fetch('/api/resume/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pdfBase64: base64Data, filename: file.name })
        });
        if (res.ok) {
          setUploadStatus('SUCCESS: CUSTOM_PDF_COMPILED_ON_HOST.');
          onRefresh();
        } else {
          setUploadStatus('ERR: HOST_TRANSMISSION_FAILED.');
        }
      } catch (err) {
        console.error(err);
        setUploadStatus('ERR: SYSTEM_FAILOVER_TIMEOUT.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteCustomPdf = async () => {
    if (confirm('Are you sure you want to drop the custom PDF resume from Oracle relational space?')) {
      setUploadStatus('DROPPING_PAYLOAD...');
      try {
        const res = await fetch('/api/resume/upload', { method: 'DELETE' });
        if (res.ok) {
          setUploadStatus('SUCCESS: DYNAMIC_PREVIEW_RE_ESTABLISHED.');
          onRefresh();
        } else {
          setUploadStatus('ERR: DROP_TRANSACTION_FAILED.');
        }
      } catch (err) {
        console.error(err);
        setUploadStatus('ERR: CONNECTION_ERROR.');
      }
    }
  };

  // Save Resume Details
  const handleSaveResume = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...profile,
          resumeSummary: resSummary,
          resumeTechSkills: resTechSkills,
          resumeExp1_title: resExp1Title,
          resumeExp1_company_date: resExp1CompanyDate,
          resumeExp1_desc: resExp1Desc,
          resumeExp2_title: resExp2Title,
          resumeExp2_company_date: resExp2CompanyDate,
          resumeExp2_desc: resExp2Desc,
          resumeEducation: resEducation,
          resumeAccolades: resAccolades
        })
      });

      if (res.ok) {
        onRefresh();
        alert('SGA BUFFER COMPLETED: Custom Resume details updated and synchronized successfully.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Save Skill (Create / Update)
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sName) {
      alert('Skill Name is required.');
      return;
    }
    const finalCategory = sCategory === 'CUSTOM' ? sCustomCategory : sCategory;
    if (!finalCategory) {
      alert('Skill Category is required.');
      return;
    }

    setActionLoading(true);
    try {
      const url = editingSkillId ? `/api/skills/${editingSkillId}` : '/api/skills';
      const method = editingSkillId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: sName,
          level: Number(sLevel),
          category: finalCategory
        })
      });

      if (res.ok) {
        setSName('');
        setSLevel(85);
        setEditingSkillId(null);
        setSCustomCategory('');
        onRefresh();
        alert(editingSkillId ? 'Transaction Successful: Skill parameters updated.' : 'Transaction Successful: New Skill Indexed.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Skill
  const handleDeleteSkill = async (id: string) => {
    if (confirm('Are you sure you want to drop this skill row from the database?')) {
      setActionLoading(true);
      try {
        const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
        if (res.ok) {
          onRefresh();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setActionLoading(false);
      }
    }
  };

  // Start Editing Skill
  const handleStartEditSkill = (skill: Skill) => {
    setEditingSkillId(skill.id);
    setSName(skill.name);
    setSLevel(skill.level);
    const isStandard = [
      'Oracle Database Administration',
      'Performance & High Availability',
      'Infrastructure & DevOps Automation'
    ].includes(skill.category);

    if (isStandard) {
      setSCategory(skill.category);
      setSCustomCategory('');
    } else {
      setSCategory('CUSTOM');
      setSCustomCategory(skill.category);
    }
  };

  // Save Language (Create / Update)
  const handleSaveLanguage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!langName) {
      alert('Language Name is required.');
      return;
    }

    setActionLoading(true);
    try {
      const url = editingLangId ? `/api/languages/${editingLangId}` : '/api/languages';
      const method = editingLangId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: langName,
          readRate: langRead,
          writeRate: langWrite,
          speakingRate: langSpeak
        })
      });

      if (res.ok) {
        setLangName('');
        setLangRead('rookie');
        setLangWrite('rookie');
        setLangSpeak('rookie');
        setEditingLangId(null);
        onRefresh();
        alert(editingLangId ? 'Transaction Successful: Language parameters updated.' : 'Transaction Successful: New Language Indexed.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Language
  const handleDeleteLanguage = async (id: string) => {
    if (confirm('Are you sure you want to drop this language record from the database?')) {
      setActionLoading(true);
      try {
        const res = await fetch(`/api/languages/${id}`, { method: 'DELETE' });
        if (res.ok) {
          onRefresh();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setActionLoading(false);
      }
    }
  };

  // Start Editing Language
  const handleStartEditLanguage = (lang: Language) => {
    setEditingLangId(lang.id);
    setLangName(lang.name);
    setLangRead(lang.readRate);
    setLangWrite(lang.writeRate);
    setLangSpeak(lang.speakingRate);
  };

  const unreadMessagesCount = messages.filter(m => !m.read).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto select-none">
      <div className="relative w-full max-w-5xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-850 shadow-2xl flex flex-col max-h-[90vh] rounded-none overflow-hidden">
        
        {/* Header Console Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-black select-none">
          <div className="flex items-center gap-2.5">
            <Shield className="text-red-500 fill-red-500/10" size={18} />
            <span className="font-mono text-xs uppercase tracking-widest font-black">
              Oracle DBA cPanel // Console Control Center
            </span>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-red-600 px-2 py-0.5 rounded-none font-mono uppercase font-bold text-white tracking-widest">
                  ADMIN PRIVILEGES GRANTED
                </span>
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    sessionStorage.removeItem('cpanel_authenticated');
                  }}
                  className="text-[9px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded-none font-mono uppercase font-bold text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer flex items-center gap-1"
                  title="Lock Portal / Logout"
                >
                  <Lock size={9} />
                  <span>Lock</span>
                </button>
              </div>
            )}
            <button
              onClick={onClose}
              className="p-1 hover:text-red-400 transition-colors"
              title="Close Panel"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Action Loading Bar overlay */}
        {actionLoading && (
          <div className="h-1 bg-red-600 w-full animate-pulse absolute top-[52px]" />
        )}

        {/* NOT AUTHENTICATED - Login Window */}
        {!isAuthenticated ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-950/95 max-w-md mx-auto my-12 border border-slate-200 dark:border-slate-900">
            <div className="h-12 w-12 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 flex items-center justify-center rounded-none mb-4 text-red-500">
              <Lock size={20} />
            </div>

            <h3 className="text-sm font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
              Administrative Login Lockout
            </h3>
            <p className="text-[11px] text-slate-500 font-mono mt-1 uppercase tracking-wider">
              [ SECURE PORTAL DEPLOYED ON HOST ]
            </p>

            <form onSubmit={handleLogin} className="w-full mt-6 space-y-4">
              {loginError && (
                <div className="p-3 text-[10px] font-mono font-bold bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 uppercase tracking-widest text-left">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-left mb-1.5">
                  Enter Admin Passphrase ("k.j. md imran fahim")
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type password..."
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-mono rounded-none border border-slate-250 dark:border-slate-800 focus:outline-hidden focus:border-red-500 transition-colors"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
              >
                COMPILE ENCRYPTION METRICS
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED - DASHBOARD PANELS */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50 dark:bg-slate-950">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-56 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-900 flex flex-row md:flex-col p-2 gap-1 overflow-x-auto md:overflow-x-visible select-none">
              
              {/* Tab: Inbox */}
              <button
                onClick={() => setActiveTab('inbox')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'inbox'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <Inbox size={14} />
                <span>Inbox Messages</span>
                {unreadMessagesCount > 0 && (
                  <span className="ml-auto bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded-none font-bold animate-pulse font-mono">
                    {unreadMessagesCount}
                  </span>
                )}
              </button>

              {/* Tab: Manage Projects */}
              <button
                onClick={() => setActiveTab('projects')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'projects'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <LayoutGrid size={14} />
                <span>Manage Projects</span>
              </button>

              {/* Tab: Manage Gallery */}
              <button
                onClick={() => setActiveTab('gallery')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'gallery'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <Image size={14} />
                <span>Manage Gallery</span>
              </button>

              {/* Tab: Edit Profile */}
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'profile'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <FileText size={14} />
                <span>Edit Biography</span>
              </button>

              {/* Tab: Manage Skills */}
              <button
                onClick={() => setActiveTab('skills')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'skills'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <Code size={14} />
                <span>Manage Skills</span>
              </button>

              {/* Tab: Manage Languages */}
              <button
                onClick={() => setActiveTab('languages')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'languages'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <Globe size={14} />
                <span>Manage Languages</span>
              </button>

              {/* Tab: Manage Resume */}
              <button
                onClick={() => setActiveTab('resume')}
                className={`flex items-center gap-2 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors rounded-none border w-full shrink-0 md:shrink ${
                  activeTab === 'resume'
                    ? 'bg-red-600/10 dark:bg-red-950/20 text-red-600 dark:text-red-400 border-red-500/30'
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-850'
                }`}
              >
                <FileText size={14} />
                <span>Manage Resume</span>
              </button>

              {/* Trigger Refresh */}
              <button
                onClick={onRefresh}
                className="mt-auto hidden md:flex items-center gap-2 px-4 py-2.5 text-left font-mono text-[10px] text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <RefreshCw size={11} className="animate-spin" style={{ animationDuration: '8s' }} />
                <span>Sync DB Buffers</span>
              </button>
            </div>

            {/* Active Tab Screen Area */}
            <div className="flex-1 p-6 overflow-y-auto max-h-[100%]">
              
              {/* 1. INBOX MESSAGES TAB */}
              {activeTab === 'inbox' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-4">
                    <div>
                      <h4 className="text-sm font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
                        Database Message Logs Inbox
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">
                        // SECURE MESSAGE REGISTER // {messages.length} SECTOR RECORDS
                      </p>
                    </div>
                  </div>

                  {messages.length === 0 ? (
                    <div className="py-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-200 dark:border-slate-900 p-8">
                      <Mail size={24} className="mx-auto mb-2 opacity-50" />
                      <span>NO TRANSACTION LOGS COMMITTED BY EXTERNAL VISITORS.</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-5 rounded-none border transition-colors relative flex flex-col ${
                            msg.read 
                              ? 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-900' 
                              : 'bg-white dark:bg-slate-900 border-red-500/40 dark:border-red-950/60 shadow-xs shadow-red-500/5'
                          }`}
                        >
                          {/* Unread Status Tag */}
                          {!msg.read && (
                            <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] px-2 py-0.5 uppercase tracking-widest font-mono font-bold">
                              NEW UNREAD PACKET
                            </div>
                          )}

                          {/* Message Header Info */}
                          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-850 pb-3 mb-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-800 dark:text-slate-200 uppercase font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px]">
                                {msg.name}
                              </span>
                              <a
                                href={`mailto:${msg.email}`}
                                className="text-slate-500 hover:text-red-500 transition-colors font-mono tracking-normal"
                              >
                                {msg.email}
                              </a>
                            </div>

                            <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                              <Clock size={10} />
                              <span>{msg.date}</span>
                            </span>
                          </div>

                          <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide font-mono mb-2 flex flex-wrap items-center gap-2">
                            <span>SUBJECT: {msg.subject}</span>
                            {msg.emailStatus && (
                              <span className={`px-2 py-0.5 border text-[8px] font-mono rounded-none uppercase font-bold leading-none ${
                                msg.emailStatus === 'sent'
                                  ? 'text-emerald-600 dark:text-emerald-400 border-emerald-500/20 bg-emerald-500/10'
                                  : msg.emailStatus === 'not_configured'
                                  ? 'text-amber-600 dark:text-amber-400 border-amber-500/20 bg-amber-500/10'
                                  : 'text-rose-600 dark:text-rose-400 border-rose-500/20 bg-rose-500/10'
                              }`} title={msg.emailError}>
                                {msg.emailStatus === 'sent' 
                                  ? 'SMTP DELIVERED' 
                                  : msg.emailStatus === 'not_configured' 
                                  ? 'REAL EMAIL DISCONNECTED (NEEDS SMTP CONFIG)' 
                                  : `SMTP ERROR: ${msg.emailError || 'FAILED'}`}
                              </span>
                            )}
                          </div>

                          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 font-sans break-words bg-slate-50/50 dark:bg-slate-950/40 p-3 border border-slate-100 dark:border-slate-900">
                            {msg.message}
                          </p>

                          {/* Action Controls */}
                          <div className="flex justify-end gap-2 mt-4 text-[10px] font-mono font-bold">
                            {!msg.read && (
                              <button
                                onClick={() => handleMarkRead(msg.id)}
                                className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer rounded-none"
                              >
                                <Check size={10} />
                                <span>MARK AS READ</span>
                              </button>
                            )}
                            <button
                              onClick={() => handleToggleHideMessage(msg.id)}
                              className={`flex items-center gap-1 px-3 py-1.5 border transition-all cursor-pointer rounded-none ${
                                msg.hidden 
                                  ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-600 hover:text-white hover:border-amber-600'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-600 hover:text-white hover:border-slate-600'
                              }`}
                              title={msg.hidden ? 'Currently hidden from website. Click to make visible.' : 'Currently visible on website. Click to hide.'}
                            >
                              {msg.hidden ? <EyeOff size={10} /> : <Eye size={10} />}
                              <span>{msg.hidden ? 'HIDDEN FROM WEB' : 'VISIBLE ON WEB'}</span>
                            </button>
                            <button
                              onClick={() => handleDeleteMessage(msg.id)}
                              className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer rounded-none"
                            >
                              <Trash2 size={10} />
                              <span>PURGE PACKET</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 2. MANAGE PROJECTS TAB */}
              {activeTab === 'projects' && (
                <div className="space-y-8">
                  {/* Add New Project Form */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-none shadow-xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-4">
                      // DEFINE NEW ORACLE PORTFOLIO PROJECT
                    </h4>

                    <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Project Title</label>
                        <input
                          type="text"
                          value={pTitle}
                          onChange={(e) => setPTitle(e.target.value)}
                          placeholder="e.g. Oracle 23c Free Tier Micro-partitioning Setup"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Overview Description</label>
                        <textarea
                          value={pDesc}
                          onChange={(e) => setPDesc(e.target.value)}
                          placeholder="Describe the architectural and business outcomes..."
                          rows={3}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Category Domain</label>
                        <input
                          type="text"
                          value={pCategory}
                          onChange={(e) => setPCategory(e.target.value)}
                          placeholder="e.g. infrastructure or custom-category"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Tech Tags (Comma Separated)</label>
                        <input
                          type="text"
                          value={pTags}
                          onChange={(e) => setPTags(e.target.value)}
                          placeholder="Oracle RAC, OEM, Bash, PL/SQL"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Unsplash / Asset Image URL</label>
                        <input
                          type="text"
                          value={pImage}
                          onChange={(e) => setPImage(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none mb-2"
                        />
                        <div className="flex items-center gap-2">
                          <label className="text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 border border-slate-200 dark:border-slate-700 font-mono font-bold uppercase cursor-pointer text-center block w-full">
                            <span>Upload Local Image File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    setPImage(event.target?.result as string);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                          {pImage && pImage.startsWith('data:') && (
                            <button
                              type="button"
                              onClick={() => setPImage('')}
                              className="text-[10px] bg-rose-600 hover:bg-rose-500 text-white px-2 py-1.5 border border-rose-700 font-mono font-bold uppercase cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Repository Link (Optional)</label>
                        <input
                          type="text"
                          value={pGithub}
                          onChange={(e) => setPGithub(e.target.value)}
                          placeholder="https://github.com/..."
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Live Demo / Reference Link (Optional)</label>
                        <input
                          type="text"
                          value={pLiveUrl}
                          onChange={(e) => setPLiveUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Key Implementations Checklist (One Bullet per Line)</label>
                        <textarea
                          value={pBullets}
                          onChange={(e) => setPBullets(e.target.value)}
                          placeholder="Configured 2-node failover listeners...&#10;Reduced physical read IOPS by 40%...&#10;Tested with continuous integration tests..."
                          rows={4}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none font-mono text-[11px]"
                        />
                      </div>

                      <div className="md:col-span-2 pt-2">
                        <button
                          type="submit"
                          className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                        >
                          COMMITTED TRANSACTION: DEPLOY PROJECT
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Current Projects List */}
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      // ACTIVE PROJECT RECORDS
                    </h5>

                    <div className="grid grid-cols-1 gap-4">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-none flex items-center justify-between gap-4 text-xs font-sans"
                        >
                          <div className="flex items-center gap-3 truncate">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-12 h-12 object-cover border border-slate-200 dark:border-slate-800 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="truncate">
                              <h5 className="font-bold text-slate-900 dark:text-white truncate">
                                {project.title}
                              </h5>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[9px] font-mono text-red-500 bg-red-500/10 border border-red-500/20 px-1 uppercase font-bold">
                                  {project.category}
                                </span>
                                <span className="text-[10px] text-slate-400 truncate max-w-[200px]">
                                  {project.tags.join(', ')}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-rose-600 hover:text-white border border-slate-200 dark:border-slate-700 hover:border-rose-600 transition-colors text-rose-500 cursor-pointer rounded-none"
                            title="Drop project row"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. MANAGE GALLERY TAB */}
              {activeTab === 'gallery' && (
                <div className="space-y-8">
                  {/* Add New Image Form */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-none shadow-xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-4">
                      // INDEX NEW GALLERY ASSET
                    </h4>

                    <form onSubmit={handleAddGallery} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Asset Title</label>
                        <input
                          type="text"
                          value={gTitle}
                          onChange={(e) => setGTitle(e.target.value)}
                          placeholder="e.g. Alpine Database Stack"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Category Group</label>
                        <input
                          type="text"
                          value={gCategory}
                          onChange={(e) => setGCategory(e.target.value)}
                          placeholder="e.g. work or custom-category"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Unsplash Image Link</label>
                        <input
                          type="text"
                          value={gImageUrl}
                          onChange={(e) => setGImageUrl(e.target.value)}
                          placeholder="e.g. https://images.unsplash.com/photo-..."
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none mb-2"
                        />
                        <div className="flex items-center gap-2">
                          <label className="text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 border border-slate-200 dark:border-slate-700 font-mono font-bold uppercase cursor-pointer text-center block w-full">
                            <span>Upload Local Image File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    setGImageUrl(event.target?.result as string);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                          {gImageUrl && gImageUrl.startsWith('data:') && (
                            <button
                              type="button"
                              onClick={() => setGImageUrl('')}
                              className="text-[10px] bg-rose-600 hover:bg-rose-500 text-white px-2 py-1.5 border border-rose-700 font-mono font-bold uppercase cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Short Description</label>
                        <textarea
                          value={gDesc}
                          onChange={(e) => setGDesc(e.target.value)}
                          placeholder="Describe the mood, custom gears, or scene..."
                          rows={2}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none"
                        />
                      </div>

                      <div className="md:col-span-2 pt-2">
                        <button
                          type="submit"
                          className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                        >
                          INDEX GALLERY ASSET RECORD
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Current Gallery List */}
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      // ACTIVE GALLERY IMAGE LIST ({gallery.length} IMAGES)
                    </h5>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {gallery.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-none p-3 relative flex flex-col justify-between"
                        >
                          <div className="relative aspect-video overflow-hidden border border-slate-100 dark:border-slate-800 mb-2">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/80 text-white text-[7px] font-mono font-bold uppercase">
                              {item.category}
                            </span>
                          </div>

                          <div className="truncate">
                            <h6 className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                              {item.title}
                            </h6>
                          </div>

                          <button
                            onClick={() => handleDeleteGallery(item.id)}
                            className="mt-2 w-full py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-500 hover:border-rose-600 text-[10px] font-bold font-mono uppercase tracking-widest border border-slate-200 dark:border-slate-700 transition-all cursor-pointer rounded-none flex items-center justify-center gap-1"
                          >
                            <Trash2 size={10} />
                            <span>DROP ASSET</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. EDIT PROFILE BIOGRAPHY TAB */}
              {activeTab === 'profile' && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-none shadow-xs">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-5">
                    // ADJUST BIOGRAPHY PARAMETERS
                  </h4>

                  <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Hero Role Title</label>
                        <input
                          type="text"
                          value={profHeroTitle}
                          onChange={(e) => setProfHeroTitle(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Administrative Name</label>
                        <input
                          type="text"
                          value={profAboutName}
                          onChange={(e) => setProfAboutName(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Role Sub-Title</label>
                        <input
                          type="text"
                          value={profAboutRole}
                          onChange={(e) => setProfAboutRole(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Location Coordinates</label>
                        <input
                          type="text"
                          value={profAboutLocation}
                          onChange={(e) => setProfAboutLocation(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Core Professional Passion</label>
                        <input
                          type="text"
                          value={profAboutPassion}
                          onChange={(e) => setProfAboutPassion(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Active Technical Focus</label>
                        <input
                          type="text"
                          value={profAboutFocus}
                          onChange={(e) => setProfAboutFocus(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Hero Main Sub-Headline Text</label>
                      <textarea
                        value={profHeroSubtitle}
                        onChange={(e) => setProfHeroSubtitle(e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">About Me - Introduction Narrative (Paragraph 1)</label>
                      <textarea
                        value={profAboutPara1}
                        onChange={(e) => setProfAboutPara1(e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">About Me - Technical Philosophy Narrative (Paragraph 2)</label>
                      <textarea
                        value={profAboutPara2}
                        onChange={(e) => setProfAboutPara2(e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed font-sans"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                      >
                        RE-COMPREHEND SGA HEAP BUFFER: SAVE TEXT CHANGES
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* 5. MANAGE SKILLS TAB */}
              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-4">
                    <div>
                      <h4 className="text-sm font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
                        Manage Skill Directories
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">
                        // CONFIGURE, SAVE, OR EXPUNGE PORTFOLIO TECHNICAL SKILLSETS
                      </p>
                    </div>
                  </div>

                  {/* Add / Edit Skill Form */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6">
                    <h5 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-red-600"></span>
                      {editingSkillId ? `EDIT SKILL PROTOCOL #${editingSkillId}` : 'ADD NEW SKILL PROTOCOL'}
                    </h5>

                    <form onSubmit={handleSaveSkill} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2">
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Skill Name</label>
                          <input
                            type="text"
                            value={sName}
                            onChange={(e) => setSName(e.target.value)}
                            placeholder="e.g. Oracle Database 19c"
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Proficiency Level ({sLevel}%)</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={sLevel}
                              onChange={(e) => setSLevel(Number(e.target.value))}
                              className="flex-1 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-600"
                            />
                            <span className="font-mono text-xs text-slate-900 dark:text-white min-w-[2.5rem] text-right">{sLevel}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Category Group</label>
                          <select
                            value={sCategory}
                            onChange={(e) => setSCategory(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                          >
                            <option value="Oracle Database Administration">Oracle Database Administration</option>
                            <option value="Performance & High Availability">Performance & High Availability</option>
                            <option value="Infrastructure & DevOps Automation">Infrastructure & DevOps Automation</option>
                            <option value="CUSTOM">-- Custom Skill Group --</option>
                          </select>
                        </div>

                        {sCategory === 'CUSTOM' && (
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Custom Category Name</label>
                            <input
                              type="text"
                              value={sCustomCategory}
                              onChange={(e) => setSCustomCategory(e.target.value)}
                              placeholder="e.g. Cloud Architecture & Storage"
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                              required
                            />
                          </div>
                        )}
                      </div>

                      <div className="pt-2 flex gap-3">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                        >
                          {editingSkillId ? 'COMMIT SKILL CHANGES' : 'INDEX SKILL RECORD'}
                        </button>
                        {editingSkillId && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSkillId(null);
                              setSName('');
                              setSLevel(85);
                              setSCustomCategory('');
                            }}
                            className="px-4 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors border border-slate-300 dark:border-slate-700 font-mono cursor-pointer"
                          >
                            CANCEL
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Skills Grid List */}
                  <div className="space-y-4">
                    <h5 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
                      // CONFIGURED SKILLS ({skills.length} Total Records Indexed)
                    </h5>

                    {skills.length === 0 ? (
                      <div className="py-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-200 dark:border-slate-900 p-8">
                        <Code size={24} className="mx-auto mb-2 opacity-50" />
                        <span>NO SKILL ENTRIES DETECTED IN TRANSACTION SPACE.</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.map((skill) => (
                          <div
                            key={skill.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-4 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-[9px] font-mono font-bold uppercase text-red-600 bg-red-50 dark:bg-red-950/20 px-2 py-0.5">
                                  {skill.category}
                                </span>
                                <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                                  {skill.level}%
                                </span>
                              </div>
                              <h6 className="text-xs font-display font-black text-slate-900 dark:text-white uppercase tracking-wider mt-2">
                                {skill.name}
                              </h6>
                            </div>

                            <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-100 dark:border-slate-850">
                              <button
                                onClick={() => handleStartEditSkill(skill)}
                                className="text-[10px] font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                              >
                                Edit Parameters
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(skill.id)}
                                className="text-[10px] font-mono font-bold uppercase text-red-600 dark:text-rose-400 hover:underline ml-auto flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 size={11} />
                                <span>Drop Row</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 6. MANAGE RESUME TAB */}
              {activeTab === 'resume' && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-none shadow-xs space-y-8">
                  {/* PDF Upload Section */}
                  <div className="p-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-905 rounded-none">
                    <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                      <FileText size={12} />
                      <span>// UPLOAD OWN PDF RESUME</span>
                    </h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                      Upload your own custom designed PDF resume file. This will automatically override the dynamically built jsPDF download for website visitors so they get your genuine file! Max size: 5MB.
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={handlePdfUpload}
                        className="hidden"
                        id="custom-pdf-upload"
                      />
                      <label
                        htmlFor="custom-pdf-upload"
                        className="px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-100 font-bold text-[10px] uppercase tracking-widest rounded-none border border-black dark:border-white transition-all cursor-pointer text-center font-mono"
                      >
                        Select PDF File
                      </label>

                      {profile?.customPdfBase64 ? (
                        <div className="flex-1 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800">
                          <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold truncate max-w-[200px] flex items-center gap-1">
                            <Check size={12} />
                            <span>ACTIVE: {profile.customPdfFilename || 'resume.pdf'}</span>
                          </div>
                          <button
                            type="button"
                            onClick={handleDeleteCustomPdf}
                            className="text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer flex items-center gap-1"
                          >
                            <Trash2 size={11} />
                            <span>Delete Custom PDF</span>
                          </button>
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-slate-400">
                          No custom PDF uploaded. (Dynamically compiled jsPDF is active)
                        </div>
                      )}
                    </div>

                    {uploadStatus && (
                      <div className="mt-3.5 text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase">
                        STATUS: {uploadStatus}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-slate-150 dark:border-slate-800 pt-6">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-5">
                      // CUSTOMIZE RESUME PREVIEW & DYNAMIC PDF DOWNLOAD
                    </h4>

                    <form onSubmit={handleSaveResume} className="space-y-6 text-xs font-sans">
                    {/* Summary Section */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Professional Summary Narrative</label>
                      <textarea
                        value={resSummary}
                        onChange={(e) => setResSummary(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed"
                        placeholder="Describe your primary database engineering goals and SLA expertise..."
                      />
                    </div>

                    {/* Technical Skills Section */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Key Technical Core Competencies</label>
                      <textarea
                        value={resTechSkills}
                        onChange={(e) => setResTechSkills(e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed font-mono text-[11px]"
                        placeholder="List skills (use bullet points or newlines)..."
                      />
                    </div>

                    {/* Experience 1 */}
                    <div className="border-t border-slate-100 dark:border-slate-850 pt-4 space-y-4">
                      <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                        // PRIMARY EXPERIENCE ENTRY (CURRENT)
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Job Role Title</label>
                          <input
                            type="text"
                            value={resExp1Title}
                            onChange={(e) => setResExp1Title(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                            placeholder="Senior Oracle Database Administrator"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Company, Location & Date Range</label>
                          <input
                            type="text"
                            value={resExp1CompanyDate}
                            onChange={(e) => setResExp1CompanyDate(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                            placeholder="TeleEnterprise Solutions | 2024 - PRESENT"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Core Job Responsibilities Narrative</label>
                        <textarea
                          value={resExp1Desc}
                          onChange={(e) => setResExp1Desc(e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed"
                          placeholder="List key database achievements or environments managed..."
                        />
                      </div>
                    </div>

                    {/* Experience 2 */}
                    <div className="border-t border-slate-100 dark:border-slate-850 pt-4 space-y-4">
                      <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                        // SECONDARY EXPERIENCE ENTRY (PREVIOUS)
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Job Role Title</label>
                          <input
                            type="text"
                            value={resExp2Title}
                            onChange={(e) => setResExp2Title(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                            placeholder="Database Administrator"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Company, Location & Date Range</label>
                          <input
                            type="text"
                            value={resExp2CompanyDate}
                            onChange={(e) => setResExp2CompanyDate(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none"
                            placeholder="CoreData Systems | 2022 - 2024"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Core Job Responsibilities Narrative</label>
                        <textarea
                          value={resExp2Desc}
                          onChange={(e) => setResExp2Desc(e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed"
                          placeholder="Describe your previous experience role and achievements..."
                        />
                      </div>
                    </div>

                    {/* Education & Certs */}
                    <div className="border-t border-slate-100 dark:border-slate-850 pt-4">
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Education & Certifications (One per line)</label>
                      <textarea
                        value={resEducation}
                        onChange={(e) => setResEducation(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed font-mono text-[11px]"
                        placeholder="e.g. B.S. in Computer Science & Engineering (2018 - 2022)&#10;Oracle Certified Professional (OCP)..."
                      />
                    </div>

                    {/* Accolades Section */}
                    <div className="border-t border-slate-100 dark:border-slate-850 pt-4">
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Professional Accolades & Milestones</label>
                      <textarea
                        value={resAccolades}
                        onChange={(e) => setResAccolades(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none resize-none leading-relaxed"
                        placeholder="List specific milestones, metrics, SOX compliance successes, etc..."
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                      >
                        RE-COMPRESSED BUFFER: COMMIT RESUME FIELDS
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 7. MANAGE LANGUAGES TAB */}
            {activeTab === 'languages' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-4">
                  <div>
                    <h4 className="text-sm font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
                      Manage Languages Known
                    </h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">
                      // CONFIGURE LANGUAGE DIRECTORIES, OR EDIT PROFICIENCY SPECS
                    </p>
                  </div>
                </div>

                {/* Add / Edit Language Form */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6">
                  <h5 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-red-600"></span>
                    {editingLangId ? `EDIT LANGUAGE PROTOCOL #${editingLangId}` : 'ADD NEW LANGUAGE PROTOCOL'}
                  </h5>

                  <form onSubmit={handleSaveLanguage} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="sm:col-span-1">
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Language Name</label>
                        <input
                          type="text"
                          value={langName}
                          onChange={(e) => setLangName(e.target.value)}
                          placeholder="e.g. English, French, Spanish"
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Reading proficiency</label>
                        <select
                          value={langRead}
                          onChange={(e) => setLangRead(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                        >
                          <option value="rookie">Rookie</option>
                          <option value="good">Good</option>
                          <option value="great">Great</option>
                          <option value="fluent">Fluent</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Writing proficiency</label>
                        <select
                          value={langWrite}
                          onChange={(e) => setLangWrite(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                        >
                          <option value="rookie">Rookie</option>
                          <option value="good">Good</option>
                          <option value="great">Great</option>
                          <option value="fluent">Fluent</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Speaking proficiency</label>
                        <select
                          value={langSpeak}
                          onChange={(e) => setLangSpeak(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-hidden rounded-none text-xs"
                        >
                          <option value="rookie">Rookie</option>
                          <option value="good">Good</option>
                          <option value="great">Great</option>
                          <option value="fluent">Fluent</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2 flex gap-3">
                      <button
                        type="submit"
                        className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors border border-red-700 font-mono cursor-pointer"
                      >
                        {editingLangId ? 'COMMIT LANGUAGE CHANGES' : 'INDEX LANGUAGE RECORD'}
                      </button>
                      {editingLangId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingLangId(null);
                            setLangName('');
                            setLangRead('rookie');
                            setLangWrite('rookie');
                            setLangSpeak('rookie');
                          }}
                          className="px-4 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors border border-slate-300 dark:border-slate-700 font-mono cursor-pointer"
                        >
                          CANCEL
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Languages List */}
                <div className="space-y-4">
                  <h5 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
                    // CONFIGURED LANGUAGES ({languages.length} Total Records Indexed)
                  </h5>

                  {languages.length === 0 ? (
                    <div className="py-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-200 dark:border-slate-900 p-8">
                      <Globe size={24} className="mx-auto mb-2 opacity-50" />
                      <span>NO LANGUAGE ENTRIES DETECTED IN TRANSACTION SPACE.</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {languages.map((lang) => (
                        <div 
                          key={lang.id} 
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-4 flex flex-col justify-between gap-3 text-xs"
                        >
                          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-2">
                            <div>
                              <h6 className="font-display font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                                {lang.name}
                              </h6>
                            </div>
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => handleStartEditLanguage(lang)}
                                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[9px] font-mono font-bold text-slate-600 dark:text-slate-300 uppercase border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                              >
                                EDIT
                              </button>
                              <button
                                onClick={() => handleDeleteLanguage(lang.id)}
                                className="px-2 py-1 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-[9px] font-mono font-bold text-rose-600 dark:text-rose-400 uppercase border border-rose-200/40 dark:border-rose-900/40 transition-colors cursor-pointer"
                              >
                                DELETE
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            <div>
                              <span className="block text-[8px] text-slate-400 uppercase">READING</span>
                              <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.readRate || 'rookie'}</span>
                            </div>
                            <div>
                              <span className="block text-[8px] text-slate-400 uppercase">WRITING</span>
                              <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.writeRate || 'rookie'}</span>
                            </div>
                            <div>
                              <span className="block text-[8px] text-slate-400 uppercase">SPEAKING</span>
                              <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.speakingRate || 'rookie'}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
