import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useSync } from '../context/SyncContext';
import { Ionicons } from '@expo/vector-icons';

export default function Dashboard() {
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();
  const { hasUnsyncedChanges, isSyncing, processSyncQueue } = useSync();
  const dataPack = getDataPack();

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white text-2xl font-bold">
            Welcome, {gameState.managerProfile?.name}
          </Text>
          {hasUnsyncedChanges && (
            <TouchableOpacity
              className="flex-row items-center bg-[#ffa500] px-3 py-1 rounded-full"
              onPress={processSyncQueue}
              disabled={isSyncing}
            >
              <Ionicons name="cloud-upload" size={16} color="white" />
              <Text className="text-white ml-1 text-sm">Sync</Text>
            </TouchableOpacity>
          )}
        </View>

        <View className="bg-[#2a2a4a] p-4 rounded-lg mb-4">
          <Text className="text-gray-300 mb-2">Next Fixture</Text>
          <View className="flex-row justify-between">
            <Text className="text-white font-bold">Chelsea vs Arsenal</Text>
            <Text className="text-white">2025-07-05</Text>
          </View>
        </View>

        <View className="grid grid-cols-2 gap-4">
          <TouchableOpacity className="bg-[#2a2a4a] p-4 rounded-lg">
            <Text className="text-gray-300 mb-1">League Position</Text>
            <Text className="text-white text-xl font-bold">12th</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#2a2a4a] p-4 rounded-lg">
            <Text className="text-gray-300 mb-1">Transfer Budget</Text>
            <Text className="text-white text-xl font-bold">£42.5M</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
