import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Send, Copy, Check, Sparkles, MapPin, AlertCircle, ArrowUp, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playCyberSound } from '../utils/audio';
import { downloadResume } from '../utils/resume';

interface ContactSectionProps {
  isMuted: boolean;
  reducedMotion?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ContactSection: React.FC<ContactSectionProps> = ({ isMuted, reducedMotion = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim()) {
      errs.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message should contain at least 10 characters';
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      playCyberSound('beep', isMuted);
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    playCyberSound('success', isMuted);
    setIsSubmitted(true);

    const mailtoUrl = `mailto:${PERSONAL_INFO.social.email}?subject=${encodeURIComponent(
      `[Portfolio] ${formData.subject}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = () => {
    playCyberSound('click', isMuted);
    navigator.clipboard.writeText(PERSONAL_INFO.social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    playCyberSound('click', isMuted);
    navigator.clipboard.writeText(PERSONAL_INFO.social.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const scrollToTop = () => {
    playCyberSound('click', isMuted);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const telHref = `tel:${PERSONAL_INFO.social.phone.replace(/\s+/g, '')}`;

  return (
    <section id="contact" className="py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-xs font-mono-code text-cyan-400 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>07. TRANSMISSION CHANNEL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-cyber font-bold tracking-tight text-white">
            Get In Touch
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-code">
            <span>Direct Outreach</span>
            <span aria-hidden="true">·</span>
            <span>Internships, Collaborations &amp; Technical Discussions</span>
          </div>
        </motion.div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Connect & Links (col-span-5) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 rounded-2xl border border-cyan-500/20 bg-slate-950/70 backdrop-blur-md space-y-5 hover:border-cyan-500/35 hover:shadow-[0_0_35px_-10px_rgba(6,182,212,0.2)] transition-all duration-300">
              <h3 className="font-cyber font-bold text-xl text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Let&apos;s Connect
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Open to internship opportunities, project collaborations, and technical discussions in AI, Machine Learning, and Full-Stack Web Development.
              </p>

              {/* Direct Phone Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono-code text-slate-400 uppercase tracking-wider block">
                  Phone Number
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={telHref}
                    onClick={() => playCyberSound('click', isMuted)}
                    className="flex items-center gap-2 text-xs font-mono-code text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline truncate"
                  >
                    <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.social.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="p-1.5 rounded-md border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500 transition-colors cursor-pointer"
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Direct Email Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono-code text-slate-400 uppercase tracking-wider block">
                  Email Address
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.social.email}`}
                    onClick={() => playCyberSound('click', isMuted)}
                    className="flex items-center gap-2 text-xs font-mono-code text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline truncate"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.social.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-md border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500 transition-colors cursor-pointer"
                    title="Copy Email Address"
                    aria-label="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Location telemetry */}
              <div className="flex items-center gap-2 text-xs font-mono-code text-slate-400">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              {/* Social Channels & Resume */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <span className="text-xs font-mono-code text-slate-400 block">
                  Verified Channels &amp; Resume:
                </span>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={PERSONAL_INFO.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playCyberSound('click', isMuted)}
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-slate-900 text-slate-200 text-xs font-mono-code flex items-center justify-center gap-2 transition-all group"
                  >
                    <Github className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playCyberSound('click', isMuted)}
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-slate-900 text-slate-200 text-xs font-mono-code flex items-center justify-center gap-2 transition-all group"
                  >
                    <Linkedin className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    playCyberSound('click', isMuted);
                    void downloadResume();
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-teal-400/40 bg-teal-950/30 hover:border-teal-300 hover:bg-teal-900/40 text-teal-300 text-xs font-mono-code font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (Poornima_A_Resume.pdf)</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form with Validation (col-span-7) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-950/70 backdrop-blur-md relative hover:border-cyan-500/30 transition-colors duration-300">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 font-mono-code">
                  <div className="w-14 h-14 rounded-full bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="font-cyber font-bold text-2xl text-white">
                    Transmission Dispatched
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md">
                    Thank you, <strong className="text-cyan-300">{formData.name}</strong>. Your email client has been initialized. You can also reach out directly at{' '}
                    <a href={`mailto:${PERSONAL_INFO.social.email}`} className="text-cyan-400 underline">
                      {PERSONAL_INFO.social.email}
                    </a>.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 text-xs hover:bg-cyan-500/20 transition-colors cursor-pointer"
                  >
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono-code">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-300 block">
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors ${
                          errors.name ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-300 block">
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors ${
                          errors.email ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-300 block">
                      Subject <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Internship Opportunity / Project Collaboration"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors ${
                        errors.subject ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-300 block">
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Enter your message details..."
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-colors resize-none ${
                        errors.message ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-slate-950 font-mono-code font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-slate-400">
          <div>
            <span>© {new Date().getFullYear()} POORNIMA.EXE</span>
            <span aria-hidden="true"> · </span>
            <span>Poornima A. · REVA University</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={telHref}
              className="hover:text-cyan-400 transition-colors"
            >
              {PERSONAL_INFO.social.phone}
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.social.email}`}
              className="hover:text-cyan-400 transition-colors"
            >
              Email
            </a>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-cyan-400 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
