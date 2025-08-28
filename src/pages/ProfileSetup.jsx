import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../context/GameContext';
import { DIFFICULTY_LEVELS, PLAY_STYLES } from '../constants';

const ProfileSetup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setManagerProfile } = useGame();

  const [profile, setProfile] = useState({
    name: '',
    nationality: '',
    playStyle: PLAY_STYLES[0],
    difficulty: DIFFICULTY_LEVELS[2], // Default to Professional
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!profile.name.trim()) {
      alert(t('gameFlow.singleplayer.profile.nameRequired'));
      return;
    }
    setManagerProfile(profile);
    navigate('/league');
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
          {t('gameFlow.singleplayer.profile.title')}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          {t('gameFlow.singleplayer.profile.description')}
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6"
      >
        <div>
          <label className="block text-gray-300 mb-2">
            {t('gameFlow.singleplayer.profile.name')}
          </label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="glass-input w-full py-3 px-4"
            placeholder={t('gameFlow.singleplayer.profile.namePlaceholder')}
          />
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            {t('gameFlow.singleplayer.profile.nationality')}
          </label>
          <input
            type="text"
            value={profile.nationality}
            onChange={(e) => setProfile({ ...profile, nationality: e.target.value })}
            className="glass-input w-full py-3 px-4"
            placeholder={t('gameFlow.singleplayer.profile.nationalityPlaceholder')}
          />
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            {t('gameFlow.singleplayer.profile.playStyle')}
          </label>
          <select
            value={profile.playStyle}
            onChange={(e) => setProfile({ ...profile, playStyle: e.target.value })}
            className="glass-input w-full py-3 px-4"
          >
            {PLAY_STYLES.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            {t('gameFlow.singleplayer.profile.difficulty')}
          </label>
          <select
            value={profile.difficulty}
            onChange={(e) => setProfile({ ...profile, difficulty: e.target.value })}
            className="glass-input w-full py-3 px-4"
          >
            {DIFFICULTY_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={() => navigate('/data-pack')}
            className="glass-button py-3 px-6 text-lg font-semibold flex-1 hover:bg-opacity-20 transition-all"
          >
            {t('buttons.back')}
          </button>
          <button
            type="submit"
            className="glass-button py-3 px-6 text-lg font-semibold flex-1 hover:bg-opacity-20 transition-all"
          >
            {t('buttons.next')}
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default ProfileSetup;
