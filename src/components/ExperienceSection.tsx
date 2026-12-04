import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { INTERNSHIP_DATA, CERTIFICATIONS_LIST } from '../data/portfolioData';

interface ExperienceSectionProps {
  reducedMotion?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ reducedMotion = false }) => {
  return (
    <section id="experience" className="py-24 relative z-20">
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
            <span>05. EXPERIENCE &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-cyber font-bold tracking-tight text-white">
            Internship &amp; Certifications
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-code">
            <span>Industry Exposure &amp; Verified Learning</span>
            <span aria-hidden="true">·</span>
            <span>{INTERNSHIP_DATA.organization} &amp; Technical Certifications</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Internship Card (col-span-5) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden shadow-[0_0_35px_-10px_rgba(6,182,212,0.15)] hover:border-cyan-500/40 hover:shadow-[0_0_45px_-10px_rgba(6,182,212,0.25)] transition-all duration-300 flex-1 flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/40" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/40" />

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono-code text-cyan-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    INTERNSHIP
                  </span>
                </div>

                <div>
                  <h3 className="font-cyber font-bold text-2xl text-white">
                    {INTERNSHIP_DATA.organization}
                  </h3>
                  <p className="text-sm text-cyan-300 font-mono-code mt-1">
                    {INTERNSHIP_DATA.title}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {INTERNSHIP_DATA.summary}
                </p>

                <div className="space-y-2.5 pt-2">
                  {INTERNSHIP_DATA.focusAreas.map((area, idx) => (
                    <motion.div
                      key={idx}
                      initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.4,
                        delay: reducedMotion ? 0 : 0.1 + idx * 0.07,
                        ease: EASE_OUT,
                      }}
                      className="p-3 rounded-xl border border-slate-800 bg-slate-900/40 flex items-start gap-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono-code text-slate-400">
                <span>Organization: {INTERNSHIP_DATA.organization}</span>
                <span className="text-cyan-400">Completed</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Certifications Grid (col-span-7) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.08, ease: EASE_OUT }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-cyber font-bold text-xl text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-cyan-400" />
                    <span>Certifications &amp; Programs</span>
                  </h3>
                  <span className="text-xs font-mono-code text-cyan-400">
                    {CERTIFICATIONS_LIST.length} Credentials
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CERTIFICATIONS_LIST.map((cert, idx) => (
                    <motion.div
                      key={cert.title}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.42,
                        delay: reducedMotion ? 0 : 0.08 + idx * 0.07,
                        ease: EASE_OUT,
                      }}
                      className="group p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-cyan-500/45 hover:bg-slate-900/80 hover:shadow-[0_0_24px_-6px_rgba(6,182,212,0.22)] transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-mono-code mb-2">
                          <span className="text-cyan-400">{cert.category}</span>
                          <span className="text-slate-500">0{idx + 1}</span>
                        </div>
                        <h4 className="font-cyber font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                          {cert.title}
                          {cert.provider ? ` – ${cert.provider}` : ''}
                        </h4>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                        <span>{cert.provider ? `Platform: ${cert.provider}` : 'Certified Credential'}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono-code text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Python, Data Analysis, Visualization &amp; Data Structures</span>
                </span>
                <span className="text-cyan-400">Verified</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
