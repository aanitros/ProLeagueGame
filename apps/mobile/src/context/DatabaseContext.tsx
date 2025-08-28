import React, { createContext, useContext, useEffect, useState } from 'react';
import { MMKV } from 'react-native-mmkv';
import { DataPackSchema } from '@proleague/shared';

export const storage = new MMKV();

type DatabaseContextType = {
  loadDataPack: (dataPack: z.infer<typeof DataPackSchema>) => Promise<void>;
  getDataPack: () => z.infer<typeof DataPackSchema> | null;
  saveGameState: (state: any) => Promise<void>;
  loadGameState: () => Promise<any>;
  clearDatabase: () => void;
  isLoading: boolean;
  error: string | null;
};

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDataPack = async (dataPack: z.infer<typeof DataPackSchema>) => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate data pack
      DataPackSchema.parse(dataPack);

      // Save to storage
      storage.set('dataPack', JSON.stringify(dataPack));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getDataPack = (): z.infer<typeof DataPackSchema> | null => {
    try {
      const data = storage.getString('dataPack');
      return data ? JSON.parse(data) : null;
    } catch (err) {
      console.error('Error getting data pack:', err);
      return null;
    }
  };

  const saveGameState = async (state: any) => {
    setIsLoading(true);
    setError(null);

    try {
      // Save game state to storage
      storage.set('gameState', JSON.stringify(state));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loadGameState = async (): Promise<any> => {
    setIsLoading(true);
    setError(null);

    try {
      const data = storage.getString('gameState');
      return data ? JSON.parse(data) : null;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearDatabase = () => {
    try {
      storage.clearAll();
    } catch (err) {
      console.error('Error clearing database:', err);
    }
  };

  return (
    <DatabaseContext.Provider
      value={{
        loadDataPack,
        getDataPack,
        saveGameState,
        loadGameState,
        clearDatabase,
        isLoading,
        error,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
