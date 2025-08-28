import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';
import { useSync } from '../../context/SyncContext';

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();
  const { hasUnsyncedChanges, isSyncing, processSyncQueue } = useSync();

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {t('game.dashboard.welcome', { name: gameState.managerProfile?.name })}
        </h1>
        {hasUnsyncedChanges && (
          <button
            onClick={processSyncQueue}
            disabled={isSyncing}
            className="glass-button py-2 px-4 flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
              />
            </svg>
            {t('buttons.sync')}
          </button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <div className="glass-panel p-6">
          <h3 className="text-gray-400 mb-2">{t('game.dashboard.nextFixture')}</h3>
          <div className="flex justify-between items-center">
            <span className="text-white font-bold">Chelsea vs Arsenal</span>
            <span className="text-gray-300">2025-07-05</span>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h3 className="text-gray-400 mb-2">{t('game.dashboard.leaguePosition')}</h3>
          <div className="text-white text-3xl font-bold">12th</div>
        </div>

        <div className="glass-panel p-6">
          <h3 className="text-gray-400 mb-2">{t('game.dashboard.clubValue')}</h3>
          <div className="text-white text-3xl font-bold">£320M</div>
        </div>

        <div className="glass-panel p-6">
          <h3 className="text-gray-400 mb-2">{t('game.dashboard.transferBudget')}</h3>
          <div className="text-white text-3xl font-bold">£42.5M</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
      >
        <div className="glass-panel p-6">
          <h3 className="text-gray-400 mb-4">{t('game.dashboard.quickActions')}</h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/game/squad')}
              className="glass-button py-3 px-4 text-center hover:bg-opacity-20 transition-all"
            >
              {t('navigation.squad')}
            </button>
            <button
              onClick={() => navigate('/game/tactics')}
              className="glass-button py-3 px-4 text-center hover:bg-opacity-20 transition-all"
            >
              {t('navigation.tactics')}
            </button>
            <button
              onClick={() => navigate('/game/fixtures')}
              className="glass-button py-3 px-4 text-center hover:bg-opacity-20 transition-all"
            >
              {t('navigation.fixtures')}
            </button>
            <button
              onClick={() => navigate('/game/transfers')}
              className="glass-button py-3 px-4 text-center hover:bg-opacity-20 transition-all"
            >
              {t('navigation.transfers')}
            </button>
          </div>
        </div>

        <div className="glass-panel p-6 md:col-span-2">
          <h3 className="text-gray-400 mb-4">{t('game.dashboard.notifications')}</h3>
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 mr-3"></div>
              <div>
                <p className="text-white font-medium">Player Injury</p>
                <p className="text-gray-400 text-sm">Kai Havertz is injured and will be out for 3 weeks</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2 mr-3"></div>
              <div>
                <p className="text-white font-medium">Transfer Offer</p>
                <p className="text-gray-400 text-sm">You have a new offer for Bukayo Saka from Arsenal</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 mr-3"></div>
              <div>
                <p className="text-white font-medium">Scout Report</p>
                <p className="text-gray-400 text-sm">New scout report available for young prospect from Barcelona</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="glass-panel p-6"
      >
        <h3 className="text-gray-400 mb-4">{t('game.dashboard.calendar')}</h3>
        <div className="overflow-x-auto">
          <div className="inline-flex space-x-4">
            {[...Array(30)].map((_, i) => {
              const date = new Date();
              date.setDate(date.getDate() + i);
              return (
                <div key={i} className="glass-panel p-4 min-w-[120px] text-center">
                  <p className="text-gray-400 text-sm">
                    {date.toLocaleString('default', { weekday: 'short' })}
                  </p>
                  <p className="text-white font-bold text-xl">{date.getDate()}</p>
                  {i === 0 && <p className="text-purple-400 text-sm mt-2">Today</p>}
                  {i === 1 && (
                    <div className="mt-2">
                      <span className="text-yellow-400 text-xs">Match</span>
                      <p className="text-white text-sm">Chelsea vs Arsenal</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
