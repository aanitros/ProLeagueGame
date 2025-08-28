import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { DISCLAIMER_TEXT } from '@proleague/shared';

const DisclaimerModal = ({ visible, onAccept, onCancel }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className="flex-1 bg-black/80 justify-center p-4">
        <View className="bg-[#2a2a4a] p-6 rounded-lg">
          <Text className="text-white text-lg font-bold mb-4">Important Disclaimer</Text>
          <Text className="text-gray-300 mb-4">{DISCLAIMER_TEXT}</Text>
          <View className="flex-row justify-end space-x-3">
            <TouchableOpacity
              className="px-4 py-2 bg-gray-600 rounded"
              onPress={onCancel}
            >
              <Text className="text-white">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="px-4 py-2 bg-[#9333ea] rounded"
              onPress={onAccept}
            >
              <Text className="text-white">Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DisclaimerModal;
