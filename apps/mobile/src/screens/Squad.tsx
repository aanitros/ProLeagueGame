import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { Ionicons } from '@expo/vector-icons';
import { PlayerSchema } from '@proleague/shared';
import { useNavigation } from '@react-navigation/native';

const POSITION_ICONS = {
  GK: '🧤',
  DF: '🛡️',
  MF: '⚽',
  FW: '🎯'
};

const SquadScreen = () => {
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();
  const navigation = useNavigation();
  const [filter, setFilter] = useState<'all' | 'firstTeam' | 'youth' | 'loan'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'name' | 'age'>('rating');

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

  const renderPlayer = ({ item }: { item: z.infer<typeof PlayerSchema> }) => (
    <TouchableOpacity
      className="flex-row items-center bg-[#2a2a4a] p-3 mb-2 rounded-lg border border-[#3a3a5a]"
      onPress={() => navigation.navigate('PlayerProfile', { playerId: item.id })}
    >
      <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mr-3">
        <Text className="text-white text-xl">{POSITION_ICONS[item.position]}</Text>
      </View>
      <View className="flex-1">
        <View className="flex-row justify-between">
          <Text className="text-white font-semibold">{item.name}</Text>
          <Text className="text-[#ffa500]">{item.attributes.overall}</Text>
        </View>
        <View className="flex-row items-center">
          <Text className="text-gray-400 text-xs mr-2">{item.position}</Text>
          <Text className="text-gray-400 text-xs mr-2">● {item.age}</Text>
          <View className={`w-2 h-2 rounded-full ${item.condition > 80 ? 'bg-green-500' : item.condition > 50 ? 'bg-yellow-500' : 'bg-red-500'}`} />
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#6b7280" />
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <Text className="text-white text-2xl font-bold mb-4">{club?.name} Squad</Text>

        {/* Filters */}
        <View className="flex-row mb-4">
          <TouchableOpacity
            className={`flex-1 p-2 rounded-l-lg ${filter === 'all' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setFilter('all')}
          >
            <Text className={`text-center ${filter === 'all' ? 'text-white' : 'text-gray-400'}`}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-2 ${filter === 'firstTeam' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setFilter('firstTeam')}
          >
            <Text className={`text-center ${filter === 'firstTeam' ? 'text-white' : 'text-gray-400'}`}>First Team</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-2 ${filter === 'youth' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setFilter('youth')}
          >
            <Text className={`text-center ${filter === 'youth' ? 'text-white' : 'text-gray-400'}`}>Youth</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-2 rounded-r-lg ${filter === 'loan' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setFilter('loan')}
          >
            <Text className={`text-center ${filter === 'loan' ? 'text-white' : 'text-gray-400'}`}>On Loan</Text>
          </TouchableOpacity>
        </View>

        {/* Sort Options */}
        <View className="flex-row justify-end mb-4">
          <TouchableOpacity
            className="flex-row items-center bg-[#3a3a5a] px-3 py-1 rounded-full"
            onPress={() => setSortBy(sortBy === 'rating' ? 'name' : sortBy === 'name' ? 'age' : 'rating')}
          >
            <Ionicons name="swap-vertical" size={16} color="#9ca3af" />
            <Text className="text-gray-400 ml-1">
              {sortBy === 'rating' ? 'Rating' : sortBy === 'name' ? 'Name' : 'Age'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Player List */}
        <FlatList
          data={filteredSquad}
          renderItem={renderPlayer}
          keyExtractor={item => item.id}
          ListEmptyComponent={
            <View className="py-8">
              <Text className="text-gray-400 text-center">No players found</Text>
            </View>
          }
        />

        {/* Quick Actions */}
        <View className="flex-row justify-around mt-6">
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
              <Ionicons name="add" size={24} color="#9333ea" />
            </View>
            <Text className="text-gray-400 text-xs">Sign Player</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
              <Ionicons name="swap-horizontal" size={24} color="#9333ea" />
            </View>
            <Text className="text-gray-400 text-xs">Transfers</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
              <Ionicons name="medical" size={24} color="#9333ea" />
            </View>
            <Text className="text-gray-400 text-xs">Physio</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
              <Ionicons name="stats-chart" size={24} color="#9333ea" />
            </View>
            <Text className="text-gray-400 text-xs">Stats</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SquadScreen;
