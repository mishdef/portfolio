import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ProfileData } from '../types/portfolio';
import { sound } from '../utils/soundEffects';
import { Sparkles, Move, ArrowDown } from 'lucide-react';

interface LanyardBadgeProps {
  profile: ProfileData;
  onOpenFolder: () => void;
}

export const LanyardBadge: React.FC<LanyardBadgeProps> = ({ profile, onOpenFolder }) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  // Motion values for tracking badge position & drag
  const badgeX = useMotionValue(0);
  const badgeY = useMotionValue(0);

  // Smooth springs for lanyard connection coordinates
  const springX = useSpring(badgeX, { stiffness: 350, damping: 25 });
  const springY = useSpring(badgeY, { stiffness: 350, damping: 25 });

  // Dynamic rotation based on horizontal drag offset
  const dragRotate = useTransform(springX, [-200, 200], [-18, 18]);

  const containerRef = useRef<HTMLDivElement>(null);
  const hookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Play initial drop sound shortly after mount
    const timer = setTimeout(() => {
      sound.playDropThud();
      setHasEntered(true);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  const handleClickBadge = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    sound.playWhoosh();
    // Allow animation to complete before transitioning screen
    setTimeout(() => {
      onOpenFolder();
    }, 600);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlarePosition({ x, y });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center select-none bg-[#101114]"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 25%, rgba(45, 48, 58, 0.45) 0%, rgba(13, 14, 18, 0.95) 75%),
          linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px'
      }}
    >
      {/* Ambient lighting & studio vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />

      {/* Top anchor bar where the lanyard cord is hung */}
      <div className="absolute top-0 left-0 right-0 h-10 flex justify-center items-center z-10 pointer-events-none">
        <div className="w-56 h-3 bg-gradient-to-r from-transparent via-neutral-800 to-transparent rounded-full opacity-70" />
      </div>

      {/* SVG Canvas for dynamic elastic Lanyard strap connected precisely to the badge hook */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Lanyard fabric ribbon pattern */}
          <pattern id="lanyard-ribbon-pattern" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 4 L4 0 L8 4 L4 8 Z" fill="#15161a" />
            <path d="M0 8 L8 0" stroke="#25272e" strokeWidth="1" />
          </pattern>
          {/* Realistic depth drop shadow for the cord */}
          <filter id="cord-shadow" x="-30%" y="-20%" width="160%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Dynamic Catena Curves */}
        <DynamicLanyardCord
          hookRef={hookRef}
          containerRef={containerRef}
          isLeaving={isLeaving}
        />
      </svg>

      {/* The Falling & Draggable Physical Badge */}
      <motion.div
        initial={{ y: -900, rotate: -22, opacity: 0 }}
        animate={
          isLeaving
            ? {
                y: -1100,
                rotate: 25,
                scale: 0.85,
                opacity: 0,
                transition: { duration: 0.55, ease: [0.32, 0, 0.67, 0] }
              }
            : {
                y: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
                transition: {
                  y: { type: 'spring', damping: 14, stiffness: 95, mass: 1.15 },
                  rotate: {
                    type: 'spring',
                    damping: 11,
                    stiffness: 80,
                    restSpeed: 0.001
                  },
                  opacity: { duration: 0.2 }
                }
              }
        }
        style={{
          x: springX,
          y: springY,
          rotate: dragRotate
        }}
        drag={!isLeaving}
        dragElastic={0.25}
        dragConstraints={{ left: -260, right: 260, top: -160, bottom: 220 }}
        onDragStart={() => {
          sound.playDropThud();
        }}
        onDrag={(_, info) => {
          badgeX.set(info.offset.x);
          badgeY.set(info.offset.y);
        }}
        onDragEnd={() => {
          badgeX.set(0);
          badgeY.set(0);
          sound.playDropThud();
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onClick={handleClickBadge}
        className="relative z-20 cursor-grab active:cursor-grabbing group focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        role="button"
        tabIndex={0}
        aria-label="Portfolio badge. Click to open dossier."
      >
        {/* Metal Carabiner Clasp & Split Ring Assembly (Top hardware) */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-30">
          {/* Lanyard fabric clamp / crimp with anchor hook reference point */}
          <div
            ref={hookRef}
            className="w-7 h-6 rounded-sm bg-gradient-to-b from-neutral-800 to-neutral-900 border border-neutral-700 shadow-md flex items-center justify-center relative"
          >
            <div className="w-4 h-1.5 bg-neutral-950 rounded-xs" />
            <div className="absolute -top-1 w-6 h-1 bg-neutral-700 rounded-full" />
          </div>

          {/* Metal split ring */}
          <div className="w-7 h-7 -mt-1.5 rounded-full border-[3px] border-neutral-400 bg-transparent shadow-[0_2px_5px_rgba(0,0,0,0.6)] relative flex items-center justify-center">
            {/* Metallic glint */}
            <div className="absolute top-0.5 left-1 w-2 h-1 bg-white/80 rounded-full blur-[0.5px]" />
          </div>

          {/* Metallic hook clip entering precisely through the middle oval eyelet */}
          <div className="w-3.5 h-6 -mt-1.5 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-400 rounded-b-md shadow-sm border border-neutral-500 z-40 relative">
            {/* Carabiner tongue latch */}
            <div className="w-1.5 h-3 bg-neutral-600 mx-auto mt-1 rounded-xs" />
          </div>
        </div>

        {/* PVC Plastic Badge Holder Envelope */}
        <div
          className="relative w-[320px] sm:w-[350px] p-3 rounded-2xl bg-white/[0.04] backdrop-blur-[2px] shadow-[0_30px_70px_rgba(0,0,0,0.8),0_10px_20px_rgba(0,0,0,0.6)] border border-white/20 transition-shadow duration-300 group-hover:shadow-[0_35px_85px_rgba(0,0,0,0.9),0_0_35px_rgba(255,255,255,0.1)] overflow-hidden"
          style={{
            boxShadow: `
              0 25px 60px -15px rgba(0, 0, 0, 0.8),
              inset 0 0 0 1px rgba(255, 255, 255, 0.18),
              inset 0 2px 4px rgba(255, 255, 255, 0.25)
            `
          }}
        >
          {/* Dynamic PVC reflection / glare sheen */}
          <div
            className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle 320px at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)`
            }}
          />

          {/* Top PVC Header Area with 3 Eyelet Holes */}
          <div className="relative w-full h-10 border-b border-white/15 mb-3 flex items-center justify-between px-6">
            {/* Left circular eyelet */}
            <div className="w-5 h-5 rounded-full border-2 border-white/40 bg-neutral-900/40 shadow-inner flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-neutral-950/80" />
            </div>

            {/* Center oblong eyelet for carabiner clip */}
            <div className="w-12 h-4 rounded-full border-2 border-white/50 bg-neutral-900/50 shadow-inner flex items-center justify-center">
              <div className="w-8 h-2 rounded-full bg-neutral-950/90" />
            </div>

            {/* Right circular eyelet */}
            <div className="w-5 h-5 rounded-full border-2 border-white/40 bg-neutral-900/40 shadow-inner flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-neutral-950/80" />
            </div>

            {/* Plastic horizontal ziploc seam weld */}
            <div className="absolute bottom-1 left-2 right-2 h-[2px] bg-white/20 rounded-full" />
          </div>

          {/* Paper Pass Card Insert Inside the Sleeve (Replicating user's reference) */}
          <div className="relative bg-[#F9F7F1] text-neutral-900 rounded-lg p-5 pt-6 shadow-sm border border-neutral-300/80">
            {/* Agency Header */}
            <div className="text-center pb-3">
              <h1 className="font-display font-black text-2xl tracking-tighter uppercase text-black leading-none">
                {profile.badgeAgency || 'HARSHSUPREMACY'}
              </h1>
            </div>

            {/* Sub-header Metadata Bar */}
            <div className="flex items-center justify-between font-typewriter text-[11px] font-bold text-neutral-800 tracking-wider pt-1 pb-4">
              <span>{profile.badgeId || 'P-9A73J'}</span>
              <span>{profile.badgeSec || 'SEC: 18'}</span>
              <span>{profile.badgeCode || 'AABBCC'}</span>
            </div>

            {/* Photo & Symbol Row */}
            <div className="relative flex items-center gap-4 py-2">
              {/* Photo Box */}
              <div className="relative w-36 h-40 bg-neutral-200 border-2 border-black overflow-hidden shrink-0 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover grayscale contrast-125"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to high-contrast portrait
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                  }}
                />
              </div>

              {/* Graphic Icon and Name Block */}
              <div className="flex-1 flex flex-col justify-between h-40 py-1">
                {/* 3 dots & asterisk cluster from reference */}
                <div className="flex items-center gap-1.5 text-black">
                  <span className="text-base tracking-widest font-black leading-none">⁖</span>
                  <span className="text-xl font-bold leading-none">✱</span>
                </div>

                {/* Name */}
                <div>
                  <h2 className="font-display font-black text-2xl tracking-tight text-black leading-tight">
                    {profile.name}
                  </h2>
                  <p className="font-sans-clean text-xs font-semibold text-neutral-600 mt-1 uppercase tracking-wider">
                    {profile.role.split('&')[0]}
                  </p>
                </div>
              </div>
            </div>

            {/* Divider lines */}
            <div className="my-3 border-t border-black/80" />

            {/* Authentic Vector Barcode */}
            <div className="py-2 flex flex-col items-center">
              <div className="w-full h-14 flex items-stretch justify-between px-1">
                {/* Barcode bars simulation matching the reference style */}
                {[
                  3, 1, 4, 1, 2, 5, 2, 1, 3, 1, 1, 4, 2, 2, 6, 1, 3, 2, 1, 4,
                  2, 1, 5, 3, 1, 2, 4, 1, 3, 2, 5, 1, 2, 3, 1, 4, 2, 1, 3, 5
                ].map((width, idx) => (
                  <div
                    key={idx}
                    className="bg-black self-stretch"
                    style={{
                      width: `${width * 1.5}px`,
                      marginRight: idx % 3 === 0 ? '2.5px' : '1px'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Divider */}
            <div className="border-t border-black/80 my-2" />

            {/* Footer Metadata */}
            <div className="flex items-center justify-between font-typewriter text-[10px] text-neutral-700 tracking-tight pt-1">
              <span>{profile.badgeSub || 'harshsupremacyclubagency'}</span>
              <span className="font-bold">{profile.badgeYear || '2007©'}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Helper Prompt below the badge */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={
          hasEntered && !isLeaving
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-10 z-30 flex flex-col items-center gap-3 pointer-events-auto"
      >
        <button
          onClick={handleClickBadge}
          className="group px-6 py-3 rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md border border-white/25 shadow-xl font-display font-medium text-sm flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-400 group-hover:text-black transition-colors" />
          <span>Click the badge to open dossier (CV & Portfolio)</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>

        <div className="flex items-center gap-2 text-xs text-neutral-400 font-sans-clean">
          <Move className="w-3.5 h-3.5" />
          <span>Drag the physical badge around freely</span>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Dynamic curved fabric lanyard that tracks the exact real-time position
 * of the carabiner clamp using requestAnimationFrame for 60fps natural catenary curve.
 */
interface DynamicLanyardCordProps {
  hookRef: React.RefObject<HTMLDivElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  isLeaving: boolean;
}

const DynamicLanyardCord: React.FC<DynamicLanyardCordProps> = ({
  hookRef,
  containerRef,
  isLeaving
}) => {
  const [points, setPoints] = useState({
    startX: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    startY: -10,
    endX: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    endY: typeof window !== 'undefined' ? window.innerHeight / 2 - 200 : 250
  });

  useEffect(() => {
    let animId: number;

    const updatePoints = () => {
      if (hookRef.current && containerRef.current) {
        const hookRect = hookRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        // Exact connection point: top center of the carabiner fabric clamp
        const currentEndX = hookRect.left + hookRect.width / 2 - containerRect.left;
        const currentEndY = hookRect.top - containerRect.top + 2;

        // Top hanging anchor point at the top edge of screen
        const topAnchorX = containerRect.width / 2;
        const topAnchorY = -15;

        setPoints((prev) => {
          // Only update if difference is noticeable to save renders
          if (
            Math.abs(prev.endX - currentEndX) > 0.3 ||
            Math.abs(prev.endY - currentEndY) > 0.3
          ) {
            return {
              startX: topAnchorX,
              startY: topAnchorY,
              endX: currentEndX,
              endY: currentEndY
            };
          }
          return prev;
        });
      }
      animId = requestAnimationFrame(updatePoints);
    };

    animId = requestAnimationFrame(updatePoints);
    return () => cancelAnimationFrame(animId);
  }, [hookRef, containerRef]);

  if (isLeaving) return null;

  const { startX, startY, endX, endY } = points;

  // Calculate natural catenary curve slack
  const dx = endX - startX;
  const dy = Math.max(10, endY - startY);

  // Left strap curve control points
  const leftMidX = startX - 16 + dx * 0.42 - Math.sign(dx || 1) * 6;
  const leftMidY = startY + dy * 0.52 + 12;

  // Right strap curve control points
  const rightMidX = startX + 16 + dx * 0.42 + Math.sign(dx || 1) * 6;
  const rightMidY = startY + dy * 0.52 + 12;

  // Hook connection offsets (meet together at the clamp ring)
  const hookTargetX = endX;
  const hookTargetY = endY;

  return (
    <g filter="url(#cord-shadow)">
      {/* Left Strap - Main Fabric Base */}
      <path
        d={`M ${startX - 18} ${startY} Q ${leftMidX} ${leftMidY} ${hookTargetX - 4} ${hookTargetY}`}
        fill="none"
        stroke="#121316"
        strokeWidth="19"
        strokeLinecap="round"
      />
      {/* Left Strap - Woven Pattern Texture */}
      <path
        d={`M ${startX - 18} ${startY} Q ${leftMidX} ${leftMidY} ${hookTargetX - 4} ${hookTargetY}`}
        fill="none"
        stroke="url(#lanyard-ribbon-pattern)"
        strokeWidth="17"
        strokeLinecap="round"
      />
      {/* Left Strap - Edge Highlight */}
      <path
        d={`M ${startX - 26} ${startY} Q ${leftMidX - 7} ${leftMidY} ${hookTargetX - 9} ${hookTargetY}`}
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />

      {/* Right Strap - Main Fabric Base */}
      <path
        d={`M ${startX + 18} ${startY} Q ${rightMidX} ${rightMidY} ${hookTargetX + 4} ${hookTargetY}`}
        fill="none"
        stroke="#121316"
        strokeWidth="19"
        strokeLinecap="round"
      />
      {/* Right Strap - Woven Pattern Texture */}
      <path
        d={`M ${startX + 18} ${startY} Q ${rightMidX} ${rightMidY} ${hookTargetX + 4} ${hookTargetY}`}
        fill="none"
        stroke="url(#lanyard-ribbon-pattern)"
        strokeWidth="17"
        strokeLinecap="round"
      />
      {/* Right Strap - Edge Highlight */}
      <path
        d={`M ${startX + 26} ${startY} Q ${rightMidX + 7} ${rightMidY} ${hookTargetX + 9} ${hookTargetY}`}
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
    </g>
  );
};
