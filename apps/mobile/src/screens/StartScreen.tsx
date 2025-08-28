import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const StartScreen = () => {
  const { startNewGame } = useGame();
  const { loadGameState } = useDatabase();
  const navigation = useNavigation();

  const checkForSavedGame = async () => {
    const savedState = await loadGameState();
    if (savedState) {
      if (savedState.flow === 'singleplayer') {
        navigation.navigate('Dashboard');
      } else if (savedState.flow === 'multiplayer') {
        navigation.navigate('MultiplayerLobby');
      }
    } else {
      navigation.navigate('NewGame');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/background.jpg')}
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1 bg-black/50 p-6 justify-between">
        <View className="items-center mt-16">
          <Text className="text-white text-4xl font-bold mb-2">ProLeague 26</Text>
          <Text className="text-white/80 text-lg">Build Your Legacy. Rule the League.</Text>
        </View>

        <View className="space-y-4 mb-16">
          <TouchableOpacity
            className="bg-[#9333ea] p-4 rounded-lg flex-row items-center justify-center"
            onPress={() => startNewGame('singleplayer')}
          >
            <Ionicons name="person" size={20} color="white" />
            <Text className="text-white text-lg font-bold ml-2">Single Player</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-[#3b82f6] p-4 rounded-lg flex-row items-center justify-center"
            onPress={() => startNewGame('multiplayer')}
          >
            <Ionicons name="people" size={20} color="white" />
            <Text className="text-white text-lg font-bold ml-2">Multiplayer</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-[#10b981] p-4 rounded-lg flex-row items-center justify-center"
            onPress={checkForSavedGame}
          >
            <Ionicons name="save" size={20} color="white" />
            <Text className="text-white text-lg font-bold ml-2">Continue</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-[#f59e0b] p-4 rounded-lg flex-row items-center justify-center"
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings" size={20} color="white" />
            <Text className="text-white text-lg font-bold ml-2">Settings</Text>
          </TouchableOpacity>
        </View>

        <View className="items-center mb-8">
          <Text className="text-white/60 text-sm">© 2025 ProLeague Studios</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default StartScreen;
