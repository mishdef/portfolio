import React from 'react';
import { ResumeData } from '../../types/portfolio';
import { Briefcase, GraduationCap, Wrench, Globe, CheckCircle2, Printer } from 'lucide-react';

interface ResumeTabProps {
  resume: ResumeData;
  name: string;
  role: string;
  status: string;
}

export const ResumeTab: React.FC<ResumeTabProps> = ({ resume, name, role, status }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-10">
      {/* Header with Print action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-neutral-300">
        <div>
          <span className="font-typewriter text-xs uppercase font-bold text-neutral-500 tracking-wider">
            Curriculum Vitae / Dossier
          </span>
          <h2 className="font-display font-black text-2xl text-neutral-900 mt-1">{name}</h2>
          <p className="font-sans-clean text-sm text-neutral-600 font-medium">{role}</p>
        </div>

        <button
          onClick={handlePrint}
          className="no-print inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-medium rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Summary Box */}
      <div className="bg-[#FAF8F3] border-l-4 border-neutral-900 p-5 rounded-r-lg">
        <h3 className="font-typewriter text-xs font-bold uppercase text-neutral-500 mb-2">
          Professional Summary & Focus
        </h3>
        <p className="font-sans-clean text-neutral-800 text-sm md:text-base leading-relaxed">
          {resume.summary}
        </p>
      </div>

      {/* Experience Section */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Briefcase className="w-4 h-4 text-neutral-700" />
          <h3 className="font-display font-bold text-lg text-neutral-900">Work Experience & Practice</h3>
        </div>

        <div className="space-y-6">
          {resume.experience.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-6 pb-6 border-l-2 border-neutral-300 last:border-transparent last:pb-0"
            >
              {/* Dot on timeline */}
              <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-neutral-900 border-2 border-[#F4EFE6]" />

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h4 className="font-display font-bold text-base text-neutral-900">{exp.role}</h4>
                <span className="font-typewriter text-xs font-semibold text-neutral-600">
                  {exp.period}
                </span>
              </div>

              <div className="font-sans-clean text-xs font-semibold text-neutral-600 mb-3">
                <span>{exp.company}</span>
                <span className="mx-2">·</span>
                <span>{exp.location}</span>
              </div>

              <p className="font-sans-clean text-sm text-neutral-700 leading-relaxed mb-3">
                {exp.description}
              </p>

              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="space-y-1.5 mt-2">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-600 mt-0.5 shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Skills & Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-neutral-300">
        {/* Core Skills */}
        <div className="bg-[#FAF8F3] p-5 rounded-xl border border-neutral-300">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-4 h-4 text-neutral-700" />
            <h4 className="font-display font-bold text-base text-neutral-900">
              Skills & Methodology
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, i) => (
              <span
                key={i}
                className="font-typewriter text-xs bg-neutral-200/90 text-neutral-800 px-3 py-1 rounded"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Software & Tech */}
        <div className="bg-[#FAF8F3] p-5 rounded-xl border border-neutral-300">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-neutral-700" />
            <h4 className="font-display font-bold text-base text-neutral-900">
              Tools & Stack
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume.tools.map((tool, i) => (
              <span
                key={i}
                className="font-typewriter text-xs bg-neutral-200/90 text-neutral-800 px-3 py-1 rounded"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Education & Languages */}
      <div className="pt-4 border-t border-neutral-300 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-neutral-700" />
            <h4 className="font-display font-bold text-base text-neutral-900">Education</h4>
          </div>
          <div className="space-y-4">
            {resume.education.map((edu) => (
              <div key={edu.id} className="text-sm">
                <span className="font-typewriter text-xs text-neutral-500 font-semibold block">
                  {edu.period}
                </span>
                <span className="font-semibold text-neutral-900 block">{edu.degree}</span>
                <span className="text-neutral-600 text-xs">
                  {edu.institution}, {edu.location}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-base text-neutral-900 mb-4">Languages</h4>
          <div className="space-y-2">
            {resume.languages.map((lang, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-xs font-typewriter py-1 border-b border-neutral-200"
              >
                <span className="font-medium text-neutral-800">{lang}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
