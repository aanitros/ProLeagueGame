import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ClubSelect = () => {
  const { gameState, selectClub } = useGame();
  const { getDataPack } = useDatabase();
  const navigation = useNavigation();

  const [searchQuery, setSearchQuery] = useState('');
  const [clubs, setClubs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get data pack and extract clubs
  useEffect(() => {
    setIsLoading(true);
    const dataPack = getDataPack();

    if (dataPack) {
      // In a real app, we would use the actual clubs from the data pack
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
          <Text className="text-white text-2xl font-bold">Select Club</Text>
        </View>

        <Text className="text-gray-300 mb-4">
          Choose your team to manage. Your selection will determine your starting squad and financial situation.
        </Text>

        <View className="flex-row items-center bg-[#2a2a4a] rounded-lg px-3 py-2 mb-4 border border-[#3a3a5a]">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 text-white ml-2"
            placeholder="Search clubs..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-white mt-2">Loading clubs...</Text>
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
                  <Text className="text-gray-400 text-sm">{item.league}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-[#ffa500] text-sm">{item.reputation}</Text>
                  <Text className="text-gray-400 text-sm">£{Math.floor(item.budget / 1000000)}M Budget</Text>
                  <Text className="text-gray-400 text-sm">{item.squadSize} Players</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center p-4">
              <Ionicons name="search" size={48} color="#6b7280" />
              <Text className="text-gray-400 mt-2">No clubs found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default ClubSelect;
