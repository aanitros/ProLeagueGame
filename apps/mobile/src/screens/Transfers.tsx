import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';
import { useDatabase } from '../context/DatabaseContext';
import { Ionicons } from '@expo/vector-icons';
import { PlayerSchema } from '@proleague/shared';

const TransferStatus = {
  LISTED: 'listed',
  NEGOTIATING: 'negotiating',
  COMPLETED: 'completed',
};

const TransfersScreen = () => {
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();
  const [tab, setTab] = useState<'market' | 'my-transfers'>('market');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPosition, setFilterPosition] = useState<'all' | 'GK' | 'DF' | 'MF' | 'FW'>('all');
  const [filterAge, setFilterAge] = useState<'all' | 'under21' | '21-25' | 'over25'>('all');

  const dataPack = getDataPack();
  const allPlayers = dataPack?.clubs.flatMap(club => club.players) || [];
  const myClub = dataPack?.clubs.find(c => c.id === gameState.selectedClub);
  const myPlayers = myClub?.players || [];

  // Filter players for transfer market
  const filteredPlayers = allPlayers
    .filter(p => p.id !== myClub?.id) // Exclude own players
    .filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.position.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(p => filterPosition === 'all' || p.position === filterPosition)
    .filter(p => {
      if (filterAge === 'all') return true;
      if (filterAge === 'under21') return p.age < 21;
      if (filterAge === '21-25') return p.age >= 21 && p.age <= 25;
      if (filterAge === 'over25') return p.age > 25;
      return true;
    })
    .sort((a, b) => b.attributes.overall - a.attributes.overall);

  // Sample transfer listings
  const transferListings = [
    { id: '1', player: filteredPlayers[0], price: 25000000, status: TransferStatus.LISTED },
    { id: '2', player: filteredPlayers[1], price: 12000000, status: TransferStatus.NEGOTIATING },
    { id: '3', player: filteredPlayers[2], price: 8000000, status: TransferStatus.LISTED },
  ];

  const myTransfers = [
    { id: '1', player: myPlayers[0], type: 'outgoing', status: TransferStatus.NEGOTIATING, price: 15000000 },
    { id: '2', player: filteredPlayers[3], type: 'incoming', status: TransferStatus.COMPLETED, price: 22000000 },
  ];

  const renderPlayer = ({ item }: { item: z.infer<typeof PlayerSchema> }) => (
    <View className="flex-row items-center bg-[#2a2a4a] p-3 mb-2 rounded-lg border border-[#3a3a5a]">
      <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mr-3">
        <Text className="text-white text-xl">{item.position === 'GK' ? '🧤' : item.position === 'DF' ? '🛡️' : item.position === 'MF' ? '⚽' : '🎯'}</Text>
      </View>
      <View className="flex-1">
        <View className="flex-row justify-between">
          <Text className="text-white font-semibold">{item.name}</Text>
          <Text className="text-[#ffa500]">{item.attributes.overall}</Text>
        </View>
        <View className="flex-row items-center mt-1">
          <Text className="text-gray-400 text-xs mr-2">{item.position}</Text>
          <Text className="text-gray-400 text-xs mr-2">● {item.age}</Text>
          <Text className="text-gray-400 text-xs">£{Math.floor(item.attributes.value / 1000)}K</Text>
        </View>
      </View>
      <TouchableOpacity className="px-3 py-1 bg-[#9333ea] rounded">
        <Text className="text-white text-xs">Make Offer</Text>
      </TouchableOpacity>
    </View>
  );

  const renderTransferListing = ({ item }: { item: any }) => (
    <View className="flex-row items-center bg-[#2a2a4a] p-3 mb-2 rounded-lg border border-[#3a3a5a]">
      <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mr-3">
        <Text className="text-white text-xl">
          {item.player.position === 'GK' ? '🧤' :
           item.player.position === 'DF' ? '🛡️' :
           item.player.position === 'MF' ? '⚽' : '🎯'}
        </Text>
      </View>
      <View className="flex-1">
        <View className="flex-row justify-between">
          <Text className="text-white font-semibold">{item.player.name}</Text>
          <Text className="text-[#ffa500]">{item.player.attributes.overall}</Text>
        </View>
        <View className="flex-row items-center mt-1">
          <Text className="text-gray-400 text-xs mr-2">{item.player.position}</Text>
          <Text className="text-gray-400 text-xs mr-2">● {item.player.age}</Text>
        </View>
      </View>
      <View className="items-center">
        <Text className={`text-xs ${item.status === 'completed' ? 'text-green-500' : 'text-white'}`}>
          £{item.price.toLocaleString()}
        </Text>
        <TouchableOpacity
          className={`px-2 py-1 rounded mt-1 ${item.status === 'listed' ? 'bg-[#9333ea]' : 'bg-gray-600'}`}
          disabled={item.status !== 'listed'}
        >
          <Text className="text-white text-xs">
            {item.status === 'listed' ? 'Bid' : item.status === 'negotiating' ? 'Negotiating' : 'Completed'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <Text className="text-white text-2xl font-bold mb-4">Transfer Market</Text>

        {/* Tabs */}
        <View className="flex-row mb-4">
          <TouchableOpacity
            className={`flex-1 p-3 ${tab === 'market' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setTab('market')}
          >
            <Text className={`text-center ${tab === 'market' ? 'text-white' : 'text-gray-400'}`}>Market</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-3 ${tab === 'my-transfers' ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
            onPress={() => setTab('my-transfers')}
          >
            <Text className={`text-center ${tab === 'my-transfers' ? 'text-white' : 'text-gray-400'}`}>My Transfers</Text>
          </TouchableOpacity>
        </View>

        {tab === 'market' ? (
          <>
            {/* Search and Filters */}
            <View className="mb-4">
              <View className="flex-row items-center bg-[#3a3a5a] rounded-lg px-3 py-2 mb-3">
                <Ionicons name="search" size={20} color="#6b7280" />
                <TextInput
                  className="flex-1 text-white ml-2"
                  placeholder="Search players..."
                  placeholderTextColor="#6b7280"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              <View className="flex-row justify-between mb-3">
                <View>
                  <Text className="text-gray-400 text-xs mb-1">Position</Text>
                  <View className="flex-row">
                    {['all', 'GK', 'DF', 'MF', 'FW'].map(pos => (
                      <TouchableOpacity
                        key={pos}
                        className={`px-2 py-1 mr-1 rounded ${filterPosition === pos ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
                        onPress={() => setFilterPosition(pos as any)}
                      >
                        <Text className={`text-xs ${filterPosition === pos ? 'text-white' : 'text-gray-400'}`}>
                          {pos === 'all' ? 'All' : pos}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View>
                  <Text className="text-gray-400 text-xs mb-1">Age</Text>
                  <View className="flex-row">
                    {['all', 'under21', '21-25', 'over25'].map(age => (
                      <TouchableOpacity
                        key={age}
                        className={`px-2 py-1 mr-1 rounded ${filterAge === age ? 'bg-[#9333ea]' : 'bg-[#3a3a5a]'}`}
                        onPress={() => setFilterAge(age as any)}
                      >
                        <Text className={`text-xs ${filterAge === age ? 'text-white' : 'text-gray-400'}`}>
                          {age === 'all' ? 'All' :
                           age === 'under21' ? '<21' :
                           age === '21-25' ? '21-25' : '25+'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            </View>

            {/* Transfer Listings */}
            <Text className="text-white font-semibold mb-2">Featured Players</Text>
            <FlatList
              data={transferListings}
              renderItem={renderTransferListing}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />

            {/* All Players */}
            <Text className="text-white font-semibold mb-2 mt-4">All Players</Text>
            <FlatList
              data={filteredPlayers}
              renderItem={renderPlayer}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              ListEmptyComponent={
                <View className="py-4">
                  <Text className="text-gray-400 text-center">No players found</Text>
                </View>
              }
            />
          </>
        ) : (
          <>
            {/* My Transfers */}
            <Text className="text-white font-semibold mb-2">My Transfer Activity</Text>
            {myTransfers.map(transfer => (
              <View key={transfer.id} className="flex-row items-center bg-[#2a2a4a] p-3 mb-2 rounded-lg border border-[#3a3a5a]">
                <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mr-3">
                  <Text className="text-white text-xl">
                    {transfer.player.position === 'GK' ? '🧤' :
                     transfer.player.position === 'DF' ? '🛡️' :
                     transfer.player.position === 'MF' ? '⚽' : '🎯'}
                  </Text>
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between">
                    <Text className="text-white font-semibold">{transfer.player.name}</Text>
                    <Text className={`text-xs ${transfer.type === 'incoming' ? 'text-green-500' : 'text-red-500'}`}>
                      {transfer.type === 'incoming' ? 'Incoming' : 'Outgoing'}
                    </Text>
                  </View>
                  <View className="flex-row items-center mt-1">
                    <Text className="text-gray-400 text-xs mr-2">{transfer.player.position}</Text>
                    <Text className="text-gray-400 text-xs mr-2">● {transfer.player.age}</Text>
                  </View>
                </View>
                <View className="items-center">
                  <Text className={`text-xs ${transfer.status === 'completed' ? 'text-green-500' : 'text-white'}`}>
                    £{transfer.price.toLocaleString()}
                  </Text>
                  <Text className={`text-xs mt-1 ${transfer.status === 'completed' ? 'text-green-500' :
                                    transfer.status === 'negotiating' ? 'text-yellow-500' : 'text-gray-400'}`}>
                    {transfer.status}
                  </Text>
                </View>
              </View>
            ))}

            {/* Quick Actions */}
            <View className="flex-row justify-around mt-6">
              <TouchableOpacity className="items-center">
                <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
                  <Ionicons name="search" size={24} color="#9333ea" />
                </View>
                <Text className="text-gray-400 text-xs">Scout Players</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center">
                <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
                  <Ionicons name="swap-horizontal" size={24} color="#9333ea" />
                </View>
                <Text className="text-gray-400 text-xs">Loan Market</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center">
                <View className="w-12 h-12 bg-[#3a3a5a] rounded-full items-center justify-center mb-1">
                  <Ionicons name="list" size={24} color="#9333ea" />
                </View>
                <Text className="text-gray-400 text-xs">Transfer List</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default TransfersScreen;
