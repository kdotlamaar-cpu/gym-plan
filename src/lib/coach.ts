/* The coach: which move each person does, deload weeks, "Short on time" mode,
   and the next-weight suggestion (double progression). */
import type { DayLog, Exercise, GymData, LiftDay, Move, Person, SetEntry } from "@/data/types";
import { DAY_KEYS, blockWeek, mondayOfKey } from "./dates";

/** The move a person does in a slot: this session's swap, else Momin's default, else the plan's. */
export function moveFor(e: Exercise, p: Person, dl: DayLog): Move {
  const id = dl.pick?.[e.id] ?? (p === "b" && e.b ? e.b : e.moves[0].id);
  return e.moves.find(m => m.id === id) || e.moves[0];
}
/** The move this person would do with no swap. */
export const defaultMove = (e: Exercise, p: Person) => moveFor(e, p, {});

export const repsOf = (e: Exercise, m: Move) => m.reps || e.reps;
export function range(reps: string): [number, number] {
  const n = (reps.match(/\d+/g) || []).map(Number);
  if (!n.length) return [8, 12];
  return [n[0], n.length > 1 && /–|-/.test(reps.split("/")[0]) ? n[1] : n[0]];
}

export const isDeload = (data: GymData, wk: string) => {
  const m = mondayOfKey(wk);
  return !!m && blockWeek(data.settings.start, m)?.inBlock === 6;
};
/** Sets to do: halved in a deload week. */
export const setsFor = (e: Exercise, deload: boolean) => (deload ? Math.ceil(e.sets / 2) : e.sets);
/** Slots shown in the session ("Short on time" drops the last superset). */
export const slotsFor = (p: LiftDay, dl: DayLog) => (dl.short ? p.ex.filter(e => !e.cut) : p.ex);

/** The most recent earlier week this move was logged, with its sets. */
export function lastTime(data: GymData, p: Person, moveId: string, beforeWk: string): { wk: string; sets: SetEntry[] } | null {
  const weeks = Object.keys(data.weeks).filter(w => w < beforeWk).sort().reverse();
  for (const w of weeks) {
    for (const k of DAY_KEYS) {
      const sets = data.weeks[w]?.[p]?.days?.[k]?.sets?.[moveId];
      if (sets?.some(s => s.ok)) return { wk: w, sets };
    }
  }
  return null;
}

const round = (kg: number, step = 2.5) => Math.max(0, Math.round(kg / step) * step);
const fmtKg = (kg: number) => (Number.isInteger(kg) ? String(kg) : kg.toFixed(1).replace(/\.0$/, ""));

export interface Suggestion { kg: number | null; reps: number; text: string; up?: boolean; first?: boolean }

/** Double progression: hit the top of the range on every set, then add weight. */
export function suggest(e: Exercise, m: Move, last: { sets: SetEntry[] } | null, deload: boolean): Suggestion {
  const [lo, hi] = range(repsOf(e, m));
  const done = (last?.sets || []).filter(s => s.ok && s.reps);
  if (m.bw) {
    const best = Math.max(0, ...done.map(s => s.reps || 0));
    if (deload) return { kg: null, reps: lo, text: `Deload week: ${lo} easy reps` };
    if (!best) return { kg: null, reps: lo, text: `Aim for ${repsOf(e, m)} controlled reps`, first: true };
    return { kg: null, reps: Math.min(hi, best + 1), text: best >= hi ? `Hit ${hi} last time. Slow the tempo down` : `Beat last time: ${best} → ${best + 1} reps` };
  }
  const weighted = done.filter(s => s.kg != null);
  if (!weighted.length) return { kg: null, reps: lo, text: `First time: pick a weight you can do for ${hi} reps with 2 left`, first: true };
  const top = Math.max(...weighted.map(s => s.kg!));
  const atTop = weighted.filter(s => s.kg === top);
  const minReps = Math.min(...atTop.map(s => s.reps!));
  if (deload) {
    const kg = round(top * 0.6);
    return { kg, reps: lo, text: `Deload week: ${fmtKg(kg)} kg × ${lo}, easy` };
  }
  if (atTop.length >= e.sets && atTop.every(s => s.reps! >= hi)) {
    const kg = top + e.inc;
    return { kg, reps: lo, up: true, text: `All sets hit ${hi} last time → go ${fmtKg(kg)} kg` };
  }
  if (Math.max(...atTop.map(s => s.reps!)) < lo) {
    return { kg: top, reps: lo, text: `Stay at ${fmtKg(top)} kg and get ${lo}+ reps` };
  }
  const target = Math.min(hi, minReps + 1);
  return { kg: top, reps: target, text: `${fmtKg(top)} kg: beat last time (${atTop.map(s => s.reps).join(", ")})` };
}
