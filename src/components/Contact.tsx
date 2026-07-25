import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, CheckCircle, Terminal, Clock, User, Trash2, Database, ShieldCheck, Activity } from 'lucide-react';
import { ContactMessage } from '../types';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Oracle RAC & Clusterware Consultation');
  const [customSubject, setCustomSubject] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const [connectionTime, setConnectionTime] = useState<string>('');

  useEffect(() => {
    setConnectionTime(new Date().toLocaleTimeString());
    
    // Initial welcome system seed
    const welcome: ContactMessage = {
      id: 'welcome-seed',
      name: 'Oracle DB Listener',
      email: 'system',
      subject: 'PORT_3000_LISTENER_ACTIVE',
      message: 'Secure listener port established on host. Any message sent through this form will trigger a database transaction. Log in to the Admin cPanel (use password Account.oracle.adminlogin.pass.no.123) to review received messages!',
      date: new Date().toLocaleDateString(),
    };

    const fetchMessages = async () => {
      try {
        const res = await fetch('/api/messages');
        if (res.ok) {
          const dbMsgs = await res.json();
          const visibleMsgs = dbMsgs.filter((msg: any) => !msg.hidden);
          setMessages([welcome, ...visibleMsgs]);
        } else {
          setMessages([welcome]);
        }
      } catch (err) {
        console.error('Failed to load message trace:', err);
        setMessages([welcome]);
      }
    };

    fetchMessages();
  }, []);

  const validateEmail = (val: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const finalSubject = subject === 'CUSTOM' ? customSubject.trim() : subject.trim();

    if (!name.trim()) {
      setValidationError('Please specify your name.');
      return;
    }
    if (!validateEmail(email)) {
      setValidationError('Please specify a valid email address.');
      return;
    }
    if (!finalSubject) {
      setValidationError('Please select or write a subject.');
      return;
    }
    if (!message.trim() || message.length < 10) {
      setValidationError('Message must be at least 10 characters long.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: finalSubject,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        const savedMessage = await res.json();
        // Insert into trace list so visitor sees their own message compiled on screen
        setMessages((prev) => [savedMessage, ...prev]);

        // Reset Form State
        setName('');
        setEmail('');
        setSubject('Oracle RAC & Clusterware Consultation');
        setCustomSubject('');
        setMessage('');
        setSubmitted(true);
        setShowMailtoFallback(false);
      } else {
        setValidationError('Database commit failed. Please verify pipeline.');
        setShowMailtoFallback(true);
      }
    } catch (err) {
      console.error(err);
      setValidationError('Network transmission failure. Server database is currently offline.');
      setShowMailtoFallback(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
            Contact Portal
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1.5">
            [ Secure Database Communication Tunnel ]
          </p>
          <div className="w-16 h-[1px] bg-black dark:bg-white mx-auto mt-4" />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
            Have an exciting enterprise cluster migration project, database optimization plan, or performance triage task? Submit your transaction packet securely directly into my database.
          </p>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-none p-6 sm:p-8 shadow-xs">
            <h3 className="text-base font-display font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Mail className="text-black dark:text-white" size={16} />
              <span>Draft Message Packet</span>
            </h3>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Validation Banner */}
                  {validationError && (
                    <div className="p-3 text-xs bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 rounded-none font-bold font-mono uppercase tracking-wider">
                      ERROR: {validationError}
                    </div>
                  )}

                  {showMailtoFallback && (
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-slate-300 text-xs font-mono space-y-2.5">
                      <p className="uppercase font-bold text-amber-500 flex items-center gap-1.5">
                        <span>⚠️ SERVERLESS STATIC DEPLOYMENT DETECTED</span>
                      </p>
                      <p className="leading-relaxed">
                        This portfolio is currently hosted on a static, serverless provider (such as Vercel or InfinityFree) where local file writing and Node.js SMTP mailers are disabled.
                      </p>
                      <p className="leading-relaxed text-[11px]">
                        Since serverless instances do not have access to the Node backend, you can submit this packet directly to me at <strong className="text-white font-sans">fahimsworkinfo@gmail.com</strong>:
                      </p>
                      <div className="pt-1.5">
                        <a
                          href={`mailto:fahimsworkinfo@gmail.com?subject=${encodeURIComponent(subject === 'CUSTOM' ? customSubject : subject)}&body=${encodeURIComponent(`Hi Fahim,\n\n${message}\n\nFrom,\n${name}\n(${email})`)}`}
                          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-2 uppercase tracking-wider font-mono text-[10px] cursor-pointer transition-colors"
                        >
                          <Mail size={12} />
                          <span>SEND VIA YOUR MAIL CLIENT</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Name Input */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setValidationError('');
                        setShowMailtoFallback(false);
                      }}
                      placeholder="e.g. Administrator John"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm rounded-none border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:border-black dark:focus:border-white transition-colors font-sans"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setValidationError('');
                        setShowMailtoFallback(false);
                      }}
                      placeholder="e.g. john@oracle-admin.com"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm rounded-none border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:border-black dark:focus:border-white transition-colors font-sans"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans mb-1.5">
                      Subject / Topic
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        setValidationError('');
                        setShowMailtoFallback(false);
                      }}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm rounded-none border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:border-black dark:focus:border-white transition-colors font-sans cursor-pointer"
                      disabled={isSubmitting}
                    >
                      <option value="Oracle RAC & Clusterware Consultation">Oracle RAC & Clusterware Consultation</option>
                      <option value="Database Migration & Upgrade Planning">Database Migration & Upgrade Planning</option>
                      <option value="Performance Tuning & Diagnostics (AWR / ASH)">Performance Tuning & Diagnostics (AWR / ASH)</option>
                      <option value="Disaster Recovery & Data Guard Deployment">Disaster Recovery & Data Guard Deployment</option>
                      <option value="Database Backup & Recovery (RMAN)">Database Backup & Recovery (RMAN)</option>
                      <option value="Cloud Infrastructure (OCI) Transition">Cloud Infrastructure (OCI) Transition</option>
                      <option value="CUSTOM">-- Write Custom Subject Topic --</option>
                    </select>

                    {subject === 'CUSTOM' && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3"
                      >
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans mb-1">
                          Specify Custom Subject Topic
                        </label>
                        <input
                          type="text"
                          value={customSubject}
                          onChange={(e) => {
                            setCustomSubject(e.target.value);
                            setValidationError('');
                            setShowMailtoFallback(false);
                          }}
                          placeholder="e.g. GoldenGate Active-Active Sync setup"
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm rounded-none border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:border-black dark:focus:border-white transition-colors font-sans"
                          disabled={isSubmitting}
                          required
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans mb-1.5">
                      Message Body
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setValidationError('');
                        setShowMailtoFallback(false);
                      }}
                      placeholder="Describe your cluster environment, SLA targets, performance metrics, or migration window..."
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm rounded-none border border-slate-200 dark:border-slate-800 focus:outline-hidden focus:border-black dark:focus:border-white transition-colors resize-none leading-relaxed font-sans"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 bg-black hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black font-bold text-xs uppercase tracking-widest rounded-none border border-black dark:border-white transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="h-4 w-4 rounded-none border-2 border-white/25 border-t-white dark:border-black/25 dark:border-t-black animate-spin" />
                    ) : (
                      <Send size={12} />
                    )}
                    <span>{isSubmitting ? 'TRANSMITTING PACKETS...' : 'COMMIT TRANSACTION'}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10"
                >
                  <div className="h-12 w-12 rounded-none bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-200 dark:border-emerald-850">
                    <CheckCircle size={20} />
                  </div>
                  <h4 className="text-base font-display font-black text-slate-900 dark:text-white uppercase tracking-widest">
                    TRANSACTION COMMITTED
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
                    Database log synchronized successfully on host server! The data packets were saved. Review them inside the Admin cPanel dashboard inbox.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-4 py-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all rounded-none cursor-pointer"
                  >
                    Transmit Another Packet
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secure Interactive Console Trace Terminal */}
          <div className="lg:col-span-6 flex flex-col h-[525px] bg-slate-950 border border-slate-900 rounded-none overflow-hidden shadow-lg">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center space-x-1.5">
                <div className="w-2.5 h-2.5 bg-rose-500" />
                <div className="w-2.5 h-2.5 bg-amber-500" />
                <div className="w-2.5 h-2.5 bg-emerald-500" />
              </div>
              <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
                <Terminal size={10} className="text-slate-500" />
                <span>imran@oracle-listener:~/.session_trace</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-none border border-emerald-500/20 uppercase font-bold animate-pulse">
                SYS_OK
              </span>
            </div>

            {/* Terminal Live Diagnostics Banner */}
            <div className="bg-slate-900/60 border-b border-slate-900 px-5 py-3 flex items-center justify-between font-mono text-[9px] text-slate-400 select-none">
              <div className="flex items-center gap-2">
                <Activity size={10} className="text-emerald-500 animate-pulse" />
                <span>HOST: BANGLADESH_RAC_NODE</span>
              </div>
              <span>EST_PORT: {connectionTime}</span>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 font-mono text-xs text-slate-300">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-3.5 rounded-none bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/80 mb-2 text-slate-400">
                    <div className="flex items-center gap-1.5 font-bold text-slate-300">
                      <Database size={10} className="text-indigo-400" />
                      <span className="truncate max-w-[150px]">{msg.name}</span>
                    </div>
                    <span className="text-[9px] text-slate-500 flex items-center gap-1">
                      <Clock size={8} />
                      <span>{msg.date}</span>
                    </span>
                  </div>

                  <div className="text-[9px] text-emerald-400 font-bold mb-1 truncate">
                    STATUS: COMMIT_COMMUNICATION_SUCCESS
                  </div>
                  {msg.emailStatus && (
                    <div className={`text-[8px] font-mono font-bold mb-1.5 px-1.5 py-0.5 border inline-block max-w-full truncate ${
                      msg.emailStatus === 'sent' 
                        ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/20'
                        : msg.emailStatus === 'not_configured'
                        ? 'text-amber-400 bg-amber-950/20 border-amber-500/20'
                        : 'text-rose-400 bg-rose-950/20 border-rose-500/20'
                    }`}>
                      SMTP_GATEWAY :: {
                        msg.emailStatus === 'sent' 
                          ? 'DELIVERED_SUCCESS (Email notification sent)'
                          : msg.emailStatus === 'not_configured'
                          ? 'IDLE_OFFLINE (Add SMTP parameters in settings for real emails)'
                          : `TRANSMIT_ERR (${msg.emailError || 'Failed to dispatch email'})`
                      }
                    </div>
                  )}
                  <div className="text-[10px] text-slate-400 font-bold mb-1 truncate">
                    Subject: {msg.subject}
                  </div>
                  <div className="text-[11px] text-slate-300 break-words leading-relaxed whitespace-pre-wrap font-sans">
                    {msg.message}
                  </div>
                  <div className="text-[8px] text-slate-600 mt-2 truncate font-mono">
                    INDEX_ID: oracle_stream::{msg.id}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
