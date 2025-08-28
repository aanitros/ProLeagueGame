import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useSync } from '../context/SyncContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const SyncConflictResolver = () => {
  const { hasUnsyncedChanges, lastSync, processSyncQueue } = useSync();
  const navigation = useNavigation();

  // Sample conflicts for demo
  const [conflicts, setConflicts] = useState([
    {
      id: '1',
      entity: 'Player',
      name: 'Lionel Messi',
      localValue: { contract: { salary: 50000000, expires: '2026-06-30' } },
      remoteValue: { contract: { salary: 45000000, expires: '2025-12-31' } },
      resolved: false
    },
    {
      id: '2',
      entity: 'Fixture',
      name: 'Chelsea vs Arsenal',
      localValue: { score: [2, 1] },
      remoteValue: { score: [1, 2] },
      resolved: false
    }
  ]);

  const [currentConflictIndex, setCurrentConflictIndex] = useState(0);
  const currentConflict = conflicts[currentConflictIndex];

  const resolveConflict = (resolution: 'local' | 'remote' | 'merge') => {
    setConflicts(prev => prev.map((conflict, index) =>
      index === currentConflictIndex ? { ...conflict, resolved: true } : conflict
    ));

    if (currentConflictIndex < conflicts.length - 1) {
      setCurrentConflictIndex(prev => prev + 1);
    } else {
      // All conflicts resolved
      processSyncQueue();
      navigation.goBack();
    }
  };

  const renderConflictDetail = (title: string, value: any) => (
    <View className="mb-4">
      <Text className="text-gray-400 mb-1">{title}</Text>
      <View className="bg-[#2a2a4a] p-3 rounded-lg">
        {Object.entries(value).map(([key, val]) => (
          <View key={key} className="flex-row justify-between py-1 border-b border-[#3a3a5a]">
            <Text className="text-gray-300 capitalize">{key}</Text>
            <Text className="text-white">
              {typeof val === 'object' ? JSON.stringify(val) : val}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <Text className="text-white text-2xl font-bold mb-4">Sync Conflict Resolver</Text>

        <View className="bg-[#2a2a4a] p-4 rounded-lg mb-4">
          <Text className="text-white text-lg font-bold mb-2">
            Conflict {currentConflictIndex + 1} of {conflicts.length}
          </Text>
          <Text className="text-gray-400 mb-2">
            {currentConflict.entity}: {currentConflict.name}
          </Text>

          {renderConflictDetail('Your Local Version', currentConflict.localValue)}
          {renderConflictDetail('Host Version', currentConflict.remoteValue)}

          <View className="flex-row justify-between mt-4">
            <TouchableOpacity
              className="flex-1 p-3 bg-[#3a3a5a] rounded-lg mr-2"
              onPress={() => resolveConflict('local')}
            >
              <Text className="text-white text-center">Keep Local</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 p-3 bg-[#9333ea] rounded-lg"
              onPress={() => resolveConflict('remote')}
            >
              <Text className="text-white text-center">Use Host Version</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="mt-3 p-3 bg-[#ffa500] rounded-lg"
            onPress={() => resolveConflict('merge')}
          >
            <Text className="text-white text-center">Merge Changes</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-4">
          <Text className="text-gray-400 mb-2">All Conflicts:</Text>
          <FlatList
            data={conflicts}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <View className="flex-row items-center py-2 border-b border-[#3a3a5a]">
                <View className={`w-3 h-3 rounded-full mr-2 ${item.resolved ? 'bg-green-500' : 'bg-red-500'}`} />
                <Text className="text-white flex-1">
                  {item.entity}: {item.name}
                </Text>
                {index === currentConflictIndex && (
                  <Ionicons name="arrow-forward" size={20} color="#9333ea" />
                )}
              </View>
            )}
            scrollEnabled={false}
          />
        </View>

        <View className="mt-6">
          <Text className="text-gray-400 text-sm">
            Last synced: {lastSync ? lastSync.toLocaleString() : 'Never'}
          </Text>
          <Text className="text-gray-400 text-sm mb-4">
            {hasUnsyncedChanges ? 'You have unsynced changes' : 'All changes synced'}
          </Text>

          <TouchableOpacity
            className="p-3 bg-[#9333ea] rounded-lg"
            onPress={() => {
              if (conflicts.every(c => c.resolved)) {
                processSyncQueue();
                navigation.goBack();
              } else {
                alert('Please resolve all conflicts first');
              }
            }}
          >
            <Text className="text-white text-center font-bold">
              {conflicts.every(c => c.resolved) ? 'Finish Sync' : 'Resolve All'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SyncConflictResolver;
