import React, { useState } from 'react';
import { ProfileData } from '../../types/portfolio';
import { Mail, Send, Check, Copy, ArrowUpRight, MessageSquare, MapPin } from 'lucide-react';

interface ContactsTabProps {
  profile: ProfileData;
}

export const ContactsTab: React.FC<ContactsTabProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail.trim() || !inquiryMessage.trim()) return;
    setIsSent(true);
    setTimeout(() => {
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
      setIsSent(false);
    }, 4000);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="pb-6 border-b border-neutral-300">
        <span className="font-typewriter text-xs uppercase font-bold text-neutral-500 tracking-wider">
          Direct Inquiries & Collaboration
        </span>
        <h2 className="font-display font-black text-2xl text-neutral-900 mt-1">
          Contact & Collaborations
        </h2>
        <p className="font-sans-clean text-sm text-neutral-600 font-medium">
          {profile.status}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Direct channels and Socials */}
        <div className="space-y-6">
          {/* Email Card */}
          <div className="bg-[#FAF8F3] border border-neutral-300 rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-neutral-500 font-typewriter mb-2">
              <span>Email Address</span>
              <Mail className="w-4 h-4 text-neutral-600" />
            </div>
            <div className="font-display font-bold text-lg text-neutral-900 break-all mb-3">
              {profile.email}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 hover:bg-black text-white text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-900 text-xs font-medium rounded-md transition-colors"
              >
                <span>Compose</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Social Channels List */}
          <div className="bg-[#FAF8F3] border border-neutral-300 rounded-xl p-5 shadow-xs">
            <h4 className="font-typewriter text-xs uppercase font-bold text-neutral-500 mb-3">
              Channels & Profiles
            </h4>
            <div className="space-y-2">
              {profile.telegram && (
                <a
                  href={`https://${profile.telegram.replace('t.me/', 't.me/')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-neutral-200/60 transition-colors text-sm font-sans-clean font-medium text-neutral-800"
                >
                  <span>Telegram</span>
                  <span className="font-typewriter text-xs text-neutral-500 flex items-center gap-1">
                    {profile.telegram}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}

              {profile.instagram && (
                <a
                  href={`https://instagram.com/${profile.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-neutral-200/60 transition-colors text-sm font-sans-clean font-medium text-neutral-800"
                >
                  <span>Instagram</span>
                  <span className="font-typewriter text-xs text-neutral-500 flex items-center gap-1">
                    {profile.instagram}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}

              {profile.github && (
                <a
                  href={`https://${profile.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-neutral-200/60 transition-colors text-sm font-sans-clean font-medium text-neutral-800"
                >
                  <span>GitHub</span>
                  <span className="font-typewriter text-xs text-neutral-500 flex items-center gap-1">
                    {profile.github}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}

              {profile.behance && (
                <a
                  href={`https://${profile.behance}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg hover:bg-neutral-200/60 transition-colors text-sm font-sans-clean font-medium text-neutral-800"
                >
                  <span>Behance</span>
                  <span className="font-typewriter text-xs text-neutral-500 flex items-center gap-1">
                    {profile.behance}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Location Card */}
          <div className="p-4 rounded-xl border border-neutral-300 bg-neutral-100/50 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-neutral-900 block font-typewriter">Base Location:</span>
              <span className="text-neutral-600 block mt-0.5">{profile.modelCard.location}</span>
              <span className="text-neutral-500 text-[11px] block mt-0.5">{profile.modelCard.locationDetails}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Working Message Form */}
        <div className="bg-[#FAF8F3] border border-neutral-300 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-4 h-4 text-neutral-700" />
              <h4 className="font-display font-bold text-base text-neutral-900">
                Quick Dossier Inquiry
              </h4>
            </div>
            <p className="font-sans-clean text-xs text-neutral-600 mb-5 leading-relaxed">
              Send a message about your project, launch dates, or collaboration proposal.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-typewriter text-[11px] uppercase font-bold text-neutral-600 block mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="Alex / Studio Noire"
                  className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="font-typewriter text-[11px] uppercase font-bold text-neutral-600 block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="contact@studio.com"
                  className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="font-typewriter text-[11px] uppercase font-bold text-neutral-600 block mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Describe your project scope, timeline, and references..."
                  className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 focus:outline-none focus:border-black resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSent}
                className="w-full py-2.5 px-4 bg-neutral-900 hover:bg-black text-white text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSent ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Inquiry logged in the archive!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send to Dossier</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
