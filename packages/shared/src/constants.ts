export const DIFFICULTY_LEVELS = ["Amateur", "Semi-Pro", "Professional", "World Class", "Legendary"] as const;
export const PLAY_STYLES = ["Tiki-Taka", "Gegenpress", "Park the Bus", "Route One", "Total Football"] as const;
export const DEFAULT_START_DATE = "2025-07-01";
export const MIN_PLAYERS_PER_CLUB = 23;
export const DISCLAIMER_TEXT = `These Data Packs listed are created and distributed by our dedicated fan community, not affiliated with or endorsed by ProLeague Studios. Its content can modify logos and names of competitions, clubs, players, trophies, adboards and stadiums. ProLeague Studios does not claim ownership, review, or control over the content of these packs and expressly disclaim any responsibility or liability for any potential copyright or trademark infringement contained within these packs.`;

export const POSITIONS = {
  GK: "Goalkeeper",
  DF: "Defender",
  MF: "Midfielder",
  FW: "Forward",
} as const;

export const MATCH_EVENT_TYPES = {
  GOAL: "goal",
  SHOT: "shot",
  CARD: "card",
  SUBSTITUTION: "substitution",
  INJURY: "injury",
  POSSESSION: "possession",
  CORNER: "corner",
  FREE_KICK: "free_kick",
  PENALTY: "penalty",
  OFFSIDE: "offside",
  FOUL: "foul",
  SAVE: "save",
  CLEARANCE: "clearance",
} as const;

export const FORMATIONS = [
  { name: '4-4-2', layout: [4, 4, 2] },
  { name: '4-3-3', layout: [4, 3, 3] },
  { name: '3-5-2', layout: [3, 5, 2] },
  { name: '4-2-3-1', layout: [4, 2, 3, 1] },
  { name: '5-3-2', layout: [5, 3, 2] },
  { name: '3-4-3', layout: [3, 4, 3] },
] as const;

export const MENTALITIES = ["defensive", "balanced", "attacking"] as const;
export const PRESSING_INTENSITIES = ["low", "medium", "high"] as const;

export const TRAINING_TYPES = [
  "fitness",
  "strength",
  "speed",
  "technique",
  "tactical",
  "mental",
  "injury_prevention",
] as const;

export const STAFF_ROLES = [
  "head_coach",
  "assistant_coach",
  "goalkeeping_coach",
  "physio",
  "scout",
  "youth_coach",
  "director_of_football",
  "sports_scientist",
] as const;

export const TRANSFER_TYPES = [
  "permanent",
  "loan",
  "free_transfer",
  "end_of_loan",
] as const;

export const INJURY_TYPES = [
  "muscle_strain",
  "ankle_sprain",
  "hamstring_rupture",
  "achilles_rupture",
  "knee_injury",
  "concussion",
  "calf_injury",
] as const;

export const WEATHER_CONDITIONS = [
  "sunny",
  "cloudy",
  "rainy",
  "snowy",
  "foggy",
  "windy",
] as const;

export const PLAYER_ROLES = [
  "striker",
  "winger",
  "attacking_midfielder",
  "central_midfielder",
  "defensive_midfielder",
  "full_back",
  "center_back",
  "sweeper",
  "goalkeeper",
] as const;

export const PLAYER_POSITIONS = {
  GK: ["goalkeeper"],
  DF: ["sweeper", "center_back", "full_back"],
  MF: ["defensive_midfielder", "central_midfielder", "attacking_midfielder"],
  FW: ["winger", "striker"],
} as const;
