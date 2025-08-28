import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const Scouts = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [view, setView] = useState('reports');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPosition, setFilterPosition] = useState('all');
  const [filterAge, setFilterAge] = useState('all');

  const dataPack = getDataPack();
  const allPlayers = dataPack?.clubs.flatMap(club => club.players) || [];
  const myClub = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const myPlayers = myClub?.players || [];

  // Sample scout reports
  const scoutReports = [
    {
      id: '1',
      player: allPlayers[0],
      date: '2025-07-01',
      overall: 18,
      potential: 20,
      strengths: ['Passing', 'Vision', 'Work Rate'],
      weaknesses: ['Defending', 'Stamina'],
      workRate: 8,
      consistency: 7,
      injuryProneness: 4,
      notes: 'Excellent passer with good vision. Needs to improve defending and stamina.'
    },
    {
      id: '2',
      player: allPlayers[1],
      date: '2025-07-02',
      overall: 17,
      potential: 19,
      strengths: ['Shooting', 'Dribbling', 'Acceleration'],
      weaknesses: ['Defending', 'Strength'],
      workRate: 6,
      consistency: 5,
      injuryProneness: 3,
      notes: 'Talented winger with good dribbling skills. Needs to improve defending and strength.'
    },
    {
      id: '3',
      player: allPlayers[2],
      date: '2025-07-03',
      overall: 16,
      potential: 18,
      strengths: ['Defending', 'Positioning', 'Interceptions'],
      weaknesses: ['Speed', 'Stamina'],
      workRate: 9,
      consistency: 8,
      injuryProneness: 5,
      notes: 'Solid defender with good positioning. Needs to improve speed and stamina.'
    }
  ];

  // Filter players for scouting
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t('navigation.scouts')}
        </h1>
        <p className="text-gray-300">{t('game.scouts.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setView('reports')}
          className={`glass-button py-2 px-4 ${view === 'reports' ? 'bg-purple-600' : ''}`}
        >
          {t('game.scouts.reports')}
        </button>
        <button
          onClick={() => setView('scoutPlayers')}
          className={`glass-button py-2 px-4 ${view === 'scoutPlayers' ? 'bg-purple-600' : ''}`}
        >
          {t('game.scouts.scoutPlayers')}
        </button>
        <button
          onClick={() => setView('scoutStaff')}
          className={`glass-button py-2 px-4 ${view === 'scoutStaff' ? 'bg-purple-600' : ''}`}
        >
          {t('game.scouts.scoutStaff')}
        </button>
      </motion.div>

      {view === 'reports' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            {t('game.scouts.recentReports')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scoutReports.map((report) => (
              <div key={report.id} className="glass-panel p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xl">
                        {report.player.position === 'GK' ? '⚽' :
                         report.player.position === 'DF' ? '🛡️' :
                         report.player.position === 'MF' ? '⚫' : '🔴'}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{report.player.name}</h3>
                      <div className="flex items-center">
                        <span className="text-gray-400 text-sm mr-2">
                          {report.player.position}
                        </span>
                        <span className="text-gray-400 text-sm mr-2">●</span>
                        <span className="text-gray-400 text-sm">
                          {report.player.age}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">{report.overall}</div>
                    <div className="text-gray-400 text-sm">Overall</div>
                  </div>
                </div>
                <div className="text-gray-400 text-sm mb-2">
                  {t('game.scouts.potential')}: {report.potential}
                </div>
                <div className="flex justify-between mb-2">
                  <div>
                    <div className="text-gray-400 text-sm mb-1">
                      {t('game.scouts.strengths')}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {report.strengths.map((strength, index) => (
                        <span key={index} className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">
                      {t('game.scouts.weaknesses')}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {report.weaknesses.map((weakness, index) => (
                        <span key={index} className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-full">
                          {weakness}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between mb-2">
                  <div className="text-center">
                    <div className="text-white font-medium">{report.workRate}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.workRate')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-medium">{report.consistency}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.consistency')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-medium">{report.injuryProneness}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.injuryProneness')}</div>
                  </div>
                </div>
                <div className="text-gray-300 text-sm mb-2">
                  {report.notes}
                </div>
                <div className="text-right text-gray-400 text-xs">
                  {new Date(report.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ) : view === 'scoutPlayers' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="mb-6">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder={t('game.scouts.searchPlayers')}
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
                  {t('game.scouts.position')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'GK', 'DF', 'MF', 'FW'].map(pos => (
                    <button
                      key={pos}
                      onClick={() => setFilterPosition(pos)}
                      className={`glass-button py-1 px-3 ${filterPosition === pos ? 'bg-purple-600' : ''}`}
                    >
                      {pos === 'all' ? t('game.scouts.all') : pos}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.scouts.age')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'under21', '21-25', 'over25'].map(age => (
                    <button
                      key={age}
                      onClick={() => setFilterAge(age)}
                      className={`glass-button py-1 px-3 ${filterAge === age ? 'bg-purple-600' : ''}`}
                    >
                      {age === 'all' ? t('game.scouts.all') :
                       age === 'under21' ? '<21' :
                       age === '21-25' ? '21-25' : '25+'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-white mb-4">
            {t('game.scouts.availablePlayers')}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full glass-panel">
              <thead>
                <tr className="text-left text-gray-400">
                  <th className="py-3 px-4">{t('game.scouts.player')}</th>
                  <th className="py-3 px-4">{t('game.scouts.position')}</th>
                  <th className="py-3 px-4">{t('game.scouts.age')}</th>
                  <th className="py-3 px-4">{t('game.scouts.rating')}</th>
                  <th className="py-3 px-4">{t('game.scouts.value')}</th>
                  <th className="py-3 px-4">{t('game.scouts.actions')}</th>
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
                        onClick={() => navigate(`/game/scout/${player.id}`)}
                        className="glass-button py-1 px-3"
                      >
                        {t('game.scouts.scout')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            {t('game.scouts.scoutStaff')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myClub?.staff?.map((staff) => (
              <div key={staff.id} className="glass-panel p-4">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <h3 className="text-white font-medium">{staff.name}</h3>
                    <p className="text-gray-400 text-sm capitalize">{staff.role.replace('_', ' ')}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">{staff.attributes.overall}</div>
                    <div className="text-gray-400 text-sm">Overall</div>
                  </div>
                </div>
                <div className="flex justify-between mb-2">
                  <div className="text-center">
                    <div className="text-white font-medium">{staff.attributes.experience}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.experience')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-medium">{staff.attributes.tactical_awareness}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.tacticalAwareness')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-medium">{staff.attributes.scouting_ability}</div>
                    <div className="text-gray-400 text-xs">{t('game.scouts.scoutingAbility')}</div>
                  </div>
                </div>
                <div className="text-gray-300 text-sm mb-2">
                  {staff.notes || t('game.scouts.noNotes')}
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={() => navigate(`/game/staff/${staff.id}`)}
                    className="glass-button py-1 px-3"
                  >
                    {t('game.scouts.viewProfile')}
                  </button>
                  <button
                    onClick={() => navigate(`/game/scout/assign?staff=${staff.id}`)}
                    className="glass-button py-1 px-3"
                  >
                    {t('game.scouts.assignScout')}
                  </button>
                </div>
              </div>
            ))}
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

export default Scouts;
