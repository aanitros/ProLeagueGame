import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, PanResponder } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Rect, Text as SvgText } from 'react-native-svg';

const formations = [
  { name: '4-4-2', layout: [4, 4, 2] },
  { name: '4-3-3', layout: [4, 3, 3] },
  { name: '3-5-2', layout: [3, 5, 2] },
  { name: '4-2-3-1', layout: [4, 2, 3, 1] },
];

const TacticsScreen = () => {
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();
  const [selectedFormation, setSelectedFormation] = useState(formations[0]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [playerPositions, setPlayerPositions] = useState({});

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const squad = club?.players.filter(p => p.attributes.overall > 65) || [];

  // Pitch dimensions
  const pitchWidth = 300;
  const pitchHeight = 450;
  const playerRadius = 12;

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

  // Handle player drag
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {
      if (selectedPlayer) {
        setPlayerPositions(prev => ({
          ...prev,
          [selectedPlayer]: {
            x: gestureState.moveX - playerRadius,
            y: gestureState.moveY - playerRadius
          }
        }));
      }
    },
  });

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <Text className="text-white text-2xl font-bold mb-4">Tactics Board</Text>

        {/* Formation Selector */}
        <View className="mb-4">
          <Text className="text-gray-400 mb-2">Formation</Text>
          <View className="flex-row flex-wrap">
            {formations.map((f) => (
              <TouchableOpacity
                key={f.name}
                className={`px-3 py-1 mr-2 mb-2 rounded-full border ${selectedFormation.name === f.name ? 'bg-[#9333ea] border-[#9333ea]' : 'bg-[#3a3a5a] border-[#3a3a5a]'}`}
                onPress={() => setSelectedFormation(f)}
              >
                <Text className={selectedFormation.name === f.name ? 'text-white' : 'text-gray-400'}>
                  {f.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tactics Pitch */}
        <View className="items-center mb-4">
          <Svg width={pitchWidth} height={pitchHeight} viewBox={`0 0 ${pitchWidth} ${pitchHeight}`}>
            {/* Pitch background */}
            <Rect
              x="0"
              y="0"
              width={pitchWidth}
              height={pitchHeight}
              fill="#1a3a1a"
              stroke="#3a5a3a"
              strokeWidth="1"
            />

            {/* Center circle */}
            <Circle
              cx={pitchWidth / 2}
              cy={pitchHeight / 2}
              r={30}
              stroke="#3a5a3a"
              strokeWidth="1"
              fill="none"
            />

            {/* Center line */}
            <Rect
              x={pitchWidth / 2 - 1}
              y="0"
              width="2"
              height={pitchHeight}
              fill="#3a5a3a"
            />

            {/* Penalty areas */}
            <Rect
              x="0"
              y={pitchHeight / 2 - 60}
              width="60"
              height="120"
              stroke="#3a5a3a"
              strokeWidth="1"
              fill="none"
            />
            <Rect
              x={pitchWidth - 60}
              y={pitchHeight / 2 - 60}
              width="60"
              height="120"
              stroke="#3a5a3a"
              strokeWidth="1"
              fill="none"
            />

            {/* Players */}
            {Object.entries(formationPositions).map(([key, pos]) => {
              const playerPos = playerPositions[key] || pos;
              return (
                <Circle
                  key={key}
                  cx={playerPos.x + playerRadius}
                  cy={playerPos.y + playerRadius}
                  r={playerRadius}
                  fill="#9333ea"
                  stroke="#ffffff"
                  strokeWidth="1"
                  {...panResponder.panHandlers}
                  onPress={() => setSelectedPlayer(key)}
                />
              );
            })}

            {/* Player names */}
            {Object.entries(formationPositions).map(([key, pos], index) => {
              const playerPos = playerPositions[key] || pos;
              const player = squad[index] || { name: `Player ${index + 1}` };
              return (
                <SvgText
                  key={`text-${key}`}
                  x={playerPos.x + playerRadius}
                  y={playerPos.y + playerRadius + 20}
                  fill="white"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {player.name.split(' ')[1] || player.name}
                </SvgText>
              );
            })}
          </Svg>
        </View>

        {/* Team Instructions */}
        <View className="bg-[#2a2a4a] p-4 rounded-lg mb-4">
          <Text className="text-white font-semibold mb-2">Team Instructions</Text>

          <View className="mb-3">
            <Text className="text-gray-400 mb-1">Mentality</Text>
            <View className="flex-row">
              {['Defensive', 'Balanced', 'Attacking'].map((mentality) => (
                <TouchableOpacity
                  key={mentality}
                  className="flex-1 p-2 bg-[#3a3a5a] mr-1 rounded"
                >
                  <Text className="text-gray-300 text-center text-xs">{mentality}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="mb-3">
            <Text className="text-gray-400 mb-1">Pressing Intensity</Text>
            <View className="flex-row">
              {['Low', 'Medium', 'High'].map((intensity) => (
                <TouchableOpacity
                  key={intensity}
                  className="flex-1 p-2 bg-[#3a3a5a] mr-1 rounded"
                >
                  <Text className="text-gray-300 text-center text-xs">{intensity}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Player Instructions */}
        <View className="bg-[#2a2a4a] p-4 rounded-lg">
          <Text className="text-white font-semibold mb-2">Player Instructions</Text>
          {squad.slice(0, 3).map((player) => (
            <View key={player.id} className="flex-row items-center py-2 border-b border-[#3a3a5a]">
              <View className="w-8 h-8 bg-[#3a3a5a] rounded-full mr-2 items-center justify-center">
                <Text className="text-white text-xs">{player.position}</Text>
              </View>
              <Text className="text-white flex-1">{player.name}</Text>
              <TouchableOpacity className="px-2 py-1 bg-[#3a3a5a] rounded">
                <Text className="text-gray-300 text-xs">Role</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default TacticsScreen;
