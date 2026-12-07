export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri";
export type Person = "a" | "b";
export type LiftKey = "upperA" | "lowerA" | "upperB" | "lowerB";
export type SessionKey = LiftKey | "class" | "rest";
export type WeekPlan = Record<DayKey, SessionKey>;
export type Steps = [string, string][];

/** One exercise choice for a slot. Sets are logged under the move's id. */
export interface Move {
  id: string;
  n: string;            // name
  img: string;          // photo slug
  tip: string;
  reps?: string;        // overrides the slot's rep range
  bw?: boolean;         // bodyweight: no kg
}

/** A slot in a session: A, B, C1 + C2 (superset)… */
export interface Exercise {
  id: string;
  tag: string;
  sets: number;
  reps: string;
  rest: number;         // seconds, drives the rest timer
  restTxt: string;
  inc: number;          // kg to add when every set hits the top of the range
  drop?: boolean;       // last set is a drop set
  cut?: boolean;        // skipped in "Short on time" mode
  b?: string;           // Momin's default move id
  moves: Move[];        // [0] = default; the rest are "machine busy" swaps
}

export interface Finisher { detail: string; alt?: string; short: string; img?: string }

export interface LiftDay {
  key: LiftKey;
  title: string;
  focus: string;
  tag: string;
  finisher: Finisher;
  ex: Exercise[];
}

export interface GymInfo {
  name: string; short: string; area: string; address: string; hours: string; type: string;
  days: DayKey[]; map: string; source: string;
}

export interface ClassInfo {
  name: string; sub: string; lvl: number; intensity: string; kcal: string;
  why: string; focus: string[]; bring: string[]; tips: string[]; back: string;
}

/* ---------- logs ---------- */
export interface SetEntry { kg: number | null; reps: number | null; ok?: boolean }
export interface DayLog {
  done?: boolean;
  note?: string;
  sets?: Record<string, SetEntry[]>;
  ex?: Record<string, string>;   // best set per exercise, e.g. "60x6"
  cls?: string;                  // Cult class id
  clsName?: string;              // name when cls === "other"
  effort?: number;
  pick?: Record<string, string>; // slot id → move id swapped in for this session
  short?: boolean;               // "Short on time" mode
}
export interface PersonWeek { weight?: number; days: Partial<Record<DayKey, DayLog>> }
export interface Settings { names: Record<Person, string>; startWeight: Record<Person, number>; start: string; order?: WeekPlan }
export interface GymData {
  version: number;
  settings: Settings;
  weeks: Record<string, Partial<Record<Person, PersonWeek>>>;
  plans?: Record<string, WeekPlan>;   // weeks that were shuffled
}
