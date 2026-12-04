import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Award, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

interface EducationSectionProps {
  reducedMotion?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EducationSection: React.FC<EducationSectionProps> = ({ reducedMotion = false }) => {
  return (
    <section id="education" className="py-24 relative z-20">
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
            <span>04. ACADEMIC PEDIGREE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-cyber font-bold tracking-tight text-white">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-code">
            <span>{EDUCATION_DATA.institution}</span>
            <span aria-hidden="true">·</span>
            <span>{EDUCATION_DATA.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="text-cyan-400">CGPA: {EDUCATION_DATA.cgpa}</span>
          </div>
        </motion.div>

        {/* Primary Education Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden shadow-[0_0_35px_-10px_rgba(6,182,212,0.15)] hover:border-cyan-500/35 hover:shadow-[0_0_45px_-10px_rgba(6,182,212,0.25)] transition-all duration-300"
        >
          {/* Subtle corner accents */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/40" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/40" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Header info (col-span-5) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-cyber font-bold text-2xl sm:text-3xl text-white">
                  {EDUCATION_DATA.institution}
                </h3>
                <p className="text-base text-cyan-300 font-medium mt-1">
                  {EDUCATION_DATA.degree}
                </p>
                <p className="text-sm text-slate-300 font-mono-code mt-0.5">
                  {EDUCATION_DATA.field}
                </p>
              </div>

              <div className="pt-2 space-y-2 text-xs font-mono-code text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>Duration: {EDUCATION_DATA.duration} (Second Year)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-teal-400" />
                  <span className="text-cyan-300 font-semibold">CGPA: {EDUCATION_DATA.cgpa}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>{EDUCATION_DATA.location}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono-code">
                <span className="text-cyan-400 font-bold block mb-1">ACADEMIC FOCUS</span>
                {EDUCATION_DATA.academicPhilosophy}
              </div>
            </div>

            {/* Right Coursework grid (col-span-7) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-cyber font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  Core Academic Focus Areas
                </h4>
                <span className="text-xs font-mono-code text-slate-400">AI &amp; ML Track</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION_DATA.courseworkHighlights.map((course, idx) => (
                  <motion.div
                    key={idx}
                    initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.4,
                      delay: reducedMotion ? 0 : 0.08 + idx * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-cyan-500/35 hover:shadow-[0_0_20px_-6px_rgba(6,182,212,0.2)] transition-all duration-300 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-200">{course}</p>
                      <span className="text-[10px] font-mono-code text-slate-400">
                        Module 0{idx + 1}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/30 text-xs font-mono-code text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>B.Tech Artificial Intelligence and Machine Learning · {EDUCATION_DATA.duration}</span>
                <span className="text-cyan-400 font-semibold">CGPA: {EDUCATION_DATA.cgpa}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
