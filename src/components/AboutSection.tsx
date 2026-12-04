import React from 'react';
import { motion } from 'motion/react';
import { Brain, Code, Database, GraduationCap, MapPin, Sparkles, Download, Terminal, Award, Briefcase, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResume } from '../utils/resume';

interface AboutSectionProps {
  reducedMotion?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion = false }) => {
  const pillars = [
    {
      icon: Brain,
      title: 'AI & ML Studies',
      description: 'Building foundations in Python, data analysis, and machine learning at REVA University.',
      iconBoxClass: 'bg-cyan-950/50 border-cyan-500/30 text-cyan-400',
    },
    {
      icon: Code,
      title: 'Full-Stack Web',
      description: 'Developing responsive interfaces and REST APIs with React, Node.js, and Express.js.',
      iconBoxClass: 'bg-purple-950/50 border-purple-500/30 text-purple-400',
    },
    {
      icon: Database,
      title: 'Databases & CS',
      description: 'Structuring data in MySQL and Supabase alongside C, Data Structures, and Git workflows.',
      iconBoxClass: 'bg-teal-950/50 border-teal-500/30 text-teal-400',
    },
  ];

  const telemetryRows = [
    { icon: GraduationCap, label: 'Institution', value: PERSONAL_INFO.university, iconColor: 'text-cyan-400' },
    { icon: Brain, label: 'Program', value: `B.Tech AI & ML (${PERSONAL_INFO.duration})`, iconColor: 'text-purple-400' },
    { icon: Award, label: 'CGPA', value: PERSONAL_INFO.cgpa, iconColor: 'text-teal-400', highlight: true },
    { icon: Briefcase, label: 'Internship', value: 'Codomax', iconColor: 'text-cyan-400' },
    { icon: Layers, label: 'Core Stack', value: 'Python · C · React · Node.js', iconColor: 'text-teal-400' },
    { icon: MapPin, label: 'Location', value: PERSONAL_INFO.location, iconColor: 'text-cyan-400' },
  ];

  return (
    <section id="about" className="py-24 relative z-20">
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
            <span>01. SYSTEM ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-cyber font-bold tracking-tight text-white">
            About Me
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-code">
            <span>{PERSONAL_INFO.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_INFO.role}</span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_INFO.university}</span>
          </div>
        </motion.div>

        {/* 2-Column Split: Futuristic Identity Telemetry Card & Narrative Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Futuristic Text-Focused Identity & Telemetry Panel */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative rounded-2xl border border-cyan-500/25 bg-slate-950/75 p-6 sm:p-7 flex flex-col justify-between overflow-hidden group shadow-[0_0_35px_-10px_rgba(6,182,212,0.2)] hover:border-cyan-400/40 hover:shadow-[0_0_45px_-10px_rgba(6,182,212,0.3)] transition-all duration-300 flex-1">
              {/* Corner accents */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/40" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/40" />
              <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                {/* Identity Header */}
                <div className="flex items-center justify-between text-[11px] font-mono-code text-cyan-400 pb-4 border-b border-cyan-500/15">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="tracking-wider">IDENTITY_NODE // {PERSONAL_INFO.handle}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-teal-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                    <span>ONLINE</span>
                  </span>
                </div>

                {/* Elegant Typographic Highlight */}
                <div className="space-y-2">
                  <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-cyan-400/80">
                    Developer Profile
                  </p>
                  <h3 className="font-cyber font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-300 leading-tight">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm font-mono-code text-cyan-300 leading-relaxed">
                    {PERSONAL_INFO.role}
                  </p>
                  <div className="h-0.5 w-20 bg-gradient-to-r from-cyan-400 via-teal-300 to-transparent rounded-full pt-0.5" />
                </div>

                {/* Structured Telemetry Grid */}
                <div className="space-y-2.5 pt-2">
                  {telemetryRows.map((row) => {
                    const Icon = row.icon;
                    return (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-slate-800/80 bg-slate-900/50 text-xs font-mono-code"
                      >
                        <span className="flex items-center gap-2 text-slate-400 shrink-0">
                          <Icon className={`w-3.5 h-3.5 ${row.iconColor}`} />
                          <span>{row.label}</span>
                        </span>
                        <span className={`text-right truncate ${row.highlight ? 'text-cyan-300 font-bold' : 'text-slate-200'}`}>
                          {row.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Action */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs font-mono-code relative z-10">
                <span className="text-slate-400">Second-Year B.Tech</span>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    void downloadResume();
                  }}
                  className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Focus Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT }}
              className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm space-y-4 hover:border-cyan-500/30 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-cyber font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Academic &amp; Engineering Journey
                </h3>
                <span className="text-xs font-mono-code text-cyan-400/90">
                  2025–2029 · AI &amp; ML
                </span>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                I am <strong className="text-cyan-300">Poornima A.</strong>, a second-year undergraduate student pursuing a <strong className="text-cyan-300">B.Tech in Artificial Intelligence and Machine Learning at REVA University</strong> (2025–2029) in Bengaluru, Karnataka, India, currently holding a CGPA of <strong className="text-cyan-300">8.85</strong>.
              </p>

              <p className="text-slate-400 text-sm leading-relaxed">
                My programming foundation started with <span className="text-slate-200">C</span> and <span className="text-slate-200">Python</span>, where I developed a strong interest in <span className="text-slate-200">Data Structures</span>, logical problem solving, and data analysis. Through coursework and certifications in Python data analysis and visualization, I continue to strengthen my analytical and machine learning skills.
              </p>

              <p className="text-slate-400 text-sm leading-relaxed">
                Alongside my AI &amp; ML studies, I enjoy building complete web applications using <span className="text-slate-200">HTML, CSS, JavaScript, React, Node.js, Express.js, MySQL, and Supabase</span>. Projects like <em>InkSpace</em>, <em>TaskFlow</em>, the <em>IPL Ticket Booking System</em>, and my <em>2D Graphic Editor</em>—along with my internship at <em>Codomax</em>—have helped me turn classroom concepts into practical software.
              </p>
            </motion.div>

            {/* Core Competency Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: reducedMotion ? 0 : 0.14 + idx * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/50 hover:border-cyan-500/40 hover:shadow-[0_0_24px_-6px_rgba(6,182,212,0.22)] transition-all duration-300"
                  >
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center mb-2 ${pillar.iconBoxClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-1">{pillar.title}</h4>
                    <p className="text-xs text-slate-400 leading-normal">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
