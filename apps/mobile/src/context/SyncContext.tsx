import React, { createContext, useContext, useState, useEffect } from 'react';
import { useDatabase } from './DatabaseContext';
import { useGame } from './GameContext';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { io } from 'socket.io-client';

type SyncContextType = {
  syncGameState: (state: any) => Promise<void>;
  queueOfflineAction: (action: any) => void;
  processSyncQueue: () => Promise<void>;
  hasUnsyncedChanges: boolean;
  lastSync: Date | null;
  isSyncing: boolean;
  connectSocket: (roomId: string) => void;
  disconnectSocket: () => void;
  socket: any;
};

const SyncContext = createContext<SyncContextType | undefined>(undefined);

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const { saveGameState, loadGameState } = useDatabase();
  const { gameState } = useGame();
  const navigation = useNavigation();

  const [hasUnsyncedChanges, setHasUnsyncedChanges] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState<any[]>([]);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [socket, setSocket] = useState<any>(null);

  // Check for unsynced changes on app start
  useEffect(() => {
    const checkUnsyncedChanges = async () => {
      const savedState = await loadGameState();
      if (savedState && savedState.offlineQueue?.length > 0) {
        setHasUnsyncedChanges(true);
        setOfflineQueue(savedState.offlineQueue);
      }
    };
    checkUnsyncedChanges();
  }, []);

  const connectSocket = (roomId: string) => {
    if (socket) {
      socket.disconnect();
    }

    const newSocket = io('http://localhost:3000', {
      transports: ['websocket'],
      reconnectionAttempts: 5,
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      newSocket.emit('join_room', roomId);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    newSocket.on('error', (error) => {
      console.error('Socket error:', error);
      Alert.alert('Connection Error', error);
    });

    // Set up event listeners for sync operations
    newSocket.on('sync_state', (state) => {
      // Handle state sync from server
      console.log('Received state sync:', state);
    });

    newSocket.on('process_queue', (actions) => {
      // Handle queue processing from server
      console.log('Received queue processing:', actions);
    });

    newSocket.on('conflict_detected', (conflict) => {
      // Handle conflict detection
      console.log('Conflict detected:', conflict);
      setConflicts(prev => [...prev, conflict]);
      navigation.navigate('SyncConflictResolver');
    });

    setSocket(newSocket);
  };

  const disconnectSocket = () => {
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }
  };

  const syncGameState = async (state: any) => {
    setIsSyncing(true);

    try {
      // For multiplayer, we'll handle sync via Socket.IO
      if (gameState.flow === 'multiplayer' && socket) {
        socket.emit('sync_state', state);
        return;
      }

      // For singleplayer, save locally
      await saveGameState(state);
      setLastSync(new Date());
      setHasUnsyncedChanges(false);
      setOfflineQueue([]);
    } catch (error) {
      console.error('Sync error:', error);
      Alert.alert('Sync Failed', error.message);
      setHasUnsyncedChanges(true);
      throw error;
    } finally {
      setIsSyncing(false);
    }
  };

  const queueOfflineAction = (action: any) => {
    setOfflineQueue(prev => [...prev, action]);
    setHasUnsyncedChanges(true);
    saveGameState({ ...gameState, offlineQueue: [...offlineQueue, action] });
  };

  const processSyncQueue = async () => {
    if (offlineQueue.length === 0) return;

    setIsSyncing(true);

    try {
      // For multiplayer, send actions via Socket.IO
      if (gameState.flow === 'multiplayer' && socket) {
        socket.emit('process_queue', offlineQueue);
        setOfflineQueue([]);
        setHasUnsyncedChanges(false);
        setLastSync(new Date());
        return;
      }

      // For singleplayer, process locally
      for (const action of offlineQueue) {
        // Apply action to game state
        // This would be more sophisticated in a real app
        console.log('Processing action:', action);
      }

      await saveGameState({ ...gameState, offlineQueue: [] });
      setOfflineQueue([]);
      setHasUnsyncedChanges(false);
      setLastSync(new Date());
    } catch (error) {
      console.error('Sync error:', error);
      Alert.alert('Sync Failed', error.message);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <SyncContext.Provider
      value={{
        syncGameState,
        queueOfflineAction,
        processSyncQueue,
        hasUnsyncedChanges,
        lastSync,
        isSyncing,
        connectSocket,
        disconnectSocket,
        socket,
      }}
    >
      {children}
    </SyncContext.Provider>
  );
}

export function useSync() {
  const context = useContext(SyncContext);
  if (!context) {
    throw new Error('useSync must be used within a SyncProvider');
  }
  return context;
}
