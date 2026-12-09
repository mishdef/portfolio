/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LanyardBadge } from './components/LanyardBadge';
import { DossierFolder } from './components/DossierFolder';
import { PortfolioData } from './types/portfolio';
import {
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData
} from './data/initialData';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [activeScreen, setActiveScreen] = useState<'badge' | 'dossier'>('badge');

  // Handle data updates & persistence
  const handleUpdateData = (newData: PortfolioData) => {
    setData(newData);
    savePortfolioData(newData);
  };

  const handleResetData = () => {
    const fresh = resetPortfolioData();
    setData(fresh);
  };

  return (
    <main className="w-full min-h-screen bg-[#101114] text-neutral-100 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {activeScreen === 'badge' ? (
          <motion.div
            key="badge-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <LanyardBadge
              profile={data.profile}
              onOpenFolder={() => setActiveScreen('dossier')}
            />
          </motion.div>
        ) : (
          <motion.div
            key="dossier-screen"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <DossierFolder
              data={data}
              onUpdateData={handleUpdateData}
              onResetData={handleResetData}
              onBackToBadge={() => setActiveScreen('badge')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
