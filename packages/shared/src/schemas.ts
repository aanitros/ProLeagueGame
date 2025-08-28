import { z } from "zod";

// --- Core Entities ---
export const PlayerSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(50),
  age: z.number().int().min(16).max(45),
  position: z.enum(["GK", "DF", "MF", "FW"]),
  attributes: z.record(z.number().int().min(1).max(20)),
  contract: z.object({
    salary: z.number().positive(),
    expires: z.string().datetime(),
    loanedOut: z.boolean().optional(),
  }),
  condition: z.number().int().min(0).max(100),
  morale: z.number().int().min(0).max(100),
  value: z.number().positive().optional(),
  nationalTeam: z.string().optional(),
  injury: z.object({
    type: z.string().optional(),
    severity: z.number().int().min(0).max(100).optional(),
    recoveryTime: z.number().int().min(0).optional(),
  }).optional(),
  fitness: z.object({
    stamina: z.number().int().min(0).max(100),
    fatigue: z.number().int().min(0).max(100),
  }).optional(),
  role: z.string().optional(),
});

export const ClubSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(3).max(50),
  country: z.string().min(2).max(50),
  players: z.array(PlayerSchema).min(23),
  staff: z.array(z.any()), // StaffSchema
  finances: z.object({
    balance: z.number().nonnegative(),
    budget: z.number().nonnegative(),
    wageBill: z.number().nonnegative(),
    revenue: z.number().nonnegative(),
    expenses: z.number().nonnegative(),
  }),
  competitionId: z.string().uuid().optional(),
  stadium: z.object({
    name: z.string().min(3).max(50),
    capacity: z.number().int().positive(),
    condition: z.number().int().min(0).max(100),
  }),
  reputation: z.number().int().min(0).max(100),
  tactics: z.object({
    formation: z.string(),
    mentality: z.string(),
    pressingIntensity: z.string(),
    playerPositions: z.record(z.object({
      x: z.number(),
      y: z.number(),
    })),
  }).optional(),
});

export const FixtureSchema = z.object({
  id: z.string().uuid(),
  home: z.string().uuid(),
  away: z.string().uuid(),
  date: z.string().datetime(),
  score: z.tuple([z.number().nonnegative(), z.number().nonnegative()]).optional(),
  status: z.enum(["scheduled", "in-progress", "completed"]).default("scheduled"),
  competitionId: z.string().uuid(),
  homeTeam: ClubSchema.optional(),
  awayTeam: ClubSchema.optional(),
  attendance: z.number().int().nonnegative().optional(),
  referee: z.string().optional(),
  weather: z.object({
    condition: z.string().optional(),
    temperature: z.number().optional(),
    windSpeed: z.number().optional(),
  }).optional(),
  events: z.array(z.object({
    minute: z.number().int().min(0).max(90),
    type: z.string(),
    team: z.enum(["home", "away"]),
    playerId: z.string().uuid().optional(),
    details: z.any().optional(),
  })).optional(),
});

// --- Data Pack Validation ---
export const DataPackSchema = z.object({
  metadata: z.object({
    name: z.string().min(3).max(50),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    season: z.string().regex(/^\d{4}\/\d{2}$/),
    licensed: z.boolean(),
    disclaimer: z.string().optional(),
  }),
  clubs: z.array(ClubSchema).min(20),
  competitions: z.array(z.object({
    id: z.string().uuid(),
    name: z.string().min(3).max(50),
    country: z.string().min(2).max(50),
    type: z.enum(["league", "cup", "playoff", "international"]),
    tier: z.number().int().min(1).max(4),
    clubs: z.array(z.string().uuid()),
  })).min(1),
  nationalTeams: z.array(z.object({
    id: z.string().uuid(),
    name: z.string().min(3).max(50),
    country: z.string().min(2).max(50),
    players: z.array(z.string().uuid()),
  })).optional(),
});
