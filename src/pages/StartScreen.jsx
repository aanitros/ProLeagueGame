import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const StartScreen = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          {t('app.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          {t('app.subtitle')}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-md space-y-4"
      >
        <Link
          to="/data-pack"
          className="block w-full glass-button py-4 text-lg font-semibold hover:bg-opacity-20 transition-all"
        >
          {t('buttons.newGame')}
        </Link>

        <Link
          to="/load"
          className="block w-full glass-button py-4 text-lg font-semibold hover:bg-opacity-20 transition-all"
        >
          {t('buttons.loadGame')}
        </Link>

        <Link
          to="/multiplayer"
          className="block w-full glass-button py-4 text-lg font-semibold hover:bg-opacity-20 transition-all"
        >
          {t('navigation.multiplayer')}
        </Link>

        <Link
          to="/settings"
          className="block w-full glass-button py-4 text-lg font-semibold hover:bg-opacity-20 transition-all"
        >
          {t('navigation.settings')}
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-8 text-gray-400 text-sm"
      >
        <p>© {new Date().getFullYear()} ProLeague Studios</p>
      </motion.div>
    </div>
  );
};

export default StartScreen;
