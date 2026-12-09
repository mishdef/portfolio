import React, { useState } from 'react';
import { ProjectItem } from '../../types/portfolio';
import { ArrowUpRight, FolderGit2, Layers, Tag } from 'lucide-react';

interface ProjectsTabProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({ projects, onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-300">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-neutral-600" />
          <span className="font-typewriter text-xs font-bold uppercase tracking-wider text-neutral-700">
            Project Catalog ({filteredProjects.length})
          </span>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-200/70 rounded-lg">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white shadow-sm font-semibold'
                  : 'text-neutral-700 hover:text-black hover:bg-neutral-300/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group relative bg-[#FCFBF8] border border-neutral-300/80 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5"
          >
            {/* Top Index & Tag */}
            <div>
              <div className="flex items-center justify-between font-typewriter text-xs text-neutral-500 mb-3">
                <span className="font-bold text-neutral-800">
                  REF #0{idx + 1} · {project.year}
                </span>
                <span className="text-neutral-600">{project.category}</span>
              </div>

              {/* Image Preview Container */}
              <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200 mb-4 group-hover:border-neutral-800 transition-colors">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-400"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-black/75 backdrop-blur-xs rounded-full text-white text-[11px] font-sans-clean font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-bold text-xl text-neutral-900 group-hover:text-black mb-2 leading-snug">
                {project.title}
              </h3>
              <p className="font-sans-clean text-sm text-neutral-600 line-clamp-2 mb-4 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Bottom metadata */}
            <div className="pt-3 border-t border-neutral-200/80 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-neutral-600">
                <span className="font-medium truncate max-w-[200px]">
                  Client: <strong className="text-neutral-800">{project.client}</strong>
                </span>
                <span className="font-typewriter text-[11px] text-neutral-500 shrink-0">
                  {project.role.split(',')[0]}
                </span>
              </div>

              {/* Clean Unboxed Tags with subtle typographic bullets */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-typewriter text-neutral-500 pt-1">
                {project.tags.map((tag, i) => (
                  <React.Fragment key={tag}>
                    <span>#{tag}</span>
                    {i < project.tags.length - 1 && <span className="opacity-40">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
