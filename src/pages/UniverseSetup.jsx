import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../context/GameContext';
import { DIFFICULTY_LEVELS, DEFAULT_START_DATE } from '../constants';

const UniverseSetup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startGame } = useGame();

  const [universeConfig, setUniverseConfig] = useState({
    startDate: DEFAULT_START_DATE,
    realisticTransfers: true,
    youthDevelopment: true,
    financialControls: true,
    injuryFrequency: 'normal',
    difficulty: DIFFICULTY_LEVELS[2], // Default to Professional
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    startGame(universeConfig);
    navigate('/game');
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
          {t('gameFlow.singleplayer.universe.title')}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          {t('gameFlow.singleplayer.universe.description')}
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        onSubmit={handleSubmit}
        className="w-full max-w-2xl space-y-6"
      >
        <div>
          <label className="block text-gray-300 mb-2">
            {t('gameFlow.singleplayer.universe.startDate')}
          </label>
          <input
            type="date"
            value={universeConfig.startDate}
            onChange={(e) => setUniverseConfig({ ...universeConfig, startDate: e.target.value })}
            className="glass-input w-full py-3 px-4"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">
            {t('gameFlow.singleplayer.universe.advancedOptions')}
          </h3>

          <div className="flex items-center justify-between">
            <label className="text-gray-300">
              {t('gameFlow.singleplayer.universe.realisticTransfers')}
            </label>
            <input
              type="checkbox"
              checked={universeConfig.realisticTransfers}
              onChange={(e) => setUniverseConfig({ ...universeConfig, realisticTransfers: e.target.checked })}
              className="h-5 w-5 text-purple-600 rounded focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-300">
              {t('gameFlow.singleplayer.universe.youthDevelopment')}
            </label>
            <input
              type="checkbox"
              checked={universeConfig.youthDevelopment}
              onChange={(e) => setUniverseConfig({ ...universeConfig, youthDevelopment: e.target.checked })}
              className="h-5 w-5 text-purple-600 rounded focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-300">
              {t('gameFlow.singleplayer.universe.financialControls')}
            </label>
            <input
              type="checkbox"
              checked={universeConfig.financialControls}
              onChange={(e) => setUniverseConfig({ ...universeConfig, financialControls: e.target.checked })}
              className="h-5 w-5 text-purple-600 rounded focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              {t('gameFlow.singleplayer.universe.injuryFrequency')}
            </label>
            <select
              value={universeConfig.injuryFrequency}
              onChange={(e) => setUniverseConfig({ ...universeConfig, injuryFrequency: e.target.value })}
              className="glass-input w-full py-3 px-4"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              {t('gameFlow.singleplayer.universe.difficulty')}
            </label>
            <select
              value={universeConfig.difficulty}
              onChange={(e) => setUniverseConfig({ ...universeConfig, difficulty: e.target.value })}
              className="glass-input w-full py-3 px-4"
            >
              {DIFFICULTY_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={() => navigate('/club')}
            className="glass-button py-3 px-6 text-lg font-semibold flex-1 hover:bg-opacity-20 transition-all"
          >
            {t('buttons.back')}
          </button>
          <button
            type="submit"
            className="glass-button py-3 px-6 text-lg font-semibold flex-1 hover:bg-opacity-20 transition-all"
          >
            {t('buttons.start')}
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default UniverseSetup;
