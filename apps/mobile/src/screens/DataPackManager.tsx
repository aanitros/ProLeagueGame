import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DISCLAIMER_TEXT } from '@proleague/shared';
import DisclaimerModal from '../components/DisclaimerModal';

const DataPackManager = () => {
  const { selectDataPack, isLoading } = useGame();
  const { getDataPack, loadDataPack } = useDatabase();
  const navigation = useNavigation();

  const [dataPacks, setDataPacks] = useState([]);
  const [selectedPack, setSelectedPack] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load available data packs
  useEffect(() => {
    // In a real app, this would fetch from an API
    const availablePacks = [
      { id: '1', name: 'No Data Pack (25/26 Unlicensed)', licensed: false, file: 'no-datapack-2526.json' },
      { id: '2', name: 'Pro Data Pack 25/26 (Licensed)', licensed: true, file: 'pro-datapack-2526.json' },
      { id: '3', name: 'Retro Data Pack 01/02 (Licensed)', licensed: true, file: 'retro-datapack-0102.json' },
      { id: '4', name: 'Modern Classic Data Pack 18/19 (Licensed)', licensed: true, file: 'modernclassic-datapack-1819.json' },
    ];

    setDataPacks(availablePacks);

    // Check if current user is admin (for hot-swap)
    // In a real app, this would check user permissions
    setIsAdmin(true);
  }, []);

  const handleSelectPack = (pack) => {
    if (pack.licensed) {
      setSelectedPack(pack);
      setShowDisclaimer(true);
    } else {
      loadSelectedPack(pack);
    }
  };

  const loadSelectedPack = async (pack) => {
    try {
      // In a real app, this would fetch the actual data pack file
      // For demo, we'll use the sample data
      const dataPack = require(`../../../data/${pack.file}`);
      await loadDataPack(dataPack);
      selectDataPack(dataPack);
      navigation.goBack();
    } catch (error) {
      console.error('Error loading data pack:', error);
      Alert.alert('Error', 'Failed to load data pack. Please try again.');
    }
  };

  const handleDisclaimerAccept = () => {
    loadSelectedPack(selectedPack);
    setShowDisclaimer(false);
  };

  const handleHotSwap = (pack) => {
    if (!isAdmin) {
      Alert.alert('Permission Denied', 'Only administrators can perform hot-swaps.');
      return;
    }

    Alert.alert(
      'Confirm Hot Swap',
      'Are you sure you want to hot-swap to this data pack? This will immediately change the game state for all players.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => {
            if (pack.licensed) {
              setSelectedPack(pack);
              setShowDisclaimer(true);
            } else {
              loadSelectedPack(pack);
            }
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-[#1a1a2e] p-4">
      <View className="flex-row items-center mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-2">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold">Data Pack Manager</Text>
      </View>

      <Text className="text-gray-300 mb-4">
        Manage and select data packs for your game. Licensed packs contain official data and may require additional permissions.
      </Text>

      <FlatList
        data={dataPacks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-[#2a2a4a] p-4 mb-3 rounded-lg border border-[#3a3a5a]">
            <View className="flex-row justify-between items-center mb-2">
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

            <View className="flex-row justify-between">
              <TouchableOpacity
                className="px-3 py-1 bg-[#9333ea] rounded"
                onPress={() => handleSelectPack(item)}
                disabled={isLoading}
              >
                <Text className="text-white">Select</Text>
              </TouchableOpacity>

              {isAdmin && (
                <TouchableOpacity
                  className="px-3 py-1 bg-[#f59e0b] rounded"
                  onPress={() => handleHotSwap(item)}
                  disabled={isLoading}
                >
                  <Text className="text-white">Hot Swap</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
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

export default DataPackManager;
