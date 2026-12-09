import React, { useState } from 'react';
import { ArchivePhoto, ModelCardSpecs } from '../../types/portfolio';
import { Camera, MapPin, Calendar, Maximize2, X } from 'lucide-react';

interface ArchiveTabProps {
  archive: ArchivePhoto[];
  modelCard: ModelCardSpecs;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({ archive, modelCard }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<ArchivePhoto | null>(null);

  return (
    <div className="space-y-10">
      {/* Editorial Lookbook Dossier Sheet (Faithful homage to the user's reference image) */}
      <div className="relative bg-[#FAF7F0] border-2 border-neutral-300 rounded-xl p-6 md:p-8 shadow-sm">
        {/* Paper clip graphic at top left */}
        <div className="absolute -top-3 left-8 w-6 h-10 border-2 border-neutral-400 rounded-full pointer-events-none bg-neutral-200/50 shadow-xs" />

        {/* Top Look Index Stamp */}
        <div className="flex justify-between items-start pb-6 border-b border-neutral-300">
          <div className="flex flex-col">
            <span className="font-typewriter text-xs uppercase tracking-wider text-neutral-500">
              OK _ /
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-typewriter font-bold text-xs uppercase text-black">PROJECT:</span>
              <span className="font-handwriting text-2xl text-neutral-900 font-bold">
                Origine fashion exhibit
              </span>
            </div>
          </div>

          <div className="font-typewriter text-sm font-bold border-b border-neutral-900 pb-0.5">
            Look # <span className="font-handwriting text-2xl text-neutral-900 px-1">{modelCard.lookNumber || '24'}</span>
          </div>
        </div>

        {/* Lookbook Sheet Body: Two columns like the reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          {/* Left Column: Handwritten notes and Model Card */}
          <div className="space-y-6">
            <div>
              <span className="font-typewriter text-xs text-neutral-500 uppercase block mb-1">Key Words:</span>
              <p className="font-handwriting text-2xl text-neutral-800 leading-tight">
                {modelCard.keywords}
              </p>
            </div>

            <div>
              <span className="font-typewriter text-xs text-neutral-500 uppercase block mb-1">Moods:</span>
              <p className="font-handwriting text-2xl text-neutral-800 leading-tight">
                {modelCard.moods}
              </p>
            </div>

            <div>
              <span className="font-typewriter text-xs text-neutral-500 uppercase block mb-1">I'm wearing this to:</span>
              <p className="font-handwriting text-2xl text-neutral-800 leading-tight">
                {modelCard.wearing}
              </p>
            </div>

            <div>
              <span className="font-typewriter text-xs text-neutral-500 uppercase block mb-1">Tips:</span>
              <p className="font-handwriting text-2xl text-neutral-800 leading-tight">
                {modelCard.tips}
              </p>
            </div>

            {/* Model Card Box */}
            <div className="border border-black bg-white/60 p-4 max-w-sm mt-6">
              <div className="text-center font-typewriter text-xs font-bold border-b border-black pb-1 mb-2">
                Model Card
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-typewriter">
                <div className="border-b border-neutral-300 pb-1">
                  <span className="text-neutral-500">NAME: </span>
                  <span className="font-handwriting text-lg text-black">{modelCard.name}</span>
                </div>
                <div className="border-b border-neutral-300 pb-1">
                  <span className="text-neutral-500">HEIGHT: </span>
                  <span className="font-handwriting text-lg text-black">{modelCard.height}</span>
                </div>
                <div className="border-b border-neutral-300 pb-1">
                  <span className="text-neutral-500">EYES: </span>
                  <span className="font-handwriting text-lg text-black">{modelCard.eyes}</span>
                </div>
                <div className="border-b border-neutral-300 pb-1">
                  <span className="text-neutral-500">HAIR: </span>
                  <span className="font-handwriting text-lg text-black">{modelCard.hair}</span>
                </div>
              </div>
              <div className="pt-2 text-[11px] font-typewriter text-neutral-600">
                <p className="font-bold text-neutral-800">Location: {modelCard.location}</p>
                <p className="text-[10px] text-neutral-500">{modelCard.locationDetails}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Polaroid from Reference */}
          <div className="flex flex-col items-center justify-center">
            <div
              onClick={() =>
                setSelectedPhoto({
                  id: 'ref-hero',
                  title: 'Origine Look #24 Main Specimen',
                  imageUrl: '/assets/aistudio/1022669027898120937_62b13a81.jfif',
                  date: 'October 2025',
                  location: modelCard.location,
                  notes: modelCard.tips,
                  rotation: 0
                })
              }
              className="group relative bg-white p-3 pb-8 rounded-sm shadow-xl border border-neutral-300/80 cursor-pointer transform hover:scale-[1.02] transition-transform max-w-xs"
            >
              {/* Tape on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-100/60 backdrop-blur-xs border border-amber-200/50 rotate-1 shadow-xs" />

              <div className="aspect-[3/4] overflow-hidden bg-neutral-200 mb-3">
                <img
                  src="/assets/aistudio/1022669027898120937_62b13a81.jfif"
                  alt="Origine Fashion Exhibit"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-handwriting text-center text-xl text-neutral-800">
                Origine Studio Mike
              </p>
              <div className="absolute bottom-2 right-3 text-neutral-400 group-hover:text-black transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Polaroid Gallery Grid */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Camera className="w-4 h-4 text-neutral-700" />
          <h3 className="font-display font-bold text-lg text-neutral-900">
            Polaroid Photo Archive & Studio Studies
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {archive.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              style={{ transform: `rotate(${photo.rotation || 0}deg)` }}
              className="group bg-white p-3 pb-6 rounded-sm shadow-md hover:shadow-2xl border border-neutral-200 transition-all duration-300 hover:scale-105 hover:rotate-0 cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-square w-full bg-neutral-100 overflow-hidden mb-3 border border-neutral-100">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-300"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>

              <div>
                <p className="font-handwriting text-lg text-neutral-900 leading-snug line-clamp-1">
                  {photo.title}
                </p>
                <div className="flex items-center justify-between text-[11px] font-typewriter text-neutral-500 mt-2 pt-2 border-t border-neutral-100">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {photo.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" />
                    {photo.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white p-4 pb-8 rounded-sm shadow-2xl border border-neutral-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full bg-neutral-900 overflow-hidden rounded-xs mb-4">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="px-2">
              <h4 className="font-handwriting text-3xl text-neutral-900">{selectedPhoto.title}</h4>
              <p className="font-sans-clean text-sm text-neutral-600 mt-1">{selectedPhoto.notes}</p>
              <div className="flex items-center gap-4 text-xs font-typewriter text-neutral-500 mt-3 pt-3 border-t border-neutral-200">
                <span>{selectedPhoto.date}</span>
                <span>·</span>
                <span>{selectedPhoto.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
