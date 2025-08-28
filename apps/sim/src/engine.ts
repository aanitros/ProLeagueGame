import { FixtureSchema, PlayerSchema, MATCH_EVENT_TYPES } from '@proleague/shared';
import seedrandom from 'seedrandom';

type MatchEvent = {
  minute: number;
  type: keyof typeof MATCH_EVENT_TYPES;
  team: 'home' | 'away';
  playerId?: string;
  details?: any;
};

export class MatchEngine {
  private rng: seedrandom.prng;
  private events: MatchEvent[] = [];
  private homeTeamStrength: number = 0;
  private awayTeamStrength: number = 0;

  constructor(private seed: string) {
    this.rng = seedrandom(seed);
  }

  simulate(fixture: z.infer<typeof FixtureSchema>): MatchEvent[] {
    // Calculate team strengths
    this.calculateTeamStrengths(fixture);

    // Simulate 90 minutes + stoppage
    for (let minute = 1; minute <= 97; minute++) {
      const chance = this.rng();

      // Goal chance (weighted by team strength)
      if (chance < 0.05 * (this.homeTeamStrength / this.awayTeamStrength)) {
        this.events.push({
          minute,
          type: MATCH_EVENT_TYPES.GOAL,
          team: 'home',
          playerId: this.pickRandomPlayer(fixture.homeTeam.players, 'FW'),
        });
      } else if (chance < 0.05 * (this.awayTeamStrength / this.homeTeamStrength)) {
        this.events.push({
          minute,
          type: MATCH_EVENT_TYPES.GOAL,
          team: 'away',
          playerId: this.pickRandomPlayer(fixture.awayTeam.players, 'FW'),
        });
      }

      // Shot chance
      if (chance < 0.1) {
        const team = this.rng() > 0.5 ? 'home' : 'away';
        this.events.push({
          minute,
          type: MATCH_EVENT_TYPES.SHOT,
          team,
          playerId: this.pickRandomPlayer(
            team === 'home' ? fixture.homeTeam.players : fixture.awayTeam.players,
            'FW'
          ),
          details: {
            onTarget: this.rng() > 0.3,
            distance: Math.floor(this.rng() * 30) + 5
          }
        });
      }

      // Random events (cards, injuries, subs)
      if (chance < 0.01) {
        const eventType = this.rng() > 0.5 ? MATCH_EVENT_TYPES.CARD : MATCH_EVENT_TYPES.INJURY;
        const team = this.rng() > 0.5 ? 'home' : 'away';

        this.events.push({
          minute,
          type: eventType,
          team,
          playerId: this.pickRandomPlayer(
            team === 'home' ? fixture.homeTeam.players : fixture.awayTeam.players
          ),
          details: eventType === MATCH_EVENT_TYPES.CARD ? {
            color: this.rng() > 0.8 ? 'red' : 'yellow'
          } : {
            severity: this.rng() > 0.7 ? 'serious' : 'minor'
          }
        });
      }

      // Substitution chance (after 60 minutes)
      if (minute > 60 && chance < 0.02) {
        const team = this.rng() > 0.5 ? 'home' : 'away';
        this.events.push({
          minute,
          type: MATCH_EVENT_TYPES.SUBSTITUTION,
          team,
          playerId: this.pickRandomPlayer(
            team === 'home' ? fixture.homeTeam.players : fixture.awayTeam.players
          ),
          details: {
            playerOut: this.pickRandomPlayer(
              team === 'home' ? fixture.homeTeam.players : fixture.awayTeam.players
            ),
            position: this.rng() > 0.5 ? 'MF' : 'DF'
          }
        });
      }

      // Possession change
      if (chance < 0.05) {
        this.events.push({
          minute,
          type: MATCH_EVENT_TYPES.POSSESSION,
          team: this.rng() > 0.5 ? 'home' : 'away',
          details: {
            percentage: Math.floor(this.rng() * 100)
          }
        });
      }
    }

    return this.events;
  }

  private calculateTeamStrengths(fixture: z.infer<typeof FixtureSchema>): void {
    // Calculate average player ratings
    const homeAvg = this.calculateAverageRating(fixture.homeTeam.players);
    const awayAvg = this.calculateAverageRating(fixture.awayTeam.players);

    // Adjust for home advantage
    this.homeTeamStrength = homeAvg * 1.1;
    this.awayTeamStrength = awayAvg;

    // Normalize to 0-1 range
    const total = this.homeTeamStrength + this.awayTeamStrength;
    this.homeTeamStrength /= total;
    this.awayTeamStrength /= total;
  }

  private calculateAverageRating(players: z.infer<typeof PlayerSchema>[]): number {
    if (players.length === 0) return 0;

    const total = players.reduce((sum, player) => {
      // Calculate overall rating (simplified)
      const overall = Object.values(player.attributes).reduce((a, b) => a + b, 0) /
                      Object.keys(player.attributes).length;
      return sum + overall;
    }, 0);

    return total / players.length;
  }

  private pickRandomPlayer(players: z.infer<typeof PlayerSchema>[], position?: string): string {
    if (players.length === 0) return '';

    const filteredPlayers = position
      ? players.filter(p => p.position === position)
      : players;

    if (filteredPlayers.length === 0) {
      return players[Math.floor(this.rng() * players.length)].id;
    }

    return filteredPlayers[Math.floor(this.rng() * filteredPlayers.length)].id;
  }
}
