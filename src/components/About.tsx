import { motion } from 'motion/react';
import { Terminal, Heart, Coffee, Compass, Laptop, Database, Globe } from 'lucide-react';

interface AboutProps {
  profile?: {
    aboutName?: string;
    aboutRole?: string;
    aboutLocation?: string;
    aboutPassion?: string;
    aboutCurrentFocus?: string;
    aboutPara1?: string;
    aboutPara2?: string;
  };
  languages?: any[];
}

export default function About({ profile, languages = [] }: AboutProps) {
  const name = profile?.aboutName || "Khandakar jamil md Imran fahim";
  const role = profile?.aboutRole || "Senior Oracle Database Administrator";
  const location = profile?.aboutLocation || "Bangladesh";
  const passion = profile?.aboutPassion || "Maximizing throughput, security, and database resilience";
  const currentFocus = profile?.aboutCurrentFocus || "Scaling cloud database infrastructure & zero-downtime clustering";
  const para1 = profile?.aboutPara1 || "For as long as I can remember, I've had a strong desire to configure, secure, and optimize complex data storage architectures. Over the years, that curiosity has translated into a full-time pursuit of administering mission-critical Oracle database estates.";
  const para2 = profile?.aboutPara2 || "I believe enterprise databases should be rock-solid, highly secured, and optimized for sub-millisecond query responses. From resolving row lock contentions and fine-tuning query execution plans to designing multi-site disaster recovery environments, I make sure the data layer operates flawlessly under peak production workloads.";

  const codeString = `{
  "name": "${name}",
  "role": "${role}",
  "location": "${location}",
  "passion": "${passion}",
  "expertise": [
    "Oracle 19c/23c RAC",
    "SQL & PL/SQL Tuning",
    "GoldenGate Replication",
    "RMAN Backup & Recovery"
  ],
  "currentFocus": "${currentFocus}",
  "values": {
    "zeroDataLoss": true,
    "highAvailability": "99.999%",
    "performanceOptimization": true
  }
}`;

  const specialties = [
    {
      icon: <Database className="text-indigo-500" size={24} />,
      title: 'Database Infrastructure & RAC',
      desc: 'Architecting multi-tenant database clusters (CDB/PDB), setting up Automatic Storage Management (ASM), and deploying highly-available Oracle RAC systems.',
    },
    {
      icon: <Laptop className="text-violet-500" size={24} />,
      title: 'SQL Tuning & Performance',
      desc: 'Diagnosing degradation via AWR/ASH analytics, pinning optimal SQL plan baselines, optimizing SGA/PGA, and compiling high-efficiency PL/SQL procedures.',
    },
    {
      icon: <Globe className="text-emerald-500" size={24} />,
      title: 'High Availability & Replication',
      desc: 'Implementing near-zero latency replication streams via Oracle GoldenGate, Active Data Guard, and robust disaster recovery solutions via RMAN.',
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
            About Me
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1.5">
            [ System Profile &amp; Specialties ]
          </p>
          <div className="w-16 h-[1px] bg-black dark:bg-white mx-auto mt-4" />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 font-sans max-w-xl mx-auto leading-relaxed">
            I design and engineer reliable full-stack applications. Driven by mathematical precision and creative curiosity, I build scalable services with clean design patterns.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Code Window / Visual Accent */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4 }}
              className="bg-slate-950 dark:bg-slate-900 rounded-none shadow-xs overflow-hidden border border-black dark:border-slate-800"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 dark:bg-slate-950 border-b border-black dark:border-slate-800">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 bg-rose-500" />
                  <div className="w-2.5 h-2.5 bg-amber-500" />
                  <div className="w-2.5 h-2.5 bg-emerald-500" />
                </div>
                <div className="flex items-center space-x-1 text-[10px] text-slate-400 dark:text-slate-500 font-mono uppercase tracking-widest">
                  <Terminal size={10} className="text-slate-500" />
                  <span>profile.json</span>
                </div>
                <div className="w-8" /> {/* Spacer */}
              </div>

              {/* Code Editor Body */}
              <div className="p-5 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                <pre>{codeString}</pre>
              </div>
            </motion.div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono">
                // EXECUTIVE SUMMARY
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white uppercase tracking-tight">
                Engineering High-Availability &amp; High-Performance Database Systems
              </h3>
            </div>
            
            <p className="text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
              {para1}
            </p>
            
            <p className="text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
              {para2}
            </p>

            {/* Specialties Grid */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              {specialties.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-none border border-slate-100 dark:border-slate-900 hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-all"
                >
                  <div className="flex-shrink-0 mt-1 text-black dark:text-white">{item.icon}</div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs uppercase tracking-widest">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages Known Block */}
            {languages && languages.length > 0 && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-900">
                <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono block mb-3">
                  // LINGUISTIC SPECS & PROFICIENCY
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {languages.map((lang: any) => (
                    <div 
                      key={lang.id} 
                      className="p-3 bg-slate-50/50 dark:bg-slate-900/20 border border-slate-200/50 dark:border-slate-850 flex flex-col gap-2 rounded-none"
                    >
                      <div className="flex justify-between items-center border-b border-slate-200/40 dark:border-slate-800/40 pb-1.5">
                        <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                          {lang.name}
                        </span>
                        <span className="text-[8px] font-mono text-indigo-500 dark:text-indigo-400 font-bold uppercase border border-indigo-500/10 bg-indigo-500/5 px-1.5 py-0.5">
                          ACTIVE REALM
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        <div className="flex flex-col">
                          <span className="text-[8px] uppercase tracking-wider text-slate-400">READ</span>
                          <span className="font-bold uppercase text-slate-700 dark:text-slate-300">{lang.readRate || 'rookie'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] uppercase tracking-wider text-slate-400">WRITE</span>
                          <span className="font-bold uppercase text-slate-700 dark:text-slate-300">{lang.writeRate || 'rookie'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] uppercase tracking-wider text-slate-400">SPEAK</span>
                          <span className="font-bold uppercase text-slate-700 dark:text-slate-300">{lang.speakingRate || 'rookie'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Stats/Hobbies Row */}
            <div className="flex flex-wrap items-center gap-4 pt-4 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-900">
              <span className="flex items-center gap-1.5">
                <Heart className="text-slate-600 dark:text-slate-400" size={12} />
                <span>Data Integrity First</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Coffee className="text-slate-600 dark:text-slate-400" size={12} />
                <span>99.999% SLA uptime</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Compass className="text-slate-600 dark:text-slate-400" size={12} />
                <span>Continuous Learning</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
