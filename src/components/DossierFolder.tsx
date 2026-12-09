import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioData, ProjectItem } from '../types/portfolio';
import { ProjectsTab } from './tabs/ProjectsTab';
import { ResumeTab } from './tabs/ResumeTab';
import { ArchiveTab } from './tabs/ArchiveTab';
import { ContactsTab } from './tabs/ContactsTab';
import { ProjectDetailModal } from './ProjectDetailModal';
import { EditProfileModal } from './EditProfileModal';
import { sound } from '../utils/soundEffects';
import {
  Folder,
  FileText,
  Camera,
  Mail,
  ArrowLeft,
  Edit3,
  Printer,
  Volume2,
  VolumeX,
  Sparkles
} from 'lucide-react';

interface DossierFolderProps {
  data: PortfolioData;
  onUpdateData: (newData: PortfolioData) => void;
  onResetData: () => void;
  onBackToBadge: () => void;
}

type TabKey = 'projects' | 'resume' | 'archive' | 'contacts';

export const DossierFolder: React.FC<DossierFolderProps> = ({
  data,
  onUpdateData,
  onResetData,
  onBackToBadge
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(sound.isEnabled());

  const handleTabChange = (tab: TabKey) => {
    sound.playTabClick();
    setActiveTab(tab);
  };

  const handleToggleSound = () => {
    const newState = sound.toggleSound();
    setSoundEnabled(newState);
  };

  const tabs: { key: TabKey; label: string; icon: React.ReactNode; index: string }[] = [
    { key: 'projects', label: 'Case Studies & Projects', icon: <Folder className="w-4 h-4" />, index: '01' },
    { key: 'resume', label: 'Resume / CV', icon: <FileText className="w-4 h-4" />, index: '02' },
    { key: 'archive', label: 'Photo Archive & Lookbook', icon: <Camera className="w-4 h-4" />, index: '03' },
    { key: 'contacts', label: 'Contacts', icon: <Mail className="w-4 h-4" />, index: '04' }
  ];

  return (
    <div
      className="min-h-screen w-full bg-[#16171B] text-neutral-900 py-6 px-3 sm:px-6 lg:px-12 flex flex-col items-center justify-start select-text"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 10%, rgba(38, 41, 50, 0.6) 0%, rgba(16, 17, 22, 0.98) 85%),
          linear-gradient(to right, rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 36px 36px, 36px 36px'
      }}
    >
      {/* Top Desk Utility Bar */}
      <header className="w-full max-w-5xl flex items-center justify-between py-3 mb-2 no-print border-b border-white/[0.06]">
        {/* Left: Back to Badge button */}
        <button
          onClick={onBackToBadge}
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700/70 transition-all duration-150 text-xs font-display font-medium shadow-xs hover:border-neutral-500 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
          <span>Back to Badge</span>
        </button>

        {/* Center: Clean Minimalist Archive Code */}
        <div className="hidden sm:flex items-center gap-3 text-neutral-400 font-typewriter text-[11px] tracking-wider select-none">
          <span>PORTFOLIO DOSSIER</span>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300 font-bold">{data.profile.badgeId}</span>
        </div>

        {/* Right: Actions with consistent visual language */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={handleToggleSound}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="p-1.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-700/70 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-neutral-300" /> : <VolumeX className="w-4 h-4 text-neutral-500" />}
          </button>

          {/* Quick Print */}
          <button
            onClick={() => window.print()}
            title="Print dossier"
            className="p-1.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-700/70 transition-colors cursor-pointer hidden md:flex"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Edit Profile */}
          <button
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-white text-black font-semibold text-xs transition-all shadow-sm cursor-pointer hover:shadow"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        </div>
      </header>

      {/* Manila Dossier Folder Container */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 24, stiffness: 140 }}
        className="w-full max-w-5xl relative flex flex-col"
      >
        {/* Manila Folder Tabs row along the top */}
        <div className="flex items-end gap-1 px-4 overflow-x-auto no-scrollbar no-print">
          {tabs.map((t) => {
            const isActive = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => handleTabChange(t.key)}
                className={`relative px-5 sm:px-7 py-2.5 rounded-t-xl font-typewriter text-xs transition-all duration-200 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#F8F5EE] text-black font-bold z-10 shadow-[0_-2px_8px_rgba(0,0,0,0.12)] border-t border-l border-r border-[#ded8cc]'
                    : 'bg-[#d2c9b8] hover:bg-[#ded6c7] text-neutral-700 z-0 border-t border-l border-r border-[#bbb19f]'
                }`}
                style={{
                  transform: isActive ? 'translateY(1px)' : 'translateY(3px)'
                }}
              >
                <span className="opacity-50 text-[10px] font-sans-clean font-bold">{t.index}</span>
                <span className="font-sans-clean font-semibold text-xs tracking-tight">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Physical Manila Folder Body */}
        <div
          className="relative w-full rounded-2xl rounded-tl-xs paper-surface p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.5),0_8px_24px_rgba(0,0,0,0.35)] border border-[#ded8cc] min-h-[650px] overflow-hidden"
        >
          {/* Folder Spine Header Stamp & Owner Banner */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-8 border-b border-neutral-300/80">
            {/* Identity & Stamped ID */}
            <div className="flex items-center gap-5">
              {/* Avatar polaroid thumbnail */}
              <div
                onClick={() => setIsEditOpen(true)}
                title="Click to edit photo"
                className="group relative w-16 h-20 bg-neutral-100 border-2 border-black overflow-hidden shrink-0 shadow-md rotate-[-2deg] cursor-pointer hover:rotate-0 transition-transform"
              >
                <img
                  src={data.profile.avatarUrl}
                  alt={data.profile.name}
                  className="w-full h-full object-cover grayscale contrast-125"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Edit3 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-typewriter text-neutral-600">
                  <span className="font-bold text-neutral-900 uppercase tracking-wider">
                    {data.profile.badgeAgency}
                  </span>
                  <span>/</span>
                  <span>LOOK #{data.profile.modelCard.lookNumber || '24'}</span>
                </div>
                <h1 className="font-display font-black text-2xl sm:text-3xl text-neutral-950 tracking-tight leading-tight mt-0.5">
                  {data.profile.name}
                </h1>
                <p className="font-sans-clean text-xs sm:text-sm text-neutral-600 font-medium">
                  {data.profile.role}
                </p>
              </div>
            </div>

            {/* Folder Archival Stamp */}
            <div className="flex items-center gap-3">
              <div className="border border-neutral-700/80 rounded px-3 py-1.5 text-center font-typewriter text-[11px] text-neutral-800 bg-[#f3ede0]/60">
                <span className="block text-[9px] text-neutral-500 uppercase tracking-widest font-semibold">
                  PORTFOLIO DOSSIER
                </span>
                <span className="font-bold">SEC: {data.profile.badgeSec} · VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Active Tab Content with Framer Motion Transition */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {activeTab === 'projects' && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProjectsTab
                    projects={data.projects}
                    onSelectProject={(proj) => setSelectedProject(proj)}
                  />
                </motion.div>
              )}

              {activeTab === 'resume' && (
                <motion.div
                  key="resume"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ResumeTab
                    resume={data.resume}
                    name={data.profile.name}
                    role={data.profile.role}
                    status={data.profile.status}
                  />
                </motion.div>
              )}

              {activeTab === 'archive' && (
                <motion.div
                  key="archive"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArchiveTab
                    archive={data.archive}
                    modelCard={data.profile.modelCard}
                  />
                </motion.div>
              )}

              {activeTab === 'contacts' && (
                <motion.div
                  key="contacts"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ContactsTab profile={data.profile} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Dossier Footer */}
          <div className="relative z-10 mt-12 pt-6 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between text-xs font-typewriter text-neutral-500 gap-3">
            <span>
              {data.profile.badgeSub} — {data.profile.badgeYear}
            </span>
            <div className="flex items-center gap-4">
              <span>{data.profile.modelCard.location}</span>
              <span>·</span>
              <button
                onClick={() => setIsEditOpen(true)}
                className="hover:text-black underline underline-offset-2 cursor-pointer"
              >
                Edit profile card
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Project Lightbox Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Edit Profile & Portfolio Modal */}
      <EditProfileModal
        data={data}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={(updated) => onUpdateData(updated)}
        onReset={() => onResetData()}
      />
    </div>
  );
};
