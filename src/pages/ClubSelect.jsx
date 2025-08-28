import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';

const ClubSelect = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectClub } = useGame();
  const { getDataPack } = useDatabase();

  const [searchQuery, setSearchQuery] = useState('');
  const [clubs, setClubs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const dataPack = getDataPack();
    if (dataPack) {
      // In a real app, we would extract clubs from the data pack
      // For demo, we'll use sample data
      const sampleClubs = [
        { id: '1', name: 'Chelsea', league: 'Premier League', reputation: 'World Class', budget: 200000000, squadSize: 25 },
        { id: '2', name: 'Arsenal', league: 'Premier League', reputation: 'World Class', budget: 180000000, squadSize: 24 },
        { id: '3', name: 'Manchester City', league: 'Premier League', reputation: 'World Class', budget: 350000000, squadSize: 26 },
        { id: '4', name: 'Liverpool', league: 'Premier League', reputation: 'World Class', budget: 220000000, squadSize: 25 },
        { id: '5', name: 'Barcelona', league: 'La Liga', reputation: 'World Class', budget: 250000000, squadSize: 24 },
        { id: '6', name: 'Real Madrid', league: 'La Liga', reputation: 'World Class', budget: 300000000, squadSize: 25 },
      ];
      setClubs(sampleClubs);
    }
    setIsLoading(false);
  }, []);

  const filteredClubs = clubs.filter(club =>
    club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    club.league.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectClub = (clubId) => {
    selectClub(clubId);
    navigate('/universe');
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
          {t('gameFlow.singleplayer.club.title')}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          {t('gameFlow.singleplayer.club.description')}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-2xl mb-6"
      >
        <div className="relative">
          <input
            type="text"
            placeholder={t('gameFlow.singleplayer.club.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input w-full py-3 px-4 pl-10"
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            width="20"
            height="20"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="text-center text-gray-400">
          {t('app.loading')}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filteredClubs.map((club) => (
            <button
              key={club.id}
              onClick={() => handleSelectClub(club.id)}
              className="glass-panel p-6 text-left hover:bg-opacity-20 transition-all"
            >
              <h3 className="text-xl font-semibold text-white mb-2">{club.name}</h3>
              <p className="text-gray-400 mb-2">{club.league}</p>
              <div className="flex justify-between text-sm">
                <span className="text-yellow-400">{club.reputation}</span>
                <span className="text-gray-400">£{Math.floor(club.budget / 1000000)}M {t('gameFlow.singleplayer.club.budget')}</span>
                <span className="text-gray-400">{club.squadSize} {t('gameFlow.singleplayer.club.squadSize')}</span>
              </div>
            </button>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-8 w-full max-w-2xl"
      >
        <button
          onClick={() => navigate('/league')}
          className="glass-button py-3 px-6 text-lg font-semibold w-full hover:bg-opacity-20 transition-all"
        >
          {t('buttons.back')}
        </button>
      </motion.div>
    </div>
  );
};

export default ClubSelect;
