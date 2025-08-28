import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const FORMATIONS = [
  { name: '4-4-2', layout: [4, 4, 2] },
  { name: '4-3-3', layout: [4, 3, 3] },
  { name: '3-5-2', layout: [3, 5, 2] },
  { name: '4-2-3-1', layout: [4, 2, 3, 1] },
];

const Tactics = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState, updateTactics } = useGame();
  const { getDataPack } = useDatabase();

  const [selectedFormation, setSelectedFormation] = useState(
    gameState.tactics?.formation || FORMATIONS[0]
  );
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [playerPositions, setPlayerPositions] = useState(
    gameState.tactics?.playerPositions || {}
  );

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const squad = club?.players.filter(p => p.attributes.overall > 65) || [];

  // Pitch dimensions
  const pitchWidth = 600;
  const pitchHeight = 400;
  const playerRadius = 20;

  // Calculate player positions based on formation
  const calculatePositions = () => {
    const positions = {};
    const { layout } = selectedFormation;
    const totalPlayers = layout.reduce((a, b) => a + b, 0);
    const rows = layout.length;

    layout.forEach((count, rowIndex) => {
      const y = (rowIndex + 1) * (pitchHeight / (rows + 1));
      for (let i = 0; i < count; i++) {
        const x = (i + 1) * (pitchWidth / (count + 1));
        positions[`${rowIndex}-${i}`] = { x, y };
      }
    });

    return positions;
  };

  const formationPositions = calculatePositions();

  const handleSave = () => {
    updateTactics({
      formation: selectedFormation,
      playerPositions,
    });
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
          {t('game.tactics.title')}
        </h1>
        <p className="text-gray-300">{t('game.tactics.description')}</p>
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
              {t('game.tactics.formation')}
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {FORMATIONS.map((formation) => (
                <button
                  key={formation.name}
                  onClick={() => setSelectedFormation(formation)}
                  className={`glass-button py-2 px-4 ${selectedFormation.name === formation.name ? 'bg-purple-600' : ''}`}
                >
                  {formation.name}
                </button>
              ))}
            </div>

            <div className="relative" style={{ width: pitchWidth, height: pitchHeight }}>
              {/* Pitch background */}
              <svg width={pitchWidth} height={pitchHeight} className="absolute inset-0">
                <rect
                  x="0"
                  y="0"
                  width={pitchWidth}
                  height={pitchHeight}
                  fill="#1a3a1a"
                  stroke="#3a5a3a"
                  strokeWidth="2"
                />

                {/* Center circle */}
                <circle
                  cx={pitchWidth / 2}
                  cy={pitchHeight / 2}
                  r={40}
                  stroke="#3a5a3a"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Center line */}
                <line
                  x1={pitchWidth / 2}
                  y1="0"
                  x2={pitchWidth / 2}
                  y2={pitchHeight}
                  stroke="#3a5a3a"
                  strokeWidth="2"
                />

                {/* Penalty areas */}
                <rect
                  x="0"
                  y={pitchHeight / 2 - 80}
                  width="80"
                  height="160"
                  stroke="#3a5a3a"
                  strokeWidth="2"
                  fill="none"
                />
                <rect
                  x={pitchWidth - 80}
                  y={pitchHeight / 2 - 80}
                  width="80"
                  height="160"
                  stroke="#3a5a3a"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Players */}
                {Object.entries(formationPositions).map(([key, pos]) => {
                  const playerPos = playerPositions[key] || pos;
                  const playerIndex = Object.keys(formationPositions).indexOf(key);
                  const player = squad[playerIndex] || { name: `Player ${playerIndex + 1}` };

                  return (
                    <g key={key}>
                      <circle
                        cx={playerPos.x}
                        cy={playerPos.y}
                        r={playerRadius}
                        fill="#9333ea"
                        stroke="#ffffff"
                        strokeWidth="2"
                        onClick={() => setSelectedPlayer(key)}
                        className="cursor-pointer"
                      />
                      <text
                        x={playerPos.x}
                        y={playerPos.y + playerRadius + 20}
                        fill="white"
                        fontSize="12"
                        textAnchor="middle"
                      >
                        {player.name.split(' ')[1] || player.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.tactics.playerInstructions')}
            </h2>
            {selectedPlayer && (
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {squad[Object.keys(formationPositions).indexOf(selectedPlayer)]?.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-1">
                      {t('game.tactics.role')}
                    </label>
                    <select className="glass-input w-full py-2 px-3">
                      <option>Normal</option>
                      <option>Defend</option>
                      <option>Attack</option>
                      <option>Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1">
                      {t('game.tactics.intensity')}
                    </label>
                    <select className="glass-input w-full py-2 px-3">
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.tactics.teamInstructions')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.mentality')}
                </label>
                <div className="flex space-x-2">
                  <button className="glass-button py-2 px-4 flex-1">
                    {t('game.tactics.defensive')}
                  </button>
                  <button className="glass-button py-2 px-4 flex-1 bg-purple-600">
                    {t('game.tactics.balanced')}
                  </button>
                  <button className="glass-button py-2 px-4 flex-1">
                    {t('game.tactics.attacking')}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.pressingIntensity')}
                </label>
                <div className="flex space-x-2">
                  <button className="glass-button py-2 px-4 flex-1">
                    {t('game.tactics.low')}
                  </button>
                  <button className="glass-button py-2 px-4 flex-1 bg-purple-600">
                    {t('game.tactics.medium')}
                  </button>
                  <button className="glass-button py-2 px-4 flex-1">
                    {t('game.tactics.high')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.tactics.setPieces')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.cornerKicks')}
                </label>
                <select className="glass-input w-full py-2 px-3">
                  <option>Short</option>
                  <option>Long</option>
                  <option>Goal Kick</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.freeKicks')}
                </label>
                <select className="glass-input w-full py-2 px-3">
                  <option>Short</option>
                  <option>Long</option>
                  <option>Chip</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.throwIns')}
                </label>
                <select className="glass-input w-full py-2 px-3">
                  <option>Short</option>
                  <option>Long</option>
                  <option>Goal Kick</option>
                </select>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.tactics.oppositionInstructions')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.defensiveStyle')}
                </label>
                <select className="glass-input w-full py-2 px-3">
                  <option>Normal</option>
                  <option>Press High</option>
                  <option>Press Low</option>
                  <option>Counter Attack</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-1">
                  {t('game.tactics.attackingStyle')}
                </label>
                <select className="glass-input w-full py-2 px-3">
                  <option>Normal</option>
                  <option>Press High</option>
                  <option>Press Low</option>
                  <option>Counter Attack</option>
                </select>
              </div>
            </div>
          </div>
        </div>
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
            onClick={() => updateTactics({
              formation: FORMATIONS[0],
              playerPositions: {},
            })}
            className="glass-button py-3 px-6 text-lg font-semibold"
          >
            {t('game.tactics.reset')}
          </button>
          <button
            onClick={handleSave}
            className="glass-button py-3 px-6 text-lg font-semibold bg-purple-600"
          >
            {t('game.tactics.save')}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Tactics;
