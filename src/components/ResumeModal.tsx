import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Printer, Download, Briefcase, GraduationCap, Award, FileText } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile?: any;
  languages?: any[];
}

export default function ResumeModal({ isOpen, onClose, profile, languages = [] }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  // Extract resume values with solid defaults if profile database hasn't set them yet
  const resumeSummary = profile?.resumeSummary || 'Highly experienced Senior Oracle Database Administrator specializing in high-availability cluster setups (Oracle RAC), replication architectures (GoldenGate, Active Data Guard), database security, and advanced query tuning (AWR, ASH, SQL Tuning Advisor). Committed to ensuring 99.999% SLA uptime, flawless disaster recovery validation, and secure, high-performance database infrastructure.';
  
  const resumeTechSkills = profile?.resumeTechSkills || '• Database Administration: Oracle Database 19c / 21c / 23c, Multitenant CDB / PDB Architecture, ASM Storage, RMAN Backup & Recovery\n• High Availability & Replication: Oracle RAC (Real Application Clusters), Active Data Guard, Oracle GoldenGate\n• Infrastructure & Automation: Linux System Administration (RHEL/OEL), Shell/Bash/Python, Oracle Enterprise Manager (OEM) Cloud Control, Oracle Cloud Infrastructure (OCI)';
  
  const resumeExp1_title = profile?.resumeExp1_title || 'Senior Oracle Database Administrator';
  const resumeExp1_company_date = profile?.resumeExp1_company_date || 'TeleEnterprise Solutions  |  2024 - Present';
  const resumeExp1_desc = profile?.resumeExp1_desc || 'Administered over 80+ mission-critical multi-tenant database systems (CDBs/PDBs) on Oracle 19c. Designed and deployed 3-node Oracle RAC configurations, optimizing active-active failovers. Streamlined replication feeds with Oracle GoldenGate, reducing source-to-target latency to sub-second.';
  
  const resumeExp2_title = profile?.resumeExp2_title || 'Database Administrator';
  const resumeExp2_company_date = profile?.resumeExp2_company_date || 'CoreData Systems  |  2022 - 2024';
  const resumeExp2_desc = profile?.resumeExp2_desc || 'Monitored database health, configured automated SQL tuning advisors, and resolved critical lock contentions. Optimized physical I/O layout and storage boundaries using ASM dynamic rebalancing. Designed secure administrative realms using Oracle Database Vault and TDE tablespace encryption.';
  
  const resumeEducation = profile?.resumeEducation || 'B.S. in Computer Science & Engineering (2018 - 2022)\nOracle Certified Professional (OCP) - Database Administrator (2023 | Oracle)\nCertified Cloud Architect (2024 | Oracle Cloud Infrastructure)';
  
  const resumeAccolades = profile?.resumeAccolades || '• Optimized a critical payroll database query performance, reducing execution time from 14 minutes to 3.2 seconds.\n• Achieved 100% success rate in monthly failover drill scenarios across multi-site disaster recovery sites.\n• Maintained perfect compliance scores under SOX and PCI-DSS external audits for enterprise banking database clients.';

  const resumeText = `
${(profile?.aboutName || 'KHANDAKER IMRAN').toUpperCase()} - ${(profile?.aboutRole || 'SENIOR ORACLE DATABASE ADMINISTRATOR').toUpperCase()}
Email: ${profile?.email || 'fahimsworkinfo@gmail.com'}
Location: ${profile?.aboutLocation || 'Bangladesh'}

SUMMARY:
${resumeSummary}

TECHNICAL SKILLS:
${resumeTechSkills}

EXPERIENCE:
1. ${resumeExp1_title} - ${resumeExp1_company_date}
   ${resumeExp1_desc}

2. ${resumeExp2_title} - ${resumeExp2_company_date}
   ${resumeExp2_desc}

EDUCATION & CERTIFICATIONS:
${resumeEducation}

PROFESSIONAL ACCOLADES:
${resumeAccolades}
  `;

  const handleCopy = () => {
    navigator.clipboard.writeText(resumeText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (profile?.customPdfBase64) {
      try {
        const link = document.createElement('a');
        link.href = profile.customPdfBase64;
        link.download = profile.customPdfFilename || 'Imran_Khandaker_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      } catch (err) {
        console.error('Failed to download custom PDF, falling back to jsPDF generation:', err);
      }
    }

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Fonts and Styles
      doc.setFont('helvetica', 'bold');
      
      // Title
      doc.setFontSize(22);
      doc.text((profile?.aboutName || 'KHANDAKER IMRAN').toUpperCase(), 15, 20);
      
      // Subtitle
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(180, 0, 0); // Crimson accent matching theme
      doc.text((profile?.aboutRole || 'SENIOR ORACLE DATABASE ADMINISTRATOR').toUpperCase(), 15, 26);
      
      // Contact
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139); // Gray slate
      doc.setFontSize(8.5);
      doc.text(`Email: ${profile?.email || 'fahimsworkinfo@gmail.com'}   |   Location: ${profile?.aboutLocation || 'Bangladesh'}   |   Portfolio: ` + window.location.origin, 15, 32);
      
      // Line separator
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.line(15, 36, 195, 36);
      
      let y = 43;

      // Helper to add heading
      const addHeading = (text: string) => {
        // Check page boundaries
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(15, 23, 42); // slate-900
        doc.text(text.toUpperCase(), 15, y);
        doc.setDrawColor(226, 232, 240); // slate-200
        doc.setLineWidth(0.2);
        doc.line(15, y + 2, 195, y + 2);
        y += 8;
      };

      // Helper to add multi-line paragraph
      const addText = (text: string, fontSize: number = 9, isBold: boolean = false) => {
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(fontSize);
        doc.setTextColor(51, 65, 85); // slate-700
        const lines = doc.splitTextToSize(text, 180);
        for (let i = 0; i < lines.length; i++) {
          if (y > 280) {
            doc.addPage();
            y = 20;
          }
          doc.text(lines[i], 15, y);
          y += fontSize * 0.5 + 1.5;
        }
      };

      // 1. SUMMARY
      addHeading('// PROFESSIONAL SUMMARY');
      addText(resumeSummary, 9);
      y += 5;

      // 2. TECH SKILLS
      addHeading('// TECHNICAL SKILLS');
      const skillLines = resumeTechSkills.split('\n');
      skillLines.forEach(line => {
        if (line.trim()) {
          addText(line, 9);
        }
      });
      y += 5;

      // 3. EXPERIENCE
      addHeading('// PROFESSIONAL EXPERIENCE');
      
      // Job 1
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(resumeExp1_title.toUpperCase(), 15, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(resumeExp1_company_date, 195, y, { align: 'right' });
      y += 4.5;
      addText(resumeExp1_desc, 9);
      y += 5;

      // Job 2
      if (y > 260) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(resumeExp2_title.toUpperCase(), 15, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(resumeExp2_company_date, 195, y, { align: 'right' });
      y += 4.5;
      addText(resumeExp2_desc, 9);
      y += 5;

      // 4. EDUCATION & CERTIFICATIONS
      addHeading('// EDUCATION & CERTIFICATIONS');
      const eduLines = resumeEducation.split('\n');
      eduLines.forEach(line => {
        if (line.trim()) {
          addText(line, 9);
        }
      });
      y += 5;

      // 5. ACHIEVEMENTS
      addHeading('// PROFESSIONAL ACCOLADES');
      const accoladeLines = resumeAccolades.split('\n');
      accoladeLines.forEach(line => {
        if (line.trim()) {
          addText(line, 9);
        }
      });

      doc.save(`${(profile?.aboutName || 'Khandakar_jamil_md_Imran_fahim').replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      // Fallback to text download
      const blob = new Blob([resumeText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Khandakar_jamil_md_Imran_fahim_Resume.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-none shadow-2xl border border-slate-350 dark:border-slate-850 overflow-hidden flex flex-col z-10 max-h-[85vh]"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60 flex-shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="text-black dark:text-white" size={16} />
                <h3 className="font-display font-bold uppercase tracking-widest text-sm text-slate-900 dark:text-white">
                  Resume Preview
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-none border border-transparent hover:border-slate-300 dark:hover:border-slate-750 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {profile?.customPdfBase64 && (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border-b border-emerald-200/60 dark:border-emerald-800/60 px-6 py-3 flex items-center justify-between text-[11px] text-emerald-800 dark:text-emerald-400 select-none flex-shrink-0">
                <span className="font-mono uppercase font-bold flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span>CUSTOM PDF RESUME LOADED: {profile.customPdfFilename || 'resume.pdf'}</span>
                </span>
                <span className="text-[9px] uppercase font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 font-mono">
                  VERIFIED_UPLOADER
                </span>
              </div>
            )}

            {/* Resume Content (Scrollable) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-300">
              {/* Profile Intro */}
              <div className="text-center pb-6 border-b border-slate-200 dark:border-slate-800">
                <h4 className="text-xl font-display font-black uppercase tracking-wider text-slate-900 dark:text-white">
                  {profile?.aboutName || 'Khandakar jamil md Imran fahim'}
                </h4>
                <p className="text-[10px] text-black dark:text-white font-bold uppercase tracking-widest mt-1 font-mono">
                  [ {profile?.aboutRole || 'Senior Oracle Database Administrator'} ]
                </p>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-mono uppercase tracking-wider">
                  <span>{profile?.email || 'fahimsworkinfo@gmail.com'}</span>
                  <span>•</span>
                  <span>{profile?.aboutLocation || 'Bangladesh'}</span>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-2 pb-2">
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono">
                  <span>// PROFESSIONAL SUMMARY</span>
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {resumeSummary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-2 pb-2">
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono">
                  <span>// KEY TECHNICAL SKILLSETS</span>
                </h5>
                <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1 leading-relaxed whitespace-pre-line font-mono bg-slate-50 dark:bg-slate-950/40 p-3 border border-slate-100 dark:border-slate-900">
                  {resumeTechSkills}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-4">
                  <Briefcase size={12} className="text-slate-600 dark:text-slate-400" />
                  <span>// WORK EXPERIENCE</span>
                </h5>
                
                <div className="space-y-5">
                  <div className="relative pl-4 border-l border-black dark:border-white">
                    <div className="absolute left-[-4.5px] top-[5px] w-2 h-2 bg-black dark:bg-white" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm">
                      <strong className="text-slate-900 dark:text-white font-bold uppercase tracking-wide">
                        {resumeExp1_title}
                      </strong>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5 sm:mt-0 uppercase">
                        {resumeExp1_company_date}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {resumeExp1_desc}
                    </p>
                  </div>

                  <div className="relative pl-4 border-l border-black dark:border-white">
                    <div className="absolute left-[-4.5px] top-[5px] w-2 h-2 bg-black dark:bg-white" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm">
                      <strong className="text-slate-900 dark:text-white font-bold uppercase tracking-wide">
                        {resumeExp2_title}
                      </strong>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5 sm:mt-0 uppercase">
                        {resumeExp2_company_date}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {resumeExp2_desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-3">
                  <GraduationCap size={12} className="text-slate-600 dark:text-slate-400" />
                  <span>// EDUCATION & CERTIFICATIONS</span>
                </h5>
                <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line font-sans">
                  {resumeEducation}
                </div>
              </div>

              {/* Languages Known */}
              {languages && languages.length > 0 && (
                <div>
                  <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-2.5">
                    <span>// LANGUAGES KNOWN</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {languages.map((lang: any) => (
                      <div key={lang.id} className="p-2 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 rounded-none">
                        <span className="font-bold text-slate-900 dark:text-white block mb-1 uppercase tracking-wider">{lang.name}</span>
                        <div className="grid grid-cols-3 gap-1 text-[9px] font-mono text-slate-500 dark:text-slate-400">
                          <div>
                            <span className="text-slate-400 uppercase mr-1">READ:</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.readRate || 'rookie'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 uppercase mr-1">WRITE:</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.writeRate || 'rookie'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 uppercase mr-1">SPEAK:</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{lang.speakingRate || 'rookie'}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements */}
              <div>
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-mono mb-2.5">
                  <Award size={12} className="text-slate-600 dark:text-slate-400" />
                  <span>// PROFESSIONAL ACCOLADES</span>
                </h5>
                <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
                  {resumeAccolades}
                </div>
              </div>
            </div>

            {/* Footer controls */}
            <div className="p-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60 flex-shrink-0">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-[10px] font-bold uppercase tracking-widest rounded-none border border-slate-200 dark:border-slate-700 transition-all"
              >
                {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-4 py-2 bg-black hover:bg-slate-850 dark:bg-white dark:hover:bg-slate-150 text-white dark:text-black text-[10px] font-bold uppercase tracking-widest rounded-none border border-black dark:border-white transition-all cursor-pointer"
                >
                  <Download size={12} />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
