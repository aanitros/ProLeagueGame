import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from './components/ui/LoadingScreen'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { useGame } from './context/GameContext'
import { useDatabase } from './context/DatabaseContext'
import { useSync } from './context/SyncContext'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'

// Core Layouts
const MainLayout = lazy(() => import('./layouts/MainLayout'))
const AuthLayout = lazy(() => import('./layouts/AuthLayout'))
const GameLayout = lazy(() => import('./layouts/GameLayout'))

// Auth Pages
const StartScreen = lazy(() => import('./pages/StartScreen'))
const DataPackSelect = lazy(() => import('./pages/DataPackSelect'))
const ProfileSetup = lazy(() => import('./pages/ProfileSetup'))
const LeagueSelect = lazy(() => import('./pages/LeagueSelect'))
const ClubSelect = lazy(() => import('./pages/ClubSelect'))
const UniverseSetup = lazy(() => import('./pages/UniverseSetup'))

// Game Pages
const Dashboard = lazy(() => import('./pages/game/Dashboard'))
const Squad = lazy(() => import('./pages/game/Squad'))
const Tactics = lazy(() => import('./pages/game/Tactics'))
const Fixtures = lazy(() => import('./pages/game/Fixtures'))
const Transfers = lazy(() => import('./pages/game/Transfers'))
const Training = lazy(() => import('./pages/game/Training'))
const Scouts = lazy(() => import('./pages/game/Scouts'))
const Finances = lazy(() => import('./pages/game/Finances'))
const ClubVision = lazy(() => import('./pages/game/ClubVision'))

// Multiplayer Pages
const Lobby = lazy(() => import('./pages/multiplayer/Lobby'))
const MultiplayerSetup = lazy(() => import('./pages/multiplayer/MultiplayerSetup'))
const GameHost = lazy(() => import('./pages/multiplayer/GameHost'))
const ClubSelection = lazy(() => import('./pages/multiplayer/ClubSelection'))
const SyncReview = lazy(() => import('./pages/multiplayer/SyncReview'))

// Admin Pages
const DataPackManager = lazy(() => import('./pages/admin/DataPackManager'))
const DatabaseViewer = lazy(() => import('./pages/admin/DatabaseViewer'))
const ConflictResolver = lazy(() => import('./pages/admin/ConflictResolver'))

function App() {
  const { initializeGame } = useGame()
  const { initializeDB } = useDatabase()
  const { initializeSync } = useSync()
  const location = useLocation()

  useEffect(() => {
    const initApp = async () => {
      await initializeDB()
      await initializeSync()
      await initializeGame()
    }
    initApp()
  }, [])

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingScreen />}>
        <I18nextProvider i18n={i18n}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              {/* Auth Flow */}
              <Route element={<AuthLayout />}>
                <Route path="/" element={<StartScreen />} />
                <Route path="/data-pack" element={<DataPackSelect />} />
                <Route path="/profile" element={<ProfileSetup />} />
                <Route path="/league" element={<LeagueSelect />} />
                <Route path="/club" element={<ClubSelect />} />
                <Route path="/universe" element={<UniverseSetup />} />
              </Route>

              {/* Game Flow */}
              <Route element={<GameLayout />}>
                <Route path="/game" element={<Dashboard />} />
                <Route path="/game/squad" element={<Squad />} />
                <Route path="/game/tactics" element={<Tactics />} />
                <Route path="/game/fixtures" element={<Fixtures />} />
                <Route path="/game/transfers" element={<Transfers />} />
                <Route path="/game/training" element={<Training />} />
                <Route path="/game/scouts" element={<Scouts />} />
                <Route path="/game/finances" element={<Finances />} />
                <Route path="/game/vision" element={<ClubVision />} />
              </Route>

              {/* Multiplayer Flow */}
              <Route element={<MainLayout />}>
                <Route path="/multiplayer" element={<MultiplayerSetup />} />
                <Route path="/multiplayer/host" element={<GameHost />} />
                <Route path="/multiplayer/lobby" element={<Lobby />} />
                <Route path="/multiplayer/clubs" element={<ClubSelection />} />
                <Route path="/multiplayer/sync" element={<SyncReview />} />
              </Route>

              {/* Admin Flow */}
              <Route element={<MainLayout />}>
                <Route path="/admin/data-packs" element={<DataPackManager />} />
                <Route path="/admin/database" element={<DatabaseViewer />} />
                <Route path="/admin/conflicts" element={<ConflictResolver />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<StartScreen />} />
            </Routes>
          </AnimatePresence>
        </I18nextProvider>
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
