import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const Transfers = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [view, setView] = useState('market');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPosition, setFilterPosition] = useState('all');
  const [filterAge, setFilterAge] = useState('all');

  const dataPack = getDataPack();
  const allPlayers = dataPack?.clubs.flatMap(club => club.players) || [];
  const myClub = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const myPlayers = myClub?.players || [];

  // Filter players for transfer market
  const filteredPlayers = allPlayers
    .filter(p => p.id !== myClub?.id) // Exclude own players
    .filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.position.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(p => filterPosition === 'all' || p.position === filterPosition)
    .filter(p => {
      if (filterAge === 'all') return true;
      if (filterAge === 'under21') return p.age < 21;
      if (filterAge === '21-25') return p.age >= 21 && p.age <= 25;
      if (filterAge === 'over25') return p.age > 25;
      return true;
    })
    .sort((a, b) => b.attributes.overall - a.attributes.overall);

  // Sample transfer listings
  const transferListings = [
    { id: '1', player: filteredPlayers[0], price: 25000000, status: 'listed' },
    { id: '2', player: filteredPlayers[1], price: 12000000, status: 'negotiating' },
    { id: '3', player: filteredPlayers[2], price: 8000000, status: 'listed' },
  ];

  const myTransfers = [
    { id: '1', player: myPlayers[0], type: 'outgoing', status: 'negotiating', price: 15000000 },
    { id: '2', player: filteredPlayers[3], type: 'incoming', status: 'completed', price: 22000000 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t('navigation.transfers')}
        </h1>
        <p className="text-gray-300">{t('game.transfers.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setView('market')}
          className={`glass-button py-2 px-4 ${view === 'market' ? 'bg-purple-600' : ''}`}
        >
          {t('game.transfers.market')}
        </button>
        <button
          onClick={() => setView('myTransfers')}
          className={`glass-button py-2 px-4 ${view === 'myTransfers' ? 'bg-purple-600' : ''}`}
        >
          {t('game.transfers.myTransfers')}
        </button>
      </motion.div>

      {view === 'market' ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <div className="relative mb-4">
              <input
                type="text"
                placeholder={t('game.transfers.searchPlayers')}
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

            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.transfers.position')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'GK', 'DF', 'MF', 'FW'].map(pos => (
                    <button
                      key={pos}
                      onClick={() => setFilterPosition(pos)}
                      className={`glass-button py-1 px-3 ${filterPosition === pos ? 'bg-purple-600' : ''}`}
                    >
                      {pos === 'all' ? t('game.transfers.all') : pos}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.transfers.age')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'under21', '21-25', 'over25'].map(age => (
                    <button
                      key={age}
                      onClick={() => setFilterAge(age)}
                      className={`glass-button py-1 px-3 ${filterAge === age ? 'bg-purple-600' : ''}`}
                    >
                      {age === 'all' ? t('game.transfers.all') :
                       age === 'under21' ? '<21' :
                       age === '21-25' ? '21-25' : '25+'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.transfers.featuredPlayers')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {transferListings.map((listing) => (
                <div key={listing.id} className="glass-panel p-4">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                        <span className="text-xl">
                          {listing.player.position === 'GK' ? '⚽' :
                           listing.player.position === 'DF' ? '🛡️' :
                           listing.player.position === 'MF' ? '⚫' : '🔴'}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{listing.player.name}</h3>
                        <div className="flex items-center">
                          <span className="text-gray-400 text-sm mr-2">
                            {listing.player.position}
                          </span>
                          <span className="text-gray-400 text-sm mr-2">●</span>
                          <span className="text-gray-400 text-sm">
                            {listing.player.age}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${listing.status === 'completed' ? 'text-green-400' : 'text-white'}`}>
                        £{listing.price.toLocaleString()}
                      </div>
                      <div className={`text-sm ${listing.status === 'completed' ? 'text-green-400' :
                                      listing.status === 'negotiating' ? 'text-yellow-400' : 'text-gray-400'}`}>
                        {listing.status === 'listed' ? t('game.transfers.listed') :
                         listing.status === 'negotiating' ? t('game.transfers.negotiating') :
                         t('game.transfers.completed')}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/game/transfer/${listing.id}`)}
                    className={`glass-button w-full py-2 mt-2 ${listing.status === 'listed' ? 'bg-purple-600' : 'bg-gray-600'}`}
                    disabled={listing.status !== 'listed'}
                  >
                    {listing.status === 'listed' ? t('game.transfers.bid') :
                     listing.status === 'negotiating' ? t('game.transfers.negotiating') :
                     t('game.transfers.completed')}
                  </button>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.transfers.allPlayers')}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full glass-panel">
                <thead>
                  <tr className="text-left text-gray-400">
                    <th className="py-3 px-4">{t('game.transfers.player')}</th>
                    <th className="py-3 px-4">{t('game.transfers.position')}</th>
                    <th className="py-3 px-4">{t('game.transfers.age')}</th>
                    <th className="py-3 px-4">{t('game.transfers.rating')}</th>
                    <th className="py-3 px-4">{t('game.transfers.value')}</th>
                    <th className="py-3 px-4">{t('game.transfers.actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPlayers.map((player) => (
                    <tr key={player.id} className="border-t border-gray-700 hover:bg-gray-800 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                            <span className="text-lg">
                              {player.position === 'GK' ? '⚽' :
                               player.position === 'DF' ? '🛡️' :
                               player.position === 'MF' ? '⚫' : '🔴'}
                            </span>
                          </div>
                          <span className="text-white font-medium">{player.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-300">{player.position}</td>
                      <td className="py-3 px-4 text-gray-300">{player.age}</td>
                      <td className="py-3 px-4 text-white font-medium">{player.attributes.overall}</td>
                      <td className="py-3 px-4 text-gray-300">£{player.value?.toLocaleString() || 'N/A'}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => navigate(`/game/transfer/new?player=${player.id}`)}
                          className="glass-button py-1 px-3"
                        >
                          {t('game.transfers.makeOffer')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            {t('game.transfers.myTransferActivity')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {myTransfers.map((transfer) => (
              <div key={transfer.id} className="glass-panel p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xl">
                        {transfer.player.position === 'GK' ? '⚽' :
                         transfer.player.position === 'DF' ? '🛡️' :
                         transfer.player.position === 'MF' ? '⚫' : '🔴'}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{transfer.player.name}</h3>
                      <div className="flex items-center">
                        <span className="text-gray-400 text-sm mr-2">
                          {transfer.player.position}
                        </span>
                        <span className="text-gray-400 text-sm mr-2">●</span>
                        <span className="text-gray-400 text-sm">
                          {transfer.player.age}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${transfer.type === 'incoming' ? 'text-green-400' : 'text-red-400'}`}>
                      £{transfer.price.toLocaleString()}
                    </div>
                    <div className={`text-sm ${transfer.status === 'completed' ? 'text-green-400' :
                                    transfer.status === 'negotiating' ? 'text-yellow-400' : 'text-gray-400'}`}>
                      {transfer.status === 'completed' ? t('game.transfers.completed') :
                       transfer.status === 'negotiating' ? t('game.transfers.negotiating') :
                       t('game.transfers.pending')}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between mt-2">
                  <span className={`text-sm ${transfer.type === 'incoming' ? 'text-green-400' : 'text-red-400'}`}>
                    {transfer.type === 'incoming' ? t('game.transfers.incoming') : t('game.transfers.outgoing')}
                  </span>
                  <button
                    onClick={() => navigate(`/game/transfer/${transfer.id}`)}
                    className="glass-button py-1 px-3"
                  >
                    {t('game.transfers.view')}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.transfers.quickActions')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/game/scouts')}
                className="glass-button py-3 px-4 flex flex-col items-center"
              >
                <svg
                  className="w-8 h-8 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>{t('game.transfers.scoutPlayers')}</span>
              </button>

              <button
                onClick={() => navigate('/game/transfers/loan')}
                className="glass-button py-3 px-4 flex flex-col items-center"
              >
                <svg
                  className="w-8 h-8 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
                <span>{t('game.transfers.loanMarket')}</span>
              </button>

              <button
                onClick={() => navigate('/game/transfers/list')}
                className="glass-button py-3 px-4 flex flex-col items-center"
              >
                <svg
                  className="w-8 h-8 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <span>{t('game.transfers.transferList')}</span>
              </button>

              <button
                onClick={() => navigate('/game/transfers/stats')}
                className="glass-button py-3 px-4 flex flex-col items-center"
              >
                <svg
                  className="w-8 h-8 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <span>{t('game.transfers.transferStats')}</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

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

export default Transfers;
