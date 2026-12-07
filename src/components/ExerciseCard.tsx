import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, Check, ChevronDown, Minus, Plus, ShieldCheck, TrendingUp } from "lucide-react";
import type { DayKey, Exercise, Person, SetEntry } from "@/data/types";
import { getDay, useGym } from "@/store/data";
import { useTimer } from "@/store/timer";
import { defaultMove, lastTime, moveFor, repsOf, setsFor, suggest } from "@/lib/coach";
import { buzz, cn, img, unlockAudio } from "@/lib/utils";

interface Props {
  e: Exercise;
  list: Exercise[];         // slots shown in this session
  day: DayKey;
  wk: string;
  p: Person;
  deload: boolean;
  open: boolean;
  onToggle: () => void;
  onComplete: () => void;   // all sets of this exercise ticked
}

const kgStr = (kg: number) => (Number.isInteger(kg) ? String(kg) : String(+kg.toFixed(2)));

export function ExerciseCard({ e, list, day, wk, p, deload, open, onToggle, onComplete }: Props) {
  const data = useGym(s => s.data);
  const { setSet, addSet, removeSet, setPick } = useGym.getState();
  const startRest = useTimer(s => s.start);
  const [shot, setShot] = useState(0);
  const [swapOpen, setSwapOpen] = useState(false);

  const dl = getDay(data, wk, p, day);
  const m = moveFor(e, p, dl);
  const base = setsFor(e, deload);
  const saved = dl.sets?.[m.id] || [];
  const sets: SetEntry[] = Array.from({ length: Math.max(base, saved.length) }, (_, i) => saved[i] || { kg: null, reps: null });
  const doneN = sets.filter(s => s.ok).length;
  const complete = doneN === sets.length;
  const last = lastTime(data, p, m.id, wk);
  const sug = suggest(e, m, last, deload);
  const isBack = p === "b" && !!e.b && m.id === e.b;
  const swapped = m.id !== defaultMove(e, p).id;
  const mate = /^[A-Z][12]$/.test(e.tag) ? list.find(x => x.tag === e.tag[0] + (e.tag[1] === "1" ? "2" : "1")) : undefined;
  const mateName = mate ? moveFor(mate, p, dl).n : "";
  const hint = (i: number) => {
    const prev = last?.sets[i];
    // suggestion first; last time's set for reps when it was within the plan
    return { kg: sug.kg ?? (prev?.kg ?? null), reps: sug.reps };
  };

  function commit(i: number, f: "kg" | "reps", raw: string) {
    const v = raw.trim().replace(",", ".");
    const n = v === "" ? null : f === "kg" ? parseFloat(v) : parseInt(v, 10);
    if (v !== "" && !(n != null && n >= 0)) return;
    if (n === sets[i][f]) return;
    setSet(wk, p, day, m.id, i, { [f]: n }, base);
  }

  function tick(i: number) {
    unlockAudio();
    // read fresh: a field may have been committed on blur a moment ago
    const s = getDay(useGym.getState().data, wk, p, day).sets?.[m.id]?.[i] || { kg: null, reps: null };
    const turningOn = !s.ok;
    const h = hint(i);
    const kg = m.bw ? null : s.kg ?? (turningOn ? h.kg : null);
    const reps = s.reps ?? (turningOn ? h.reps : null);
    setSet(wk, p, day, m.id, i, { kg, reps, ok: turningOn }, base);
    if (!turningOn) return;
    buzz(15);
    const lastSet = doneN + 1 === sets.length;
    if (e.rest <= 20 && mate) startRest(e.rest, `Go: ${mate.tag} ${mateName}`);
    else startRest(e.rest, mate ? `Rest, then ${mate.tag} ${mateName}` : lastSet ? "Rest, then next exercise" : `Rest, then set ${i + 2}`);
    if (lastSet) setTimeout(onComplete, 350);
  }

  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card shadow-card transition-colors", open ? "border-muted/40" : "border-line")}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 p-3 text-left">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-card-2">
          <img src={img(m.img, 0)} alt="" loading="lazy" className="size-full object-cover" />
          <span className="absolute left-1 top-1 rounded-md bg-black/65 px-1.5 py-px text-[10px] font-bold text-white">{e.tag}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[15px] font-semibold">{m.n}</span>
            {isBack && <ShieldCheck className="size-3.5 shrink-0 text-pb" aria-label="Back-friendly" />}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-muted">
            {base} × {repsOf(e, m)}{/1$/.test(e.tag) && mate ? ` · superset with ${mate.tag}` : ` · rest ${e.restTxt}`}
          </span>
          {!complete && !sug.first && (
            <span className={cn("mt-1 flex items-center gap-1 text-[12px] font-medium", sug.up ? "text-accent" : "text-fg/80")}>
              {sug.up && <TrendingUp className="size-3.5" />}
              Today: {sug.kg != null ? `${kgStr(sug.kg)} kg × ` : ""}{sug.reps}
            </span>
          )}
        </span>
        {complete ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-fg"><Check className="size-4" strokeWidth={3} /></span>
        ) : (
          <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-muted tnum">
            {doneN > 0 && <span>{doneN}/{sets.length}</span>}
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .22, ease: [.3, .7, .4, 1] }}>
            <div className="space-y-4 px-3 pb-3">
              {/* coach line */}
              <div className={cn("flex items-start gap-2 rounded-xl px-3 py-2.5 text-[13px] leading-snug", sug.up ? "bg-accent-soft text-fg" : "bg-card-2 text-fg")}>
                <TrendingUp className={cn("mt-px size-4 shrink-0", sug.up ? "text-accent" : "text-muted")} />
                <span>{sug.text}</span>
              </div>

              {/* photos */}
              <div className="relative overflow-hidden rounded-xl bg-card-2">
                <img src={img(m.img, shot)} alt={`${m.n}, ${shot ? "finish" : "start"} position`} className="aspect-[16/10] w-full object-cover" />
                <div className="absolute bottom-2 left-2 flex rounded-lg bg-black/60 p-0.5 text-xs font-medium text-white backdrop-blur">
                  {["Start", "Finish"].map((t, i) => (
                    <button key={t} type="button" onClick={() => setShot(i)} className={cn("rounded-md px-2.5 py-1", shot === i && "bg-white text-black")}>{t}</button>
                  ))}
                </div>
                {e.drop && !deload && <span className="absolute right-2 top-2 rounded-md bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-fg">Drop set on last</span>}
              </div>

              <p className="text-[13px] leading-relaxed text-muted">
                {isBack && <b className="font-semibold text-pb">Your back-friendly version. </b>}{m.tip}
              </p>

              {/* sets */}
              <div>
                <div className="grid grid-cols-[32px_1fr_1fr_48px] gap-2 px-1 pb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted">
                  <span className="text-center">Set</span><span className="text-center">kg</span><span className="text-center">Reps</span><span />
                </div>
                <div className="space-y-1.5">
                  {sets.map((s, i) => {
                    const h = hint(i);
                    return (
                      <motion.div key={m.id + i} layout className={cn("grid grid-cols-[32px_1fr_1fr_48px] items-center gap-2 rounded-xl p-1 transition-colors", s.ok && "bg-accent-soft")}>
                        <span className={cn("text-center text-sm font-semibold tnum", s.ok ? "text-accent" : "text-muted")}>{i + 1}</span>
                        <input inputMode="decimal" autoComplete="off" aria-label={`Set ${i + 1} weight in kg`} defaultValue={s.kg ?? ""} key={m.id + "kg" + (s.kg ?? "")}
                          disabled={m.bw} placeholder={m.bw ? "BW" : h.kg != null ? kgStr(h.kg) : "–"} onBlur={ev => commit(i, "kg", ev.target.value)}
                          className="h-11 w-full min-w-0 rounded-xl border border-line bg-bg text-center text-base font-semibold tnum outline-none transition placeholder:font-normal placeholder:text-muted/60 focus:border-accent disabled:opacity-60" />
                        <input inputMode="numeric" autoComplete="off" aria-label={`Set ${i + 1} reps`} defaultValue={s.reps ?? ""} key={m.id + "r" + (s.reps ?? "")}
                          placeholder={String(h.reps)} onBlur={ev => commit(i, "reps", ev.target.value)}
                          className="h-11 w-full min-w-0 rounded-xl border border-line bg-bg text-center text-base font-semibold tnum outline-none transition placeholder:font-normal placeholder:text-muted/60 focus:border-accent" />
                        <button type="button" onPointerDown={() => (document.activeElement as HTMLElement)?.blur()} onClick={() => tick(i)} aria-pressed={!!s.ok} aria-label={`Set ${i + 1} ${s.ok ? "done, tap to undo" : "complete"}`}
                          className={cn("grid h-11 w-12 place-items-center rounded-xl border transition active:scale-95", s.ok ? "border-primary bg-primary text-primary-fg" : "border-line bg-card-2 text-muted hover:text-fg")}>
                          <Check className="size-5" strokeWidth={s.ok ? 3 : 2.2} />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-[13px] text-muted">
                {e.moves.length > 1 ? (
                  <button type="button" onClick={() => setSwapOpen(o => !o)} aria-expanded={swapOpen} className="flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-card-2 hover:text-fg">
                    <ArrowLeftRight className="size-3.5" /> {swapped ? "Swapped" : "Machine busy?"}
                  </button>
                ) : <span />}
                <span className="flex gap-1">
                  {sets.length > base && (
                    <button type="button" onClick={() => removeSet(wk, p, day, m.id, base)} className="flex h-8 items-center gap-1 rounded-lg px-2 hover:bg-card-2 hover:text-fg" aria-label="Remove set"><Minus className="size-3.5" /></button>
                  )}
                  <button type="button" onClick={() => addSet(wk, p, day, m.id, base)} className="flex h-8 items-center gap-1 rounded-lg px-2 font-medium hover:bg-card-2 hover:text-fg"><Plus className="size-3.5" /> Set</button>
                </span>
              </div>

              <AnimatePresence initial={false}>
                {swapOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div role="radiogroup" aria-label="Swap exercise" className="grid gap-1.5">
                      {e.moves.map(x => {
                        const on = x.id === m.id, def = x.id === defaultMove(e, p).id;
                        return (
                          <button key={x.id} type="button" role="radio" aria-checked={on}
                            onClick={() => { setPick(wk, p, day, e.id, def ? null : x.id); setSwapOpen(false); buzz(10); }}
                            className={cn("flex items-center gap-3 rounded-xl border p-2 text-left transition-colors", on ? "border-primary bg-accent-soft" : "border-line hover:border-muted/50")}>
                            <img src={img(x.img, 0)} alt="" loading="lazy" className="size-10 rounded-lg object-cover" />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[14px] font-medium">{x.n}</span>
                              <span className="block text-[12px] text-muted">{repsOf(e, x)} reps{def ? " · your plan" : ""}</span>
                            </span>
                            {on && <Check className="size-4 shrink-0 text-accent" strokeWidth={3} />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
