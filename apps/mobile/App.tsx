import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TamaguiProvider } from 'tamagui';
import config from './tamagui.config';
import Navigation from './src/navigation';
import { GameProvider } from './src/context/GameContext';
import { DatabaseProvider } from './src/context/DatabaseContext';
import { SyncProvider } from './src/context/SyncContext';

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <GameProvider>
            <DatabaseProvider>
              <SyncProvider>
                <Navigation />
                <StatusBar style="light" />
              </SyncProvider>
            </DatabaseProvider>
          </GameProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </TamaguiProvider>
  );
}
