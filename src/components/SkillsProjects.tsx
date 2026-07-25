import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Code, Layers, Cpu, Wrench, X, Eye } from 'lucide-react';
import { Project, Skill } from '../types';

export default function SkillsProjects({ projects: propProjects, skills: propSkills }: { projects?: Project[]; skills?: Skill[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const defaultSkillsCategories = [
    {
      title: 'Oracle Database Administration',
      icon: <Layers className="text-indigo-600 dark:text-indigo-400" size={20} />,
      skills: [
        { name: 'Oracle Database 19c / 21c / 23c', level: 95 },
        { name: 'Backup & Recovery (RMAN)', level: 94 },
        { name: 'Oracle ASM Storage Management', level: 92 },
        { name: 'Multitenant CDB / PDB Architecture', level: 90 },
        { name: 'PL/SQL Programming & Packages', level: 88 },
      ],
    },
    {
      title: 'Performance & High Availability',
      icon: <Cpu className="text-violet-600 dark:text-violet-400" size={20} />,
      skills: [
        { name: 'SQL Tuning & AWR / ASH Analysis', level: 95 },
        { name: 'Oracle RAC (Real Application Clusters)', level: 90 },
        { name: 'Oracle GoldenGate Replication', level: 88 },
        { name: 'Active Data Guard Failover', level: 92 },
        { name: 'Memory Diagnostics (SGA / PGA)', level: 89 },
      ],
    },
    {
      title: 'Infrastructure & DevOps Automation',
      icon: <Wrench className="text-emerald-600 dark:text-emerald-400" size={20} />,
      skills: [
        { name: 'Linux System Administration (RHEL/OEL)', level: 90 },
        { name: 'Oracle Enterprise Manager (OEM) Cloud', level: 91 },
        { name: 'Shell / Bash / Python Automation', level: 88 },
        { name: 'Oracle Cloud Infrastructure (OCI)', level: 84 },
        { name: 'Database Upgrades & OPatch Management', level: 89 },
      ],
    },
  ];

  let skillsCategories = defaultSkillsCategories;

  if (propSkills !== undefined) {
    const grouped: { [key: string]: { name: string; level: number }[] } = {};
    propSkills.forEach(s => {
      const cat = s.category || 'Other Skills';
      if (!grouped[cat]) {
        grouped[cat] = [];
      }
      grouped[cat].push({ name: s.name, level: s.level });
    });

    skillsCategories = Object.keys(grouped).map(catName => {
      let icon = <Wrench className="text-emerald-600 dark:text-emerald-400" size={20} />;
      if (catName.toLowerCase().includes('database') || catName.toLowerCase().includes('administration')) {
        icon = <Layers className="text-indigo-600 dark:text-indigo-400" size={20} />;
      } else if (catName.toLowerCase().includes('performance') || catName.toLowerCase().includes('availability') || catName.toLowerCase().includes('high')) {
        icon = <Cpu className="text-violet-600 dark:text-violet-400" size={20} />;
      }
      return {
        title: catName,
        icon,
        skills: grouped[catName]
      };
    });
  }

  const defaultProjects: Project[] = [
    {
      id: 'p1',
      title: 'High-Availability Oracle RAC Cluster',
      description: 'Designed and implemented a 3-node Oracle RAC (Real Application Clusters) 19c database cluster on Oracle Enterprise Linux with ASM storage.',
      category: 'infrastructure',
      tags: ['Oracle RAC', 'Oracle ASM', 'Grid Infrastructure', 'OEL Linux', 'RMAN'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      github: 'https://github.com',
      liveUrl: 'https://example.com',
      features: [
        'Configured active-active clustering to eliminate single points of failure and maximize uptime.',
        'Established Automatic Storage Management (ASM) with dynamic disk group rebalancing for I/O performance.',
        'Set up RMAN backup strategy with multi-tiered backup schedules to tape and cloud storage.',
        'Achieved 99.999% high availability and seamless application failover using Fast Application Notification.'
      ],
    },
    {
      id: 'p2',
      title: 'Zero-Downtime GoldenGate Migration',
      description: 'Zero-downtime, cross-platform migration of a multi-terabyte production data warehouse from on-premise AIX to Oracle Cloud Infrastructure (OCI).',
      category: 'migration',
      tags: ['GoldenGate', 'Oracle OCI', 'Data Guard', 'PL/SQL', 'Database Migration'],
      image: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=800&q=80',
      github: 'https://github.com',
      liveUrl: 'https://example.com',
      features: [
        'Configured active-active unidirectional replication using Oracle GoldenGate to synchronize databases in real-time.',
        'Performed schema refactoring and index optimization to support higher transaction throughput post-migration.',
        'Created extensive pre- and post-migration validation scripts to ensure 100% data consistency.',
        'Reduced planned cutover window from 24 hours to under 5 minutes for a critical financial application.'
      ],
    },
    {
      id: 'p3',
      title: 'Automated Performance Diagnostics Engine',
      description: 'An automated monitoring and alerts dashboard that parses AWR/ASH data logs, tracks SQL execution plans, and flags degradation patterns.',
      category: 'performance',
      tags: ['AWR / ASH', 'SQL Tuning', 'Python Shell', 'OEM Cloud Control', 'Diagnostics'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      github: 'https://github.com',
      liveUrl: 'https://example.com',
      features: [
        'Programmed PL/SQL and Shell daemon scripts to continuously capture high-load SQL statements.',
        'Correlated SQL plan changes with physical I/O spikes to automatically generate tuning recommendations.',
        'Implemented custom OEM (Oracle Enterprise Manager) metrics and dashboard tracking.',
        'Reduced system alerts and performance triage times by 60% through proactive plan baselines (SPM).'
      ],
    },
    {
      id: 'p4',
      title: 'Database Security & Vault Integration',
      description: 'Enterprise-wide implementation of Oracle Transparent Data Encryption (TDE), Database Vault, and Audit Vault to meet stringent compliance mandates.',
      category: 'security',
      tags: ['Oracle TDE', 'Database Vault', 'Audit Vault', 'Data Masking', 'SOX Compliance'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      github: 'https://github.com',
      liveUrl: 'https://example.com',
      features: [
        'Deployed tablespace-level Transparent Data Encryption with Oracle Key Vault integration.',
        'Configured Database Vault realms to prevent privileged administrative accounts from accessing sensitive payroll tables.',
        'Designed unified auditing policies utilizing Syslog-based transport to Audit Vault.',
        'Successfully passed 100% of SOX and PCI-DSS external compliance audit checkpoints.'
      ],
    },
  ];

  const projects = propProjects !== undefined ? propProjects : defaultProjects;

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="skills-projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/30 dark:bg-slate-950 scroll-mt-20 border-b border-slate-200 dark:border-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
            Skills &amp; Projects
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1.5">
            [ Competencies &amp; Case Studies ]
          </p>
          <div className="w-16 h-[1px] bg-black dark:bg-white mx-auto mt-4" />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 font-sans max-w-xl mx-auto leading-relaxed">
            A precise alignment of technical capability and its practical execution. Modular systems designed with performance first in mind.
          </p>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-8 justify-center sm:justify-start">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono">// SPECIALIZATION SPECS</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillsCategories.map((cat, i) => (
              <div
                key={i}
                className="p-6 rounded-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs relative"
              >
                {/* Accent corner for geometric look */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-slate-400 dark:border-slate-600" />
                
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="text-black dark:text-white">{cat.icon}</div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs uppercase tracking-widest">
                    {cat.title}
                  </h4>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={si}>
                      <div className="flex justify-between text-xs font-sans mb-1.5">
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{skill.name}</span>
                        <span className="text-slate-500 dark:text-slate-400 font-mono text-[10px]">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/80 rounded-none overflow-hidden border border-slate-200/50 dark:border-slate-700/30">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: si * 0.04 }}
                          className="h-full bg-black dark:bg-slate-300 rounded-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono">// SELECTED WORK REPOSITORY</span>
            </div>

            {/* Category Filters - Sharp Tabs */}
            <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-none border border-slate-200 dark:border-slate-800">
              {['all', ...Array.from(new Set(projects.map((p) => p.category)))].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-widest transition-all rounded-none ${
                    activeCategory === cat
                      ? 'bg-black dark:bg-slate-800 text-white dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {cat === 'all'
                    ? 'All'
                    : cat === 'infrastructure'
                    ? 'Infra / RAC'
                    : cat === 'performance'
                    ? 'Tuning'
                    : cat === 'migration'
                    ? 'Migration'
                    : cat === 'security'
                    ? 'Security'
                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="group relative flex flex-col rounded-none overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 shadow-xs hover:border-black dark:hover:border-slate-400 transition-all"
                >
                  {/* Image container with hover overlay */}
                  <div className="relative h-48 sm:h-56 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-350"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-200">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-none hover:bg-slate-100 transition-all"
                        title="View Details"
                      >
                        Explore Project
                      </button>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-none text-[9px] font-mono font-medium bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 self-center pl-1">
                            +{project.tags.length - 3} more
                          </span>
                        )}
                      </div>

                      <h4 className="font-display font-bold text-base uppercase tracking-tight text-slate-900 dark:text-white mb-2 leading-snug">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-black hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white text-xs font-bold uppercase tracking-widest font-mono flex items-center gap-1.5"
                      >
                        <span>[ DETAILS ]</span>
                      </button>

                      <div className="flex gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
                            title="GitHub"
                          >
                            <Github size={16} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-black dark:text-slate-500 dark:hover:text-white transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Project Detail Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 15 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-white dark:bg-slate-900 rounded-none shadow-xl border border-black dark:border-slate-800 overflow-hidden flex flex-col z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-none bg-black text-white hover:bg-slate-800 border border-black transition-colors"
              >
                <X size={14} />
              </button>

              {/* Hero Image */}
              <div className="relative h-48 sm:h-56 flex-shrink-0 border-b border-black dark:border-slate-800">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="px-2 py-0.5 text-[9px] font-mono bg-white text-black font-bold uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-display font-black text-white mt-1.5 uppercase tracking-wide">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Contents (Scrollable) */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-300">
                {/* Description */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-2">
                    // PROJECT OVERVIEW
                  </h5>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-3">
                    // KEY IMPLEMENTATIONS
                  </h5>
                  <ul className="space-y-2">
                    {(selectedProject.features || (selectedProject as any).bullets || []).map((feat: string, i: number) => (
                      <li key={i} className="flex gap-2 text-xs leading-relaxed">
                        <span className="text-black dark:text-white select-none font-bold">»</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-2.5">
                    // TECHNOLOGIES INTEGRATED
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-none text-[9px] font-mono bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950 flex-shrink-0">
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono uppercase tracking-widest">
                  AUTHOR: K. IMRAN
                </span>
                
                <div className="flex items-center gap-2">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-800 dark:text-white text-xs font-bold uppercase tracking-widest rounded-none border border-slate-200 dark:border-slate-700 transition-all"
                    >
                      <Github size={12} />
                      <span>Repo</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-widest rounded-none border border-black dark:border-white transition-all"
                    >
                      <ExternalLink size={12} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
