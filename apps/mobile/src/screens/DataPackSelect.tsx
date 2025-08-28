import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useGame } from '../context/GameContext';
import { DISCLAIMER_TEXT } from '@proleague/shared';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import DisclaimerModal from '../components/DisclaimerModal';

const DATA_PACKS = [
  { id: '1', name: 'No Data Pack (25/26 Unlicensed)', licensed: false },
  { id: '2', name: 'Pro Data Pack 25/26 (Licensed)', licensed: true },
  { id: '3', name: 'Retro Data Pack 01/02 (Licensed)', licensed: true },
  { id: '4', name: 'Modern Classic Data Pack 18/19 (Licensed)', licensed: true },
];

const DataPackSelect = () => {
  const { selectDataPack, isLoading } = useGame();
  const navigation = useNavigation();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [selectedPack, setSelectedPack] = useState<any>(null);

  const handleSelect = (pack: any) => {
    if (pack.licensed) {
      setSelectedPack(pack);
      setShowDisclaimer(true);
    } else {
      // For unlicensed packs, we'll use a default data pack structure
      const defaultDataPack = {
        metadata: {
          name: pack.name,
          version: '1.0.0',
          season: '2025/26',
          licensed: false,
        },
        clubs: [], // Would be populated with default data
        competitions: [], // Would be populated with default data
      };
      selectDataPack(defaultDataPack);
    }
  };

  const handleDisclaimerAccept = () => {
    // For licensed packs, we would load the actual data pack here
    // In a real app, this would be an API call to fetch the pack
    const licensedDataPack = {
      metadata: {
        name: selectedPack.name,
        version: '1.0.0',
        season: selectedPack.name.includes('25/26') ? '2025/26' :
                selectedPack.name.includes('01/02') ? '2001/02' : '2018/19',
        licensed: true,
        disclaimer: DISCLAIMER_TEXT,
      },
      clubs: [], // Would be populated with licensed data
      competitions: [], // Would be populated with licensed data
    };
    selectDataPack(licensedDataPack);
    setShowDisclaimer(false);
  };

  return (
    <View className="flex-1 bg-[#1a1a2e] p-4">
      <View className="flex-row items-center mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-2">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold">Select Data Pack</Text>
      </View>

      <Text className="text-gray-300 mb-4">
        Choose the database that will power your game world. Licensed packs contain official data and may require additional permissions.
      </Text>

      <FlatList
        data={DATA_PACKS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="bg-[#2a2a4a] p-4 mb-3 rounded-lg border border-[#3a3a5a]"
            onPress={() => handleSelect(item)}
            disabled={isLoading}
          >
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-white text-lg">{item.name}</Text>
                {item.licensed && (
                  <Text className="text-[#ffa500] text-xs mt-1">Licensed</Text>
                )}
              </View>
              {item.licensed && (
                <Ionicons name="lock-closed" size={18} color="#ffa500" />
              )}
            </View>
          </TouchableOpacity>
        )}
      />

      <DisclaimerModal
        visible={showDisclaimer}
        onAccept={handleDisclaimerAccept}
        onCancel={() => setShowDisclaimer(false)}
      />

      {isLoading && (
        <View className="absolute inset-0 bg-black/50 justify-center items-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-white mt-2">Loading Data Pack...</Text>
        </View>
      )}
    </View>
  );
};

export default DataPackSelect;
