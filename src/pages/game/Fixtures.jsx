import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const Fixtures = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [view, setView] = useState('upcoming');
  const [selectedFixture, setSelectedFixture] = useState(null);

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);

  // Sample fixtures data
  const fixtures = [
    {
      id: '1',
      home: 'Chelsea',
      away: 'Arsenal',
      date: '2025-07-12T15:00:00Z',
      competition: 'Premier League',
      status: 'upcoming',
      venue: 'Stamford Bridge',
    },
    {
      id: '2',
      home: 'Liverpool',
      away: 'Man City',
      date: '2025-07-13T12:30:00Z',
      competition: 'Premier League',
      status: 'upcoming',
      venue: 'Anfield',
    },
    {
      id: '3',
      home: 'Chelsea',
      away: 'Tottenham',
      date: '2025-07-19T17:30:00Z',
      competition: 'Premier League',
      status: 'upcoming',
      venue: 'Stamford Bridge',
    },
    {
      id: '4',
      home: 'Arsenal',
      away: 'Chelsea',
      date: '2025-07-26T15:00:00Z',
      competition: 'Premier League',
      status: 'upcoming',
      venue: 'Emirates Stadium',
    },
    {
      id: '5',
      home: 'Chelsea',
      away: 'Man United',
      date: '2025-07-30T19:45:00Z',
      competition: 'Premier League',
      status: 'upcoming',
      venue: 'Stamford Bridge',
    },
    {
      id: '6',
      home: 'Chelsea',
      away: 'West Ham',
      date: '2025-07-05T15:00:00Z',
      competition: 'Premier League',
      status: 'completed',
      score: [2, 1],
      venue: 'Stamford Bridge',
    },
    {
      id: '7',
      home: 'Aston Villa',
      away: 'Chelsea',
      date: '2025-06-29T12:30:00Z',
      competition: 'Premier League',
      status: 'completed',
      score: [0, 3],
      venue: 'Villa Park',
    },
  ];

  const upcomingFixtures = fixtures.filter(f => f.status === 'upcoming');
  const completedFixtures = fixtures.filter(f => f.status === 'completed');

  const handleFixtureClick = (fixture) => {
    setSelectedFixture(fixture);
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
          {t('navigation.fixtures')}
        </h1>
        <p className="text-gray-300">{t('game.fixtures.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setView('upcoming')}
          className={`glass-button py-2 px-4 ${view === 'upcoming' ? 'bg-purple-600' : ''}`}
        >
          {t('game.fixtures.upcoming')}
        </button>
        <button
          onClick={() => setView('completed')}
          className={`glass-button py-2 px-4 ${view === 'completed' ? 'bg-purple-600' : ''}`}
        >
          {t('game.fixtures.completed')}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {view === 'upcoming' ? (
          upcomingFixtures.map((fixture) => (
            <div
              key={fixture.id}
              onClick={() => handleFixtureClick(fixture)}
              className="glass-panel p-6 cursor-pointer hover:bg-opacity-20 transition-all"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-sm">
                  {new Date(fixture.date).toLocaleDateString()}
                </span>
                <span className="text-gray-400 text-sm">
                  {new Date(fixture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="text-center mb-4">
                <div className="text-white text-xl font-bold mb-1">{fixture.home}</div>
                <div className="text-gray-400">vs</div>
                <div className="text-white text-xl font-bold mt-1">{fixture.away}</div>
              </div>
              <div className="text-center text-gray-400 text-sm mb-4">
                {fixture.competition}
              </div>
              <div className="text-center text-gray-400 text-sm">
                {fixture.venue}
              </div>
            </div>
          ))
        ) : (
          completedFixtures.map((fixture) => (
            <div
              key={fixture.id}
              onClick={() => handleFixtureClick(fixture)}
              className="glass-panel p-6 cursor-pointer hover:bg-opacity-20 transition-all"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-sm">
                  {new Date(fixture.date).toLocaleDateString()}
                </span>
                <span className="text-gray-400 text-sm">
                  {new Date(fixture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="text-center mb-4">
                <div className="text-white text-xl font-bold mb-1">{fixture.home}</div>
                <div className="text-gray-400">vs</div>
                <div className="text-white text-xl font-bold mt-1">{fixture.away}</div>
              </div>
              <div className="text-center text-white text-2xl font-bold mb-2">
                {fixture.score[0]} - {fixture.score[1]}
              </div>
              <div className="text-center text-gray-400 text-sm mb-4">
                {fixture.competition}
              </div>
              <div className="text-center text-gray-400 text-sm">
                {fixture.venue}
              </div>
            </div>
          ))
        )}
      </motion.div>

      {selectedFixture && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
        >
          <div className="glass-panel p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">
                {selectedFixture.home} vs {selectedFixture.away}
              </h2>
              <button
                onClick={() => setSelectedFixture(null)}
                className="glass-button p-2"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">
                  {new Date(selectedFixture.date).toLocaleDateString()}
                </span>
                <span className="text-gray-400">
                  {new Date(selectedFixture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="text-center text-gray-400 mb-2">
                {selectedFixture.competition}
              </div>
              <div className="text-center text-gray-400">
                {selectedFixture.venue}
              </div>
            </div>

            {selectedFixture.status === 'completed' && (
              <div className="text-center mb-6">
                <div className="text-white text-3xl font-bold mb-2">
                  {selectedFixture.score[0]} - {selectedFixture.score[1]}
                </div>
                <div className="text-gray-400">Final Score</div>
              </div>
            )}

            <div className="flex justify-center space-x-4 mb-6">
              <button
                onClick={() => navigate(`/game/match/${selectedFixture.id}`)}
                className="glass-button py-2 px-4"
              >
                {selectedFixture.status === 'completed' ? t('buttons.watch') : t('buttons.play')}
              </button>
              <button
                onClick={() => navigate(`/game/tactics?fixture=${selectedFixture.id}`)}
                className="glass-button py-2 px-4"
              >
                {t('navigation.tactics')}
              </button>
            </div>

            <div className="glass-panel p-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                {t('game.fixtures.matchPreview')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">{selectedFixture.home}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Formation:</span>
                      <span className="text-white">4-4-2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Mentality:</span>
                      <span className="text-white">Balanced</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Pressing:</span>
                      <span className="text-white">Medium</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">{selectedFixture.away}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Formation:</span>
                      <span className="text-white">4-3-3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Mentality:</span>
                      <span className="text-white">Attacking</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Pressing:</span>
                      <span className="text-white">High</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-4 mt-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                {t('game.fixtures.teamNews')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">{selectedFixture.home}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                      <span className="text-gray-300">Kai Havertz - Available</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                      <span className="text-gray-300">Reece James - Suspended</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>
                      <span className="text-gray-300">Enzo Fernández - Doubtful</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">{selectedFixture.away}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                      <span className="text-gray-300">Bukayo Saka - Available</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                      <span className="text-gray-300">Martin Ødegaard - Suspended</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>
                      <span className="text-gray-300">Gabriel Jesus - Doubtful</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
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

export default Fixtures;
