import React, { useState, useEffect } from 'react';
import { PortfolioData, ProjectItem } from '../types/portfolio';
import { X, Save, RotateCcw, Plus, Trash2, Upload, Sparkles } from 'lucide-react';

interface EditProfileModalProps {
  data: PortfolioData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  data,
  isOpen,
  onClose,
  onSave,
  onReset
}) => {
  const [formData, setFormData] = useState<PortfolioData>(JSON.parse(JSON.stringify(data)));
  const [activeSection, setActiveSection] = useState<'profile' | 'lookbook' | 'projects' | 'resume'>('profile');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(JSON.parse(JSON.stringify(data)));
      setConfirmReset(false);
    }
  }, [isOpen, data]);

  if (!isOpen) return null;

  const handleProfileChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value
      }
    }));
  };

  const handleModelCardChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        modelCard: {
          ...prev.profile.modelCard,
          [field]: value
        }
      }
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          handleProfileChange('avatarUrl', event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'New Dossier Project',
      category: 'Art Direction',
      year: new Date().getFullYear().toString(),
      client: 'Studio Client',
      role: 'Lead Designer',
      description: 'Brief summary of the objective and visual direction.',
      details: 'Detailed notes on the process, materials, and project outcomes.',
      tags: ['Design', 'Creative'],
      imageUrl: formData.profile.avatarUrl || '/assets/aistudio/1022669027898120937_62b13a81.jfif'
    };
    setFormData((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects]
    }));
  };

  const handleDeleteProject = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id)
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#FAF8F3] border-2 border-neutral-400 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-300 bg-neutral-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-neutral-800" />
            <h3 className="font-display font-bold text-lg text-neutral-900">
              Universal Dossier Editor
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (confirmReset) {
                  onReset();
                  onClose();
                } else {
                  setConfirmReset(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-700 hover:bg-rose-50 rounded-md border border-rose-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{confirmReset ? 'Click again to reset' : 'Reset all'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-neutral-300 bg-neutral-50 px-6 gap-2 pt-2">
          {[
            { id: 'profile', label: '1. Badge & Personal Info' },
            { id: 'lookbook', label: '2. Lookbook & Model Card' },
            { id: 'projects', label: '3. Projects List' }
          ].map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeSection === sec.id
                  ? 'border-black text-black bg-white rounded-t-md shadow-xs'
                  : 'border-transparent text-neutral-500 hover:text-black'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeSection === 'profile' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Name on Badge & Portfolio
                  </label>
                  <input
                    type="text"
                    value={formData.profile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Specialization / Role
                  </label>
                  <input
                    type="text"
                    value={formData.profile.role}
                    onChange={(e) => handleProfileChange('role', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Photo & Agency Header */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Badge Header
                  </label>
                  <input
                    type="text"
                    value={formData.profile.badgeAgency}
                    onChange={(e) => handleProfileChange('badgeAgency', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Badge Code (ID)
                  </label>
                  <input
                    type="text"
                    value={formData.profile.badgeId}
                    onChange={(e) => handleProfileChange('badgeId', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Sector / SEC
                  </label>
                  <input
                    type="text"
                    value={formData.profile.badgeSec}
                    onChange={(e) => handleProfileChange('badgeSec', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Photo URL / Upload */}
              <div className="border border-neutral-300 bg-white p-4 rounded-lg flex flex-col sm:flex-row items-center gap-4">
                <div className="w-16 h-20 bg-neutral-200 border border-black overflow-hidden shrink-0">
                  <img
                    src={formData.profile.avatarUrl}
                    alt="Avatar preview"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="flex-1 w-full space-y-2">
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block">
                    Badge Photo (URL or upload from device)
                  </label>
                  <input
                    type="text"
                    value={formData.profile.avatarUrl}
                    onChange={(e) => handleProfileChange('avatarUrl', e.target.value)}
                    className="w-full px-3 py-1.5 bg-neutral-50 border border-neutral-300 rounded text-xs text-neutral-900 focus:outline-none focus:border-black"
                    placeholder="https://... or path"
                  />
                  <div>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-medium rounded cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose file from device</span>
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>

              {/* Bio & Status */}
              <div>
                <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                  Bio / Dossier Description
                </label>
                <textarea
                  rows={3}
                  value={formData.profile.bio}
                  onChange={(e) => handleProfileChange('bio', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black resize-none"
                />
              </div>

              {/* Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Email
                  </label>
                  <input
                    type="text"
                    value={formData.profile.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Telegram
                  </label>
                  <input
                    type="text"
                    value={formData.profile.telegram}
                    onChange={(e) => handleProfileChange('telegram', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'lookbook' && (
            <div className="space-y-4">
              <p className="text-neutral-600 font-sans-clean">
                Customize the Lookbook sheet and Model Card fields:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Look Number (Look #)
                  </label>
                  <input
                    type="text"
                    value={formData.profile.modelCard.lookNumber}
                    onChange={(e) => handleModelCardChange('lookNumber', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Keywords
                  </label>
                  <input
                    type="text"
                    value={formData.profile.modelCard.keywords}
                    onChange={(e) => handleModelCardChange('keywords', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Moods
                  </label>
                  <input
                    type="text"
                    value={formData.profile.modelCard.moods}
                    onChange={(e) => handleModelCardChange('moods', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Studio Location
                  </label>
                  <input
                    type="text"
                    value={formData.profile.modelCard.location}
                    onChange={(e) => handleModelCardChange('location', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900"
                  />
                </div>

                <div>
                  <label className="font-typewriter font-bold uppercase text-neutral-600 block mb-1">
                    Tips
                  </label>
                  <input
                    type="text"
                    value={formData.profile.modelCard.tips}
                    onChange={(e) => handleModelCardChange('tips', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-neutral-300 rounded text-sm text-neutral-900"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                <span className="font-semibold text-neutral-800">
                  Total projects in folder: {formData.projects.length}
                </span>
                <button
                  onClick={handleAddProject}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black text-white rounded text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="space-y-4">
                {formData.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-white border border-neutral-300 rounded-lg space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-typewriter font-bold text-neutral-500">
                        #{idx + 1} {proj.title}
                      </span>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="text-rose-600 hover:text-rose-800 p-1 transition-colors"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const updated = [...formData.projects];
                          updated[idx].title = e.target.value;
                          setFormData((p) => ({ ...p, projects: updated }));
                        }}
                        placeholder="Project title"
                        className="px-2.5 py-1.5 border border-neutral-300 rounded text-xs"
                      />

                      <input
                        type="text"
                        value={proj.category}
                        onChange={(e) => {
                          const updated = [...formData.projects];
                          updated[idx].category = e.target.value;
                          setFormData((p) => ({ ...p, projects: updated }));
                        }}
                        placeholder="Category"
                        className="px-2.5 py-1.5 border border-neutral-300 rounded text-xs"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => {
                        const updated = [...formData.projects];
                        updated[idx].description = e.target.value;
                        setFormData((p) => ({ ...p, projects: updated }));
                      }}
                      placeholder="Project description..."
                      className="w-full px-2.5 py-1.5 border border-neutral-300 rounded text-xs resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-300 bg-neutral-100">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-neutral-300 bg-white hover:bg-neutral-50 rounded-lg text-xs font-semibold text-neutral-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2 bg-black hover:bg-neutral-800 text-white rounded-lg text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save to Dossier</span>
          </button>
        </div>
      </div>
    </div>
  );
};
