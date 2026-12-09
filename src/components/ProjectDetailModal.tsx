import React from 'react';
import { ProjectItem } from '../types/portfolio';
import { X, ExternalLink, Calendar, User, Tag, CheckCircle } from 'lucide-react';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-[#FAF8F3] border-2 border-neutral-300 rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar with close button */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-300 bg-neutral-100/70">
          <div className="flex items-center gap-2">
            <span className="font-typewriter text-xs uppercase font-bold text-neutral-500">
              Archive File:
            </span>
            <span className="font-typewriter text-xs font-semibold text-black">
              {project.id} // {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full bg-neutral-900 border-b border-neutral-300 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 border-b border-neutral-200">
            <div>
              <h2 className="font-display font-black text-2xl md:text-3xl text-neutral-950">
                {project.title}
              </h2>
              <p className="font-sans-clean text-sm text-neutral-600 mt-1">
                Client: <strong className="text-neutral-900">{project.client}</strong>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-typewriter text-xs bg-neutral-200 text-neutral-800 px-3 py-1 rounded">
                Year: {project.year}
              </span>
              {project.externalLink && (
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-medium rounded hover:bg-neutral-800 transition-colors"
                >
                  <span>Visit</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Description & Detailed Case Notes */}
          <div className="space-y-4">
            <div>
              <h4 className="font-typewriter text-xs font-bold uppercase text-neutral-500 mb-1">
                Executive Summary
              </h4>
              <p className="font-sans-clean text-neutral-800 leading-relaxed text-sm md:text-base">
                {project.description}
              </p>
            </div>

            <div>
              <h4 className="font-typewriter text-xs font-bold uppercase text-neutral-500 mb-1">
                Archival Implementation Notes
              </h4>
              <p className="font-sans-clean text-neutral-700 leading-relaxed text-sm">
                {project.details}
              </p>
            </div>
          </div>

          {/* Role & Tags */}
          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
              <User className="w-4 h-4 text-neutral-500" />
              <span>Project Role: {project.role}</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="font-typewriter text-[11px] bg-neutral-200 text-neutral-800 px-2.5 py-0.5 rounded"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
