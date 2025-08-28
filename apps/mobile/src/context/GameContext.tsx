import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { DataPackSchema, DIFFICULTY_LEVELS, DEFAULT_START_DATE, PLAY_STYLES, FORMATIONS, MENTALITIES, PRESSING_INTENSITIES } from '@proleague/shared';
import { useDatabase } from './DatabaseContext';
import { useSync } from './SyncContext';
import { Alert } from 'react-native';

type GameState = {
  flow: 'singleplayer' | 'multiplayer' | null;
  currentStep: number;
  managerProfile: {
    name: string;
    nationality: string;
    playStyle: typeof PLAY_STYLES[number];
    difficulty: typeof DIFFICULTY_LEVELS[number];
  } | null;
  selectedDataPack: z.infer<typeof DataPackSchema> | null;
  selectedClub: string | null;
  universeStartDate: string;
  roomId: string | null;
  universeId: string | null;
  tactics: {
    formation: typeof FORMATIONS[number]['name'];
    mentality: typeof MENTALITIES[number];
    pressingIntensity: typeof PRESSING_INTENSITIES[number];
    playerPositions: Record<string, { x: number; y: number }>;
  };
  currentFixture: string | null;
  currentTraining: string | null;
  currentTransfer: string | null;
  currentScoutReport: string | null;
};

type GameContextType = {
  gameState: GameState;
  startNewGame: (flow: 'singleplayer' | 'multiplayer') => void;
  selectDataPack: (dataPack: z.infer<typeof DataPackSchema>) => Promise<void>;
  setManagerProfile: (profile: GameState['managerProfile']) => void;
  selectClub: (clubId: string) => void;
  advanceUniverse: (days: number) => Promise<void>;
  joinRoom: (roomId: string) => Promise<void>;
  createRoom: () => Promise<void>;
  setRoomId: (roomId: string) => void;
  setUniverseId: (universeId: string) => void;
  updateTactics: (tactics: Partial<GameState['tactics']>) => void;
  setCurrentFixture: (fixtureId: string | null) => void;
  setCurrentTraining: (trainingId: string | null) => void;
  setCurrentTransfer: (transferId: string | null) => void;
  setCurrentScoutReport: (reportId: string | null) => void;
  isLoading: boolean;
  error: string | null;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = useState<GameState>({
    flow: null,
    currentStep: 0,
    managerProfile: null,
    selectedDataPack: null,
    selectedClub: null,
    universeStartDate: DEFAULT_START_DATE,
    roomId: null,
    universeId: null,
    tactics: {
      formation: FORMATIONS[0].name,
      mentality: MENTALITIES[1], // balanced
      pressingIntensity: PRESSING_INTENSITIES[1], // medium
      playerPositions: {},
    },
    currentFixture: null,
    currentTraining: null,
    currentTransfer: null,
    currentScoutReport: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation();
  const { loadDataPack, saveGameState, loadGameState } = useDatabase();
  const { syncGameState, queueOfflineAction } = useSync();

  // Load saved game state on app start
  useEffect(() => {
    const loadSavedState = async () => {
      try {
        const savedState = await loadGameState();
        if (savedState) {
          setGameState(savedState);
          if (savedState.flow === 'singleplayer' && savedState.selectedClub) {
            navigation.navigate('Dashboard');
          } else if (savedState.flow === 'multiplayer' && savedState.roomId) {
            navigation.navigate('MultiplayerLobby');
          }
        }
      } catch (err) {
        console.error('Failed to load saved state:', err);
      }
    };
    loadSavedState();
  }, []);

  const startNewGame = useCallback((flow: 'singleplayer' | 'multiplayer') => {
    setIsLoading(true);
    setError(null);

    try {
      const newState: GameState = {
        flow,
        currentStep: 0,
        managerProfile: null,
        selectedDataPack: null,
        selectedClub: null,
        universeStartDate: DEFAULT_START_DATE,
        roomId: null,
        universeId: null,
        tactics: {
          formation: FORMATIONS[0].name,
          mentality: MENTALITIES[1], // balanced
          pressingIntensity: PRESSING_INTENSITIES[1], // medium
          playerPositions: {},
        },
        currentFixture: null,
        currentTraining: null,
        currentTransfer: null,
        currentScoutReport: null,
      };

      setGameState(newState);
      saveGameState(newState);

      if (flow === 'singleplayer') {
        navigation.navigate('DataPackSelect');
      } else {
        navigation.navigate('MultiplayerSetup');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectDataPack = useCallback(async (dataPack: z.infer<typeof DataPackSchema>) => {
    setIsLoading(true);
    setError(null);

    try {
      await loadDataPack(dataPack);
      const newState = {
        ...gameState,
        selectedDataPack: dataPack,
        currentStep: 1,
      };

      setGameState(newState);
      saveGameState(newState);
      navigation.navigate('ProfileSetup');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const setManagerProfile = useCallback((profile: GameState['managerProfile']) => {
    setIsLoading(true);
    setError(null);

    try {
      const newState = {
        ...gameState,
        managerProfile: profile,
        currentStep: 2,
      };

      setGameState(newState);
      saveGameState(newState);
      navigation.navigate('LeagueSelect');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const selectClub = useCallback((clubId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const newState = {
        ...gameState,
        selectedClub: clubId,
        currentStep: 3,
      };

      setGameState(newState);
      saveGameState(newState);
      navigation.navigate('UniverseSetup');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const advanceUniverse = useCallback(async (days: number) => {
    setIsLoading(true);
    setError(null);

    try {
      // Calculate new date
      const currentDate = new Date(gameState.universeStartDate);
      currentDate.setDate(currentDate.getDate() + days);

      const newState = {
        ...gameState,
        universeStartDate: currentDate.toISOString(),
      };

      setGameState(newState);

      if (gameState.flow === 'multiplayer' && gameState.roomId) {
        // For multiplayer, we'll handle this via Socket.IO
        queueOfflineAction({
          type: 'advance_calendar',
          roomId: gameState.roomId,
          days,
        });
      } else {
        // For singleplayer, sync immediately
        await syncGameState(newState);
      }

      navigation.navigate('Dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const joinRoom = useCallback(async (roomId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const newState = {
        ...gameState,
        flow: 'multiplayer',
        roomId,
        currentStep: 0,
      };

      setGameState(newState);
      saveGameState(newState);
      navigation.navigate('MultiplayerLobby');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const createRoom = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Generate a random room ID
      const newRoomId = Math.random().toString(36).substring(2, 8);

      const newState = {
        ...gameState,
        flow: 'multiplayer',
        roomId: newRoomId,
        currentStep: 0,
      };

      setGameState(newState);
      saveGameState(newState);
      navigation.navigate('MultiplayerLobby');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [gameState]);

  const setRoomId = useCallback((roomId: string) => {
    setGameState(prev => ({
      ...prev,
      roomId,
    }));
  }, []);

  const setUniverseId = useCallback((universeId: string) => {
    setGameState(prev => ({
      ...prev,
      universeId,
    }));
  }, []);

  const updateTactics = useCallback((tactics: Partial<GameState['tactics']>) => {
    setGameState(prev => ({
      ...prev,
      tactics: {
        ...prev.tactics,
        ...tactics,
      },
    }));
  }, []);

  const setCurrentFixture = useCallback((fixtureId: string | null) => {
    setGameState(prev => ({
      ...prev,
      currentFixture: fixtureId,
    }));
  }, []);

  const setCurrentTraining = useCallback((trainingId: string | null) => {
    setGameState(prev => ({
      ...prev,
      currentTraining: trainingId,
    }));
  }, []);

  const setCurrentTransfer = useCallback((transferId: string | null) => {
    setGameState(prev => ({
      ...prev,
      currentTransfer: transferId,
    }));
  }, []);

  const setCurrentScoutReport = useCallback((reportId: string | null) => {
    setGameState(prev => ({
      ...prev,
      currentScoutReport: reportId,
    }));
  }, []);

  return (
    <GameContext.Provider
      value={{
        gameState,
        startNewGame,
        selectDataPack,
        setManagerProfile,
        selectClub,
        advanceUniverse,
        joinRoom,
        createRoom,
        setRoomId,
        setUniverseId,
        updateTactics,
        setCurrentFixture,
        setCurrentTraining,
        setCurrentTransfer,
        setCurrentScoutReport,
        isLoading,
        error,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
