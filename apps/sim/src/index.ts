import { MatchEngine } from './engine';
import { FixtureSchema } from '@proleague/shared';
import { z } from 'zod';

// Sample fixture data for testing
const sampleFixture: z.infer<typeof FixtureSchema> = {
  id: 'fixture-1',
  home: 'club-uuid-1',
  away: 'club-uuid-2',
  date: '2025-07-01T15:00:00Z',
  homeTeam: {
    id: 'club-uuid-1',
    name: 'Chelsea',
    players: [
      {
        id: 'player-1',
        name: 'Kai Havertz',
        position: 'MF',
        attributes: { overall: 18, pace: 15, shooting: 17, passing: 18, dribbling: 16, defending: 15, physical: 16 },
        contract: { salary: 15000000, expires: '2026-06-30' },
        condition: 90,
        morale: 85
      },
      // Add more players...
    ]
  },
  awayTeam: {
    id: 'club-uuid-2',
    name: 'Arsenal',
    players: [
      {
        id: 'player-2',
        name: 'Bukayo Saka',
        position: 'FW',
        attributes: { overall: 19, pace: 18, shooting: 17, passing: 16, dribbling: 18, defending: 14, physical: 15 },
        contract: { salary: 12000000, expires: '2026-06-30' },
        condition: 88,
        morale: 87
      },
      // Add more players...
    ]
  }
};

const engine = new MatchEngine('test-seed-123');
const events = engine.simulate(sampleFixture);

console.log('Match Events:', events);
