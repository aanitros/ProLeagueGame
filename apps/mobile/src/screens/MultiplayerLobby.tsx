import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { useSync } from '../context/SyncContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { io } from 'socket.io-client';
import { DISCLAIMER_TEXT } from '@proleague/shared';

const MultiplayerLobby = () => {
  const { gameState, startNewGame } = useGame();
  const { getDataPack } = useDatabase();
  const { syncGameState } = useSync();
  const navigation = useNavigation();

  const [socket, setSocket] = useState(null);
  const [roomId, setRoomId] = useState('');
  const [players, setPlayers] = useState([]);
  const [isHost, setIsHost] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [selectedDataPack, setSelectedDataPack] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Connect to Socket.IO server
  useEffect(() => {
    const newSocket = io('http://localhost:3000', {
      transports: ['websocket'],
      reconnectionAttempts: 5,
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to server');
    });

    newSocket.on('user_joined', (playerId) => {
      setPlayers(prev => [...prev, { id: playerId, ready: false }]);
    });

    newSocket.on('player_ready', (playerId) => {
      setPlayers(prev => prev.map(p =>
        p.id === playerId ? { ...p, ready: true } : p
      ));
    });

    newSocket.on('game_started', () => {
      navigation.navigate('Dashboard');
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const createRoom = () => {
    if (!socket) return;

    setIsLoading(true);
    const newRoomId = Math.random().toString(36).substring(2, 8);
    setRoomId(newRoomId);
    setIsHost(true);

    socket.emit('join_room', newRoomId);
    setIsLoading(false);
  };

  const joinRoom = () => {
    if (!socket || !roomId) return;

    setIsLoading(true);
    socket.emit('join_room', roomId);
    setIsLoading(false);
  };

  const toggleReady = () => {
    if (!socket || !roomId) return;

    const newReadyState = !isReady;
    setIsReady(newReadyState);
    socket.emit('toggle_ready', { roomId, ready: newReadyState });
  };

  const startGame = () => {
    if (!socket || !roomId || !isHost) return;

    setIsLoading(true);
    socket.emit('start_game', roomId);
    setIsLoading(false);
  };

  const selectDataPack = (pack) => {
    if (pack.licensed) {
      setShowDisclaimer(true);
      setSelectedDataPack(pack);
    } else {
      setSelectedDataPack(pack);
    }
  };

  const handleDisclaimerAccept = () => {
    setSelectedDataPack(selectedDataPack);
    setShowDisclaimer(false);
  };

  const DATA_PACKS = [
    { id: '1', name: 'No Data Pack (25/26 Unlicensed)', licensed: false },
    { id: '2', name: 'Fully Licensed 25/26 Season', licensed: true },
    { id: '3', name: 'Retro 01/02 Season', licensed: true },
    { id: '4', name: 'Modern Classic 18/19 Season', licensed: true },
  ];

  return (
    <View className="flex-1 bg-[#1a1a2e] p-4">
      <Text className="text-white text-2xl font-bold mb-6">Multiplayer Lobby</Text>

      {!roomId ? (
        <View>
          <TouchableOpacity
            className="bg-[#9333ea] p-4 rounded-lg mb-4"
            onPress={createRoom}
            disabled={isLoading}
          >
            <Text className="text-white text-center font-bold">Create New Game</Text>
          </TouchableOpacity>

          <View className="flex-row items-center bg-[#2a2a4a] p-3 rounded-lg mb-4">
            <TextInput
              className="flex-1 text-white"
              placeholder="Enter Room ID"
              placeholderTextColor="#6b7280"
              value={roomId}
              onChangeText={setRoomId}
            />
            <TouchableOpacity
              className="ml-2 p-2 bg-[#9333ea] rounded"
              onPress={joinRoom}
              disabled={isLoading || !roomId}
            >
              <Text className="text-white">Join</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View>
          <View className="bg-[#2a2a4a] p-4 rounded-lg mb-4">
            <Text className="text-white text-lg font-bold mb-2">Room: {roomId}</Text>
            <Text className="text-gray-400 mb-2">Players in Lobby:</Text>

            <FlatList
              data={players}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View className="flex-row items-center justify-between py-2 border-b border-[#3a3a5a]">
                  <Text className="text-white">Player {item.id.substring(0, 4)}</Text>
                  <View className={`w-3 h-3 rounded-full ${item.ready ? 'bg-green-500' : 'bg-gray-500'}`} />
                </View>
              )}
              ListEmptyComponent={
                <Text className="text-gray-400 text-center py-4">Waiting for players...</Text>
              }
            />
          </View>

          {isHost && (
            <View className="mb-4">
              <Text className="text-gray-400 mb-2">Select Data Pack:</Text>
              <FlatList
                data={DATA_PACKS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className={`p-3 mb-2 rounded-lg border ${selectedDataPack?.id === item.id ? 'bg-[#9333ea] border-[#9333ea]' : 'bg-[#3a3a5a] border-[#3a3a5a]'}`}
                    onPress={() => selectDataPack(item)}
                  >
                    <Text className="text-white">{item.name}</Text>
                    {item.licensed && (
                      <Text className="text-[#ffa500] text-xs mt-1">Fan Made</Text>
                    )}
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          <View className="flex-row justify-between">
            <TouchableOpacity
              className={`flex-1 p-3 rounded-lg mr-2 ${isReady ? 'bg-green-500' : 'bg-[#3a3a5a]'}`}
              onPress={toggleReady}
            >
              <Text className="text-white text-center font-bold">
                {isReady ? 'Ready' : 'Not Ready'}
              </Text>
            </TouchableOpacity>

            {isHost && (
              <TouchableOpacity
                className="flex-1 p-3 bg-[#9333ea] rounded-lg"
                onPress={startGame}
                disabled={!selectedDataPack || players.some(p => !p.ready)}
              >
                <Text className="text-white text-center font-bold">Start Game</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {isLoading && (
        <View className="absolute inset-0 bg-black/50 justify-center items-center">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}

      {showDisclaimer && (
        <View className="absolute inset-0 bg-black/80 justify-center p-4">
          <View className="bg-[#2a2a4a] p-6 rounded-lg">
            <Text className="text-white text-lg font-bold mb-4">Important Disclaimer</Text>
            <Text className="text-gray-300 mb-4">{DISCLAIMER_TEXT}</Text>
            <View className="flex-row justify-end space-x-3">
              <TouchableOpacity
                className="px-4 py-2 bg-gray-600 rounded"
                onPress={() => setShowDisclaimer(false)}
              >
                <Text className="text-white">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="px-4 py-2 bg-[#9333ea] rounded"
                onPress={handleDisclaimerAccept}
              >
                <Text className="text-white">Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default MultiplayerLobby;
