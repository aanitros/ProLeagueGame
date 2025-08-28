import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../context/GameContext';
import { DISCLAIMER_TEXT } from '../constants';

const DataPackSelect = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectDataPack } = useGame();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [selectedPack, setSelectedPack] = useState(null);

  const DATA_PACKS = [
    { id: 'none', name: t('gameFlow.singleplayer.dataPack.none'), licensed: false },
    { id: 'licensed2526', name: t('gameFlow.singleplayer.dataPack.licensed2526'), licensed: true },
    { id: 'retro0102', name: t('gameFlow.singleplayer.dataPack.retro0102'), licensed: true },
    { id: 'classic1819', name: t('gameFlow.singleplayer.dataPack.classic1819'), licensed: true },
  ];

  const handleSelect = (pack) => {
    if (pack.licensed) {
      setSelectedPack(pack);
      setShowDisclaimer(true);
    } else {
      // For unlicensed pack, proceed directly
      selectDataPack(pack.id);
      navigate('/profile');
    }
  };

  const handleDisclaimerAccept = () => {
    selectDataPack(selectedPack.id);
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t('gameFlow.singleplayer.dataPack.title')}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          {t('gameFlow.singleplayer.dataPack.description')}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {DATA_PACKS.map((pack) => (
          <button
            key={pack.id}
            onClick={() => handleSelect(pack)}
            className="glass-panel p-6 text-left hover:bg-opacity-20 transition-all"
          >
            <h3 className="text-xl font-semibold text-white mb-2">{pack.name}</h3>
            {pack.licensed && (
              <p className="text-yellow-400 text-sm mb-2">Licensed Content</p>
            )}
            <p className="text-gray-400 text-sm">
              {pack.id === 'none'
                ? 'Basic unlicensed data for quick play'
                : 'Fan-made licensed content with official names and logos'}
            </p>
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-8 w-full max-w-2xl"
      >
        <button
          onClick={() => navigate('/')}
          className="glass-button py-3 px-6 text-lg font-semibold w-full hover:bg-opacity-20 transition-all"
        >
          {t('buttons.back')}
        </button>
      </motion.div>

      {/* Disclaimer Modal */}
      {showDisclaimer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
        >
          <div className="glass-panel p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-white mb-4">
              {t('app.disclaimer.title')}
            </h2>
            <p className="text-gray-300 mb-6">{DISCLAIMER_TEXT}</p>

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDisclaimer(false)}
                class
