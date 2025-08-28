import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const LeagueSelect = () => {
  const { gameState, selectClub } = useGame();
  const { getDataPack } = useDatabase();
  const navigation = useNavigation();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [clubs, setClubs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get data pack and extract leagues
  useEffect(() => {
    setIsLoading(true);
    const dataPack = getDataPack();

    if (dataPack) {
      // In a real app, we would extract leagues from the data pack
      // For demo, we'll use sample data
      const sampleLeagues = [
        { id: '1', name: 'Premier League', country: 'England', teams: 20, reputation: 'World Class' },
        { id: '2', name: 'La Liga', country: 'Spain', teams: 20, reputation: 'World Class' },
        { id: '3', name: 'Bundesliga', country: 'Germany', teams: 18, reputation: 'World Class' },
        { id: '4', name: 'Serie A', country: 'Italy', teams: 20, reputation: 'World Class' },
        { id: '5', name: 'Ligue 1', country: 'France', teams: 20, reputation: 'World Class' },
      ];

      setClubs(sampleLeagues);
    }

    setIsLoading(false);
  }, []);

  const filteredClubs = clubs.filter(club =>
    club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    club.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectClub = (clubId: string) => {
    selectClub(clubId);
  };

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <View className="p-4">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mr-2">
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white text-2xl font-bold">Select League</Text>
        </View>

        <Text className="text-gray-300 mb-4">
          Choose the league you want to manage in. Your selection will determine the clubs available for you to choose from.
        </Text>

        <View className="flex-row items-center bg-[#2a2a4a] rounded-lg px-3 py-2 mb-4 border border-[#3a3a5a]">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 text-white ml-2"
            placeholder="Search leagues..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-white mt-2">Loading leagues...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredClubs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="bg-[#2a2a4a] p-4 mx-4 mb-3 rounded-lg border border-[#3a3a5a]"
              onPress={() => handleSelectClub(item.id)}
            >
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-white text-lg font-bold">{item.name}</Text>
                  <Text className="text-gray-400 text-sm">{item.country}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-[#ffa500] text-sm">{item.reputation}</Text>
                  <Text className="text-gray-400 text-sm">{item.teams} Teams</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center p-4">
              <Ionicons name="search" size={48} color="#6b7280" />
              <Text className="text-gray-400 mt-2">No leagues found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default LeagueSelect;
