import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { GameProvider } from './context/GameContext'
import { DatabaseProvider } from './context/DatabaseContext'
import { SyncProvider } from './context/SyncContext'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nextProvider i18n={i18n}>
      <DatabaseProvider>
        <SyncProvider>
          <GameProvider>
            <App />
          </GameProvider>
        </SyncProvider>
      </DatabaseProvider>
    </I18nextProvider>
  </React.StrictMode>
)
