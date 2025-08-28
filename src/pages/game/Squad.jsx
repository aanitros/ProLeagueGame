import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const POSITION_ICONS = {
  GK: '⚽',
  DF: '🛡️',
  MF: '⚫',
  FW: '🔴'
};

const Squad = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const squad = club?.players || [];

  const filteredSquad = squad.filter(player => {
    if (filter === 'all') return true;
    if (filter === 'firstTeam') return player.attributes.overall > 65;
    if (filter === 'youth') return player.age <= 21;
    if (filter === 'loan') return player.contract.loanedOut;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.attributes.overall - a.attributes.overall;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'age') return a.age - b.age;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {club?.name} {t('game.squad.title')}
        </h1>
        <p className="text-gray-300">{t('game.squad.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setFilter('all')}
          className={`glass-button py-2 px-4 ${filter === 'all' ? 'bg-purple-600' : ''}`}
        >
          {t('game.squad.all')}
        </button>
        <button
          onClick={() => setFilter('firstTeam')}
          className={`glass-button py-2 px-4 ${filter === 'firstTeam' ? 'bg-purple-600' : ''}`}
        >
          {t('game.squad.firstTeam')}
        </button>
        <button
          onClick={() => setFilter('youth')}
          className={`glass-button py-2 px-4 ${filter === 'youth' ? 'bg-purple-600' : ''}`}
        >
          {t('game.squad.youth')}
        </button>
        <button
          onClick={() => setFilter('loan')}
          className={`glass-button py-2 px-4 ${filter === 'loan' ? 'bg-purple-600' : ''}`}
        >
          {t('game.squad.onLoan')}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-6 flex justify-end"
      >
        <div className="glass-panel p-2 flex items-center">
          <span className="text-gray-400 mr-2">{t('game.squad.sortBy')}</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="glass-input py-1 px-2"
          >
            <option value="rating">{t('game.squad.ability')}</option>
            <option value="name">{t('game.squad.name')}</option>
            <option value="age">{t('game.squad.age')}</option>
          </select>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="overflow-x-auto"
      >
        <table className="w-full glass-panel">
          <thead>
            <tr className="text-left text-gray-400">
              <th className="py-3 px-4">{t('game.squad.position')}</th>
              <th className="py-3 px-4">{t('game.squad.name')}</th>
              <th className="py-3 px-4">{t('game.squad.age')}</th>
              <th className="py-3 px-4">{t('game.squad.nat')}</th>
              <th className="py-3 px-4">{t('game.squad.value')}</th>
              <th className="py-3 px-4">{t('game.squad.wage')}</th>
              <th className="py-3 px-4">{t('game.squad.contract')}</th>
              <th className="py-3 px-4">{t('game.squad.condition')}</th>
              <th className="py-3 px-4">{t('game.squad.morale')}</th>
              <th className="py-3 px-4">{t('game.squad.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredSquad.map((player) => (
              <tr key={player.id} className="border-t border-gray-700 hover:bg-gray-800 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <span className="mr-2">{POSITION_ICONS[player.position]}</span>
                    <span className="text-gray-300">{player.position}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-white font-medium">{player.name}</td>
                <td className="py-3 px-4 text-gray-300">{player.age}</td>
                <td className="py-3 px-4 text-gray-300">{player.nationality || 'N/A'}</td>
                <td className="py-3 px-4 text-gray-300">£{player.value?.toLocaleString() || 'N/A'}</td>
                <td className="py-3 px-4 text-gray-300">£{player.contract.salary.toLocaleString()}/wk</td>
                <td className="py-3 px-4 text-gray-300">
                  {new Date(player.contract.expires).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">
                  <div className="w-20 h-2 rounded-full bg-gray-700 overflow-hidden">
                    <div
                      className={`h-full ${player.condition > 80 ? 'bg-green-500' :
                                player.condition > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${player.condition}%` }}
                    ></div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="w-20 h-2 rounded-full bg-gray-700 overflow-hidden">
                    <div
                      className={`h-full ${player.morale > 80 ? 'bg-green-500' :
                                player.morale > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${player.morale}%` }}
                    ></div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => navigate(`/player/${player.id}`)}
                      className="glass-button p-2 text-sm"
                    >
                      {t('game.squad.profile')}
                    </button>
                    <button
                      onClick={() => navigate(`/tactics?player=${player.id}`)}
                      className="glass-button p-2 text-sm"
                    >
                      {t('game.squad.tactics')}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8 flex justify-between"
      >
        <button
          onClick={() => navigate('/game')}
          className="glass-button py-3 px-6 text-lg font-semibold"
        >
          {t('buttons.back')}
        </button>
        <div className="flex space-x-4">
          <button
            onClick={() => navigate('/game/transfers')}
            className="glass-button py-3 px-6 text-lg font-semibold"
          >
            {t('navigation.transfers')}
          </button>
          <button
            onClick={() => navigate('/game/training')}
            className="glass-button py-3 px-6 text-lg font-semibold"
          >
            {t('navigation.training')}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Squad;
