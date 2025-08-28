import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const TRAINING_TYPES = [
  { id: 'fitness', name: 'Fitness', icon: '🏃‍♂️' },
  { id: 'strength', name: 'Strength', icon: '💪' },
  { id: 'speed', name: 'Speed', icon: '⚡' },
  { id: 'technique', name: 'Technique', icon: '⚽' },
  { id: 'tactical', name: 'Tactical', icon: '🧠' },
  { id: 'mental', name: 'Mental', icon: '🧘‍♂️' },
  { id: 'injury_prevention', name: 'Injury Prevention', icon: '🩹' },
];

const Training = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [selectedType, setSelectedType] = useState(TRAINING_TYPES[0]);
  const [intensity, setIntensity] = useState('medium');
  const [duration, setDuration] = useState(60);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const squad = club?.players || [];

  const togglePlayerSelection = (playerId) => {
    if (selectedPlayers.includes(playerId)) {
      setSelectedPlayers(selectedPlayers.filter(id => id !== playerId));
    } else {
      setSelectedPlayers([...selectedPlayers, playerId]);
    }
  };

  const handleScheduleTraining = () => {
    // In a real app, this would schedule the training session
    alert(`Scheduled ${selectedType.name} training for ${selectedPlayers.length} players`);
    navigate('/game');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t('navigation.training')}
        </h1>
        <p className="text-gray-300">{t('game.training.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <div className="glass-panel p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.training.trainingTypes')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {TRAINING_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type)}
                  className={`glass-button py-4 px-2 flex flex-col items-center ${selectedType.id === type.id ? 'bg-purple-600' : ''}`}
                >
                  <span className="text-3xl mb-2">{type.icon}</span>
                  <span>{type.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.training.selectPlayers')}
            </h2>
            <div className="mb-4">
              <button
                onClick={() => setSelectedPlayers(squad.map(p => p.id))}
                className="glass-button py-2 px-4 mr-2"
              >
                {t('game.training.selectAll')}
              </button>
              <button
                onClick={() => setSelectedPlayers([])}
                className="glass-button py-2 px-4"
              >
                {t('game.training.deselectAll')}
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {squad.map((player) => (
                <button
                  key={player.id}
                  onClick={() => togglePlayerSelection(player.id)}
                  className={`glass-button py-3 px-2 flex flex-col items-center ${selectedPlayers.includes(player.id) ? 'bg-purple-600' : ''}`}
                >
                  <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mb-2">
                    <span className="text-xl">
                      {player.position === 'GK' ? '⚽' :
                       player.position === 'DF' ? '🛡️' :
                       player.position === 'MF' ? '⚫' : '🔴'}
                    </span>
                  </div>
                  <span className="text-sm text-center">{player.name}</span>
                  <span className="text-xs text-gray-400">{player.position}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.training.trainingDetails')}
            </h2>
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">
                {t('game.training.intensity')}
              </label>
              <div className="flex space-x-2">
                {['low', 'medium', 'high'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setIntensity(level)}
                    className={`glass-button py-2 px-4 flex-1 ${intensity === level ? 'bg-purple-600' : ''}`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-1">
                {t('game.training.duration')}
              </label>
              <div className="flex items-center">
                <input
                  type="range"
                  min="30"
                  max="180"
                  step="15"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="ml-2 text-white">{duration} {t('game.training.minutes')}</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-1">
                {t('game.training.selectedPlayers')}
              </label>
              <div className="text-white">
                {selectedPlayers.length} {t('game.training.playersSelected')}
              </div>
            </div>

            <button
              onClick={handleScheduleTraining}
              className="glass-button w-full py-3 mt-4 bg-purple-600"
              disabled={selectedPlayers.length === 0}
            >
              {t('game.training.scheduleTraining')}
            </button>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.training.upcomingSessions')}
            </h2>
            <div className="space-y-4">
              <div className="glass-panel p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">🏃‍♂️</span>
                    <div>
                      <h3 className="text-white font-medium">Fitness Training</h3>
                      <p className="text-gray-400 text-sm">Medium Intensity</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white">60 {t('game.training.minutes')}</p>
                    <p className="text-gray-400 text-sm">12 {t('game.training.players')}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-400 text-sm">Tomorrow, 10:00 AM</p>
                  <button className="glass-button py-1 px-3 text-sm">
                    {t('game.training.viewDetails')}
                  </button>
                </div>
              </div>

              <div className="glass-panel p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">⚽</span>
                    <div>
                      <h3 className="text-white font-medium">Technique Training</h3>
                      <p className="text-gray-400 text-sm">High Intensity</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white">90 {t('game.training.minutes')}</p>
                    <p className="text-gray-400 text-sm">8 {t('game.training.players')}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-400 text-sm">Friday, 2:00 PM</p>
                  <button className="glass-button py-1 px-3 text-sm">
                    {t('game.training.viewDetails')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8"
      >
        <button
          onClick={() => navigate('/game')}
          className="glass-button py-3 px-6 text-lg font-semibold"
        >
          {t('buttons.back')}
        </button>
      </motion.div>
    </div>
  );
};

export default Training;
