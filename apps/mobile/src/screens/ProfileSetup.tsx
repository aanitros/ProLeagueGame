import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useGame } from '../context/GameContext';
import { DIFFICULTY_LEVELS, PLAY_STYLES } from '@proleague/shared';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const ProfileSetup = () => {
  const { setManagerProfile, isLoading } = useGame();
  const navigation = useNavigation();

  const [profile, setProfile] = useState({
    name: '',
    nationality: '',
    playStyle: PLAY_STYLES[0],
    difficulty: DIFFICULTY_LEVELS[2], // Default to Professional
  });

  const handleSubmit = () => {
    if (!profile.name.trim()) {
      alert('Please enter your manager name');
      return;
    }

    setManagerProfile(profile);
  };

  return (
    <View className="flex-1 bg-[#1a1a2e]">
      <ScrollView className="p-4">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mr-2">
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white text-2xl font-bold">Create Your Profile</Text>
        </View>

        <Text className="text-gray-300 mb-6">
          Set up your managerial identity. These settings will influence your gameplay experience.
        </Text>

        <View className="space-y-4">
          <View>
            <Text className="text-gray-400 mb-1">Manager Name</Text>
            <TextInput
              className="bg-[#2a2a4a] text-white p-3 rounded-lg border border-[#3a3a5a]"
              placeholder="Enter your name"
              placeholderTextColor="#6b7280"
              value={profile.name}
              onChangeText={(text) => setProfile({ ...profile, name: text })}
            />
          </View>

          <View>
            <Text className="text-gray-400 mb-1">Nationality</Text>
            <TextInput
              className="bg-[#2a2a4a] text-white p-3 rounded-lg border border-[#3a3a5a]"
              placeholder="Enter your nationality"
              placeholderTextColor="#6b7280"
              value={profile.nationality}
              onChangeText={(text) => setProfile({ ...profile, nationality: text })}
            />
          </View>

          <View>
            <Text className="text-gray-400 mb-1">Preferred Play Style</Text>
            <View className="bg-[#2a2a4a] rounded-lg border border-[#3a3a5a]">
              <Picker
                selectedValue={profile.playStyle}
                onValueChange={(itemValue) => setProfile({ ...profile, playStyle: itemValue })}
                style={{ color: 'white' }}
                dropdownIconColor="white"
              >
                {PLAY_STYLES.map((style) => (
                  <Picker.Item key={style} label={style} value={style} />
                ))}
              </Picker>
            </View>
          </View>

          <View>
            <Text className="text-gray-400 mb-1">Game Difficulty</Text>
            <View className="bg-[#2a2a4a] rounded-lg border border-[#3a3a5a]">
              <Picker
                selectedValue={profile.difficulty}
                onValueChange={(itemValue) => setProfile({ ...profile, difficulty: itemValue })}
                style={{ color: 'white' }}
                dropdownIconColor="white"
              >
                {DIFFICULTY_LEVELS.map((level) => (
                  <Picker.Item key={level} label={level} value={level} />
                ))}
              </Picker>
            </View>
          </View>

          <TouchableOpacity
            className="bg-[#9333ea] p-4 rounded-lg mt-6"
            onPress={handleSubmit}
            disabled={isLoading}
          >
            <Text className="text-white text-center font-bold text-lg">Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {isLoading && (
        <View className="absolute inset-0 bg-black/50 justify-center items-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-white mt-2">Setting up your profile...</Text>
        </View>
      )}
    </View>
  );
};

export default ProfileSetup;
