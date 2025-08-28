import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useGame } from '../../context/GameContext';
import { useDatabase } from '../../context/DatabaseContext';

const Finances = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { gameState } = useGame();
  const { getDataPack } = useDatabase();

  const [view, setView] = useState('overview');
  const [timeRange, setTimeRange] = useState('month');

  const dataPack = getDataPack();
  const club = dataPack?.clubs.find(c => c.id === gameState.selectedClub);

  // Sample financial data
  const finances = {
    balance: 125000000,
    budget: 150000000,
    wageBill: 8500000,
    revenue: {
      matchday: 12000000,
      sponsorship: 3000000,
      commercial: 1500000,
      broadcasting: 2000000,
      other: 500000
    },
    expenses: {
      wages: 8500000,
      transfers: 25000000,
      staff: 1500000,
      facilities: 2000000,
      marketing: 1000000,
      other: 500000
    },
    cashFlow: {
      month: {
        income: 18000000,
        expenses: 37000000,
        net: -19000000
      },
      quarter: {
        income: 72000000,
        expenses: 148000000,
        net: -76000000
      },
      year: {
        income: 288000000,
        expenses: 472000000,
        net: -184000000
      }
    },
    debt: 50000000,
    interestRate: 5.5,
    monthlyInterest: 2750000,
    loanRepayment: 10000000,
    nextPayment: '2025-08-01',
    profitLoss: {
      operating: 1000000,
      tax: 300000,
      net: 700000
    }
  };

  const currentCashFlow = finances.cashFlow[timeRange];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t('navigation.finances')}
        </h1>
        <p className="text-gray-300">{t('game.finances.description')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <button
          onClick={() => setView('overview')}
          className={`glass-button py-2 px-4 ${view === 'overview' ? 'bg-purple-600' : ''}`}
        >
          {t('game.finances.overview')}
        </button>
        <button
          onClick={() => setView('revenue')}
          className={`glass-button py-2 px-4 ${view === 'revenue' ? 'bg-purple-600' : ''}`}
        >
          {t('game.finances.revenue')}
        </button>
        <button
          onClick={() => setView('expenses')}
          className={`glass-button py-2 px-4 ${view === 'expenses' ? 'bg-purple-600' : ''}`}
        >
          {t('game.finances.expenses')}
        </button>
        <button
          onClick={() => setView('debt')}
          className={`glass-button py-2 px-4 ${view === 'debt' ? 'bg-purple-600' : ''}`}
        >
          {t('game.finances.debt')}
        </button>
        <button
          onClick={() => setView('profitLoss')}
          className={`glass-button py-2 px-4 ${view === 'profitLoss' ? 'bg-purple-600' : ''}`}
        >
          {t('game.finances.profitLoss')}
        </button>
      </motion.div>

      {view === 'overview' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="glass-panel p-6">
              <h3 className="text-gray-400 mb-2">{t('game.finances.balance')}</h3>
              <div className="text-white text-3xl font-bold">£{finances.balance.toLocaleString()}</div>
            </div>
            <div className="glass-panel p-6">
              <h3 className="text-gray-400 mb-2">{t('game.finances.budget')}</h3>
              <div className="text-white text-3xl font-bold">£{finances.budget.toLocaleString()}</div>
            </div>
            <div className="glass-panel p-6">
              <h3 className="text-gray-400 mb-2">{t('game.finances.wageBill')}</h3>
              <div className="text-white text-3xl font-bold">£{finances.wageBill.toLocaleString()}/wk</div>
            </div>
            <div className="glass-panel p-6">
              <h3 className="text-gray-400 mb-2">{t('game.finances.cashFlow')}</h3>
              <div className={`text-3xl font-bold ${currentCashFlow.net >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                £{currentCashFlow.net.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-white">
                {t('game.finances.cashFlow')} ({t(`game.finances.${timeRange}`)})
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setTimeRange('month')}
                  className={`glass-button py-1 px-3 ${timeRange === 'month' ? 'bg-purple-600' : ''}`}
                >
                  {t('game.finances.month')}
                </button>
                <button
                  onClick={() => setTimeRange('quarter')}
                  className={`glass-button py-1 px-3 ${timeRange === 'quarter' ? 'bg-purple-600' : ''}`}
                >
                  {t('game.finances.quarter')}
                </button>
                <button
                  onClick={() => setTimeRange('year')}
                  className={`glass-button py-1 px-3 ${timeRange === 'year' ? 'bg-purple-600' : ''}`}
                >
                  {t('game.finances.year')}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h3 className="text-gray-400 mb-1">{t('game.finances.income')}</h3>
                <div className="text-white text-2xl font-bold">£{currentCashFlow.income.toLocaleString()}</div>
              </div>
              <div>
                <h3 className="text-gray-400 mb-1">{t('game.finances.expenses')}</h3>
                <div className="text-white text-2xl font-bold">£{currentCashFlow.expenses.toLocaleString()}</div>
              </div>
              <div>
                <h3 className="text-gray-400 mb-1">{t('game.finances.netCashFlow')}</h3>
                <div className={`text-2xl font-bold ${currentCashFlow.net >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  £{currentCashFlow.net.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t('game.finances.financialSummary')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-gray-400 mb-2">{t('game.finances.revenue')}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">{t('game.finances.matchday')}</span>
                    <span className="text-white">£{finances.revenue.matchday.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">{t('game.finances.sponsorship')}</span>
                    <span className="text-white">£{finances.revenue.sponsorship.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">{t('game.finances.commercial')}</span>
                    <span className="text-white">£{finances.revenue.commercial.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">{t('game.finances.broadcasting')}</span>
                    <span className="text-white">£{finances.revenue.broadcasting.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">{t('game.finances.other')}</span>
                    <span className="text-white">£{finances.revenue.other.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-700 pt
