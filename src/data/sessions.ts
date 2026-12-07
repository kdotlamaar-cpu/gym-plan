/* The 4 lifting sessions: Upper / Lower ×2. Each slot lists moves: [0] is the default, `b` is Momin's
   back-friendly default, the rest are "machine busy" swaps. Sets are logged per move id, so ids that
   match the old plan (pu-bench, lg-squat, …) keep their history. Photos: public/ex/<img>-0/1.jpg. */
import type { LiftDay, LiftKey, Steps } from "./types";

export const WARMUP: Record<LiftKey, Steps> = {
  upperA: [["4 min", "Rower or bike, easy pace"], ["×15", "Band pull-aparts"], ["×10", "Scap push-ups"], ["×10 / side", "Thoracic open-books"], ["2–3 sets", "Ramp-up bench: empty bar × 10, 60% × 5, 80% × 2"]],
  lowerA: [["4 min", "Bike, easy pace"], ["×5 / side", "World's greatest stretch"], ["×15", "Bodyweight squats"], ["×15", "Glute bridges"], ["2–3 sets", "Ramp-up squat: bar × 10, 60% × 5, 80% × 2"]],
  upperB: [["4 min", "Rower or bike, easy pace"], ["×15", "Band pull-aparts"], ["×15", "Light lateral raises"], ["2 sets", "Ramp-up incline press: 50% × 10, 75% × 4"]],
  lowerB: [["4 min", "Bike, easy pace"], ["×10", "Cat–cow"], ["×10", "Hip-hinge drill with a dowel"], ["×12", "Glute bridges"], ["2–3 sets", "Ramp-up on the first lift: 50% × 8, 75% × 3"]]
};
/** Momin's daily back routine, added to every warm-up for him. */
export const BACK_ROUTINE: Steps = [["×6 / side", "Bird dog, 5 s hold"], ["2 × 15 s / side", "Side plank"], ["×8 / side", "Dead bug"]];

export const COOLDOWN: Record<LiftKey, Steps> = {
  upperA: [["30 s / side", "Doorway chest stretch"], ["30 s / side", "Lat stretch on a rack"], ["30 s / side", "Overhead triceps stretch"]],
  lowerA: [["30 s / side", "Kneeling hip-flexor stretch"], ["30 s / side", "Standing quad stretch"], ["30 s", "Calf stretch on a step"]],
  upperB: [["30 s / side", "Doorway chest stretch"], ["30 s / side", "Cross-body shoulder stretch"], ["45 s", "Child's pose"]],
  lowerB: [["30 s / side", "Figure-4 glute stretch"], ["30 s / side", "Lying hamstring stretch"], ["45 s", "Child's pose"]]
};

export const PROGRAM: Record<LiftKey, LiftDay> = {
  upperA: {
    key: "upperA", title: "Upper A", focus: "Strength · chest, back, shoulders",
    tag: "Heavy presses and pulls first, then a pump for shoulders and arms.",
    finisher: { detail: "8 min incline walk: 12% incline, 5.5 km/h. Hands off the rails.", short: "5 min incline walk, same settings." },
    ex: [
      { id: "ua-press", tag: "A", sets: 4, reps: "5–7", rest: 150, restTxt: "2–3 min", inc: 2.5, b: "ua-dbbench", moves: [
        { id: "pu-bench", n: "Barbell bench press", img: "barbell-bench-press-medium-grip", tip: "Shoulder blades pinned, feet driving into the floor, bar to the lower chest. Leave 1–2 reps in the tank." },
        { id: "ua-dbbench", n: "DB bench press", img: "dumbbell-bench-press", tip: "Glutes on the bench, slight arch only. Lower for 2–3 seconds and press up and slightly in." },
        { id: "up-mpress", n: "Machine chest press", img: "leverage-chest-press", tip: "Handles at mid-chest, back flat on the pad. Control the way down." }
      ] },
      { id: "ua-pull", tag: "B", sets: 4, reps: "6–8", rest: 120, restTxt: "2 min", inc: 2.5, b: "up-pulldown", moves: [
        { id: "pl-pullup", n: "Pull-up (weighted or assisted)", img: "pullups", tip: "Full hang, drive the elbows to your back pockets. At 8 clean reps on every set, add weight." },
        { id: "up-pulldown", n: "Wide-grip lat pulldown", img: "wide-grip-lat-pulldown", tip: "Lean back slightly, pull to the upper chest, control the bar all the way up." }
      ] },
      { id: "ua-ohp", tag: "C", sets: 3, reps: "6–8", rest: 120, restTxt: "2 min", inc: 2.5, b: "ua-mshoulder", moves: [
        { id: "pu-ohp", n: "Seated DB shoulder press", img: "seated-dumbbell-press", tip: "Bench upright, back flat on the pad. Press up and slightly in." },
        { id: "ua-mshoulder", n: "Machine shoulder press", img: "machine-shoulder-military-press", tip: "Back pressed into the pad the whole time. Stop just short of lockout." }
      ] },
      { id: "ua-row", tag: "D", sets: 3, reps: "8–10", rest: 90, restTxt: "90 s", inc: 2.5, moves: [
        { id: "pl-tbar", n: "Chest-supported T-bar row", img: "lying-t-bar-row", tip: "Chest stays on the pad. Pull to your stomach and pause 1 second." },
        { id: "ua-isorow", n: "Iso-lateral machine row", img: "leverage-iso-row", tip: "Chest on the pad, one arm at a time if you like. Squeeze the shoulder blade back." },
        { id: "pl-crow", n: "Seated cable row", img: "seated-cable-rows", tip: "Tall chest, row to the stomach. Don't swing the torso." }
      ] },
      { id: "ua-lat", tag: "E1", sets: 3, reps: "12–15", rest: 20, restTxt: "→ E2", inc: 1, drop: true, moves: [
        { id: "up-lat", n: "DB lateral raise", img: "side-lateral-raise", tip: "Light weight, slow tempo, lead with the elbows." },
        { id: "pu-lat", n: "Cable lateral raise", img: "cable-seated-lateral-raise", tip: "One arm at a time from a low pulley. Stop at shoulder height." }
      ] },
      { id: "ua-face", tag: "E2", sets: 3, reps: "15", rest: 60, restTxt: "60 s", inc: 2.5, moves: [
        { id: "pl-face", n: "Face pull", img: "face-pull", tip: "Rope at forehead height. Pull to your eyes, thumbs pointing back." },
        { id: "ub-cfly", n: "Cable rear delt fly", img: "cable-rear-delt-fly", tip: "Arms long, sweep wide. Feel it in the back of the shoulders." }
      ] },
      { id: "ua-curl", tag: "F1", sets: 2, reps: "8–12", rest: 20, restTxt: "→ F2", inc: 2.5, cut: true, moves: [
        { id: "up-curl", n: "EZ-bar curl", img: "ez-bar-curl", tip: "Elbows still, full squeeze at the top, 2 seconds down." },
        { id: "pl-hammer", n: "Hammer curl", img: "hammer-curls", tip: "Thumbs up, curl across your body." }
      ] },
      { id: "ua-tri", tag: "F2", sets: 2, reps: "10–12", rest: 60, restTxt: "60 s", inc: 2.5, drop: true, cut: true, moves: [
        { id: "pu-push", n: "Rope pushdown", img: "triceps-pushdown-rope-attachment", tip: "Elbows pinned to your sides. Spread the rope at the bottom." },
        { id: "up-dip", n: "Machine dips", img: "dip-machine", tip: "Torso upright. Go down until your elbows reach 90°." }
      ] }
    ]
  },

  lowerA: {
    key: "lowerA", title: "Lower A", focus: "Squat · quads, hamstrings, calves",
    tag: "The heavy squat day. Brace hard, then build the legs with volume.",
    finisher: { detail: "Bike sprints: 8 rounds of 20 s all-out / 40 s easy.", short: "Bike sprints: 5 rounds of 20 s / 40 s." },
    ex: [
      { id: "la-squat", tag: "A", sets: 4, reps: "5–7", rest: 150, restTxt: "2–3 min", inc: 5, b: "lg-hack", moves: [
        { id: "lg-squat", n: "Barbell back squat", img: "barbell-squat", tip: "Big breath, brace, sit between your hips. Hit parallel and drive through mid-foot." },
        { id: "lg-hack", n: "Hack squat", img: "hack-squat", tip: "Back flat on the pad, feet mid-platform. Go as deep as you can with the pad still touching your back.", reps: "8–10" },
        { id: "la-smith", n: "Smith machine squat", img: "smith-machine-squat", tip: "Feet slightly forward of the bar. Brace and sit straight down." }
      ] },
      { id: "la-hinge", tag: "B", sets: 3, reps: "8–10", rest: 120, restTxt: "2 min", inc: 5, b: "la-backext", moves: [
        { id: "pl-rdl", n: "Romanian deadlift", img: "romanian-deadlift", tip: "Soft knees, hips straight back, bar dragging down your thighs. Stop at a full hamstring stretch." },
        { id: "la-backext", n: "45° back extension", img: "hyperextensions-back-extensions", tip: "Hinge at the hips, not the lower back. Hold a plate once 15 reps is easy.", reps: "12–15" },
        { id: "la-dbrdl", n: "DB stiff-leg deadlift", img: "stiff-legged-dumbbell-deadlift", tip: "Dumbbells close to the legs, flat back, hips back." }
      ] },
      { id: "la-press", tag: "C", sets: 3, reps: "10–12", rest: 90, restTxt: "90 s", inc: 5, moves: [
        { id: "lg-press", n: "Leg press", img: "leg-press", tip: "Feet shoulder-width. Go deep, but stop before your lower back peels off the pad." },
        { id: "la-goblet", n: "Goblet squat", img: "goblet-squat", tip: "Hold the bell at your chest, elbows inside the knees, sit tall." }
      ] },
      { id: "la-curl", tag: "D1", sets: 3, reps: "10–12", rest: 20, restTxt: "→ D2", inc: 2.5, drop: true, moves: [
        { id: "lg-curl", n: "Lying leg curl", img: "lying-leg-curls", tip: "Hips pressed into the pad. Take 3 seconds on the way down." },
        { id: "lb-scurl", n: "Seated leg curl", img: "seated-leg-curl", tip: "Pad just above the ankles, thighs locked down. Squeeze at the bottom." }
      ] },
      { id: "la-calf", tag: "D2", sets: 3, reps: "10–15", rest: 60, restTxt: "60 s", inc: 5, moves: [
        { id: "lg-calf", n: "Standing calf raise", img: "standing-calf-raises", tip: "Full stretch at the bottom with a 2-second pause, then all the way up." },
        { id: "la-scalf", n: "Seated calf raise", img: "seated-calf-raise", tip: "Slow stretch at the bottom, pause at the top." }
      ] },
      { id: "la-core", tag: "E", sets: 3, reps: "12–15", rest: 45, restTxt: "45 s", inc: 2.5, cut: true, b: "la-deadbug", moves: [
        { id: "lg-abs", n: "Cable crunch", img: "cable-crunch", tip: "Kneel and crunch your ribs toward your hips. Don't sit back onto your heels." },
        { id: "la-deadbug", n: "Dead bug", img: "dead-bug", tip: "Lower back pressed into the floor. Reach opposite arm and leg slowly.", reps: "10 / side", bw: true },
        { id: "lb-pallof", n: "Pallof press", img: "pallof-press", tip: "Stand side-on to the cable, press out and hold 2 s. Don't let it twist you.", reps: "10 / side" }
      ] }
    ]
  },

  upperB: {
    key: "upperB", title: "Upper B", focus: "Volume · upper-body pump, arms",
    tag: "Moderate weights, short rests, lots of pump.",
    finisher: { detail: "Rower intervals: 8 rounds of 30 s hard / 30 s easy.", alt: "Use the bike instead of the rower. It's kinder on the lower back.", short: "Rower: 5 rounds of 30 s / 30 s." },
    ex: [
      { id: "ub-incline", tag: "A", sets: 3, reps: "8–10", rest: 90, restTxt: "90 s", inc: 2.5, moves: [
        { id: "pu-incline", n: "Incline DB press", img: "incline-dumbbell-press", tip: "Bench at 30°. 3 seconds down, stretch at the bottom." },
        { id: "up-incline", n: "Incline barbell press", img: "barbell-incline-bench-press-medium-grip", tip: "Bar to the upper chest, elbows slightly tucked. Smith machine works too." }
      ] },
      { id: "ub-vpull", tag: "B", sets: 3, reps: "10–12", rest: 90, restTxt: "90 s", inc: 2.5, moves: [
        { id: "ub-vbar", n: "Close-grip V-bar pulldown", img: "v-bar-pulldown", tip: "Pull the handle to your upper chest, elbows down and in. Stretch fully at the top." },
        { id: "up-pulldown", n: "Wide-grip lat pulldown", img: "wide-grip-lat-pulldown", tip: "Lean back slightly, pull to the upper chest." }
      ] },
      { id: "ub-chest", tag: "C1", sets: 3, reps: "10–12", rest: 20, restTxt: "→ C2", inc: 2.5, drop: true, moves: [
        { id: "up-mpress", n: "Machine chest press", img: "leverage-chest-press", tip: "Handles at mid-chest. Keep constant tension: don't lock out hard." },
        { id: "ub-fly", n: "Pec deck", img: "butterfly", tip: "Slight bend in the elbows, squeeze for 1 second in the middle." },
        { id: "pu-fly", n: "Cable crossover", img: "cable-crossover", tip: "Pulleys high, hands meet at belly height." }
      ] },
      { id: "ub-row", tag: "C2", sets: 3, reps: "10–12", rest: 60, restTxt: "60 s", inc: 2.5, b: "pl-crow", moves: [
        { id: "up-dbrow", n: "Single-arm DB row", img: "one-arm-dumbbell-row", tip: "Knee and hand on the bench, back flat. Row to your hip.", reps: "10–12 / arm" },
        { id: "pl-crow", n: "Seated cable row", img: "seated-cable-rows", tip: "Sit tall and don't rock. Row to the stomach." },
        { id: "ua-isorow", n: "Iso-lateral machine row", img: "leverage-iso-row", tip: "Chest on the pad. Squeeze the shoulder blade back." }
      ] },
      { id: "ub-side", tag: "D1", sets: 3, reps: "12–15", rest: 20, restTxt: "→ D2", inc: 1, drop: true, moves: [
        { id: "pu-lat", n: "Cable lateral raise", img: "cable-seated-lateral-raise", tip: "One arm at a time from a low pulley. Lead with the elbow." },
        { id: "up-lat", n: "DB lateral raise", img: "side-lateral-raise", tip: "Light weight, slow tempo." }
      ] },
      { id: "ub-rear", tag: "D2", sets: 3, reps: "15", rest: 60, restTxt: "60 s", inc: 2.5, moves: [
        { id: "up-rdelt", n: "Reverse pec deck", img: "reverse-machine-flyes", tip: "Arms long, sweep wide. Rear delts, not traps." },
        { id: "ub-cfly", n: "Cable rear delt fly", img: "cable-rear-delt-fly", tip: "Cross the cables, sweep out and back." }
      ] },
      { id: "ub-curl", tag: "E1", sets: 3, reps: "10–12", rest: 20, restTxt: "→ E2", inc: 1, drop: true, cut: true, moves: [
        { id: "pl-icurl", n: "Incline DB curl", img: "incline-dumbbell-curl", tip: "Bench at 45°, arms hanging straight down. Keep the upper arm still." },
        { id: "pl-hammer", n: "Hammer curl", img: "hammer-curls", tip: "Thumbs up, curl across your body." }
      ] },
      { id: "ub-tri", tag: "E2", sets: 3, reps: "10–12", rest: 60, restTxt: "60 s", inc: 2.5, cut: true, b: "up-dip", moves: [
        { id: "pu-ohe", n: "Overhead rope extension", img: "cable-rope-overhead-triceps-extension", tip: "Face away in a split stance. Deep stretch behind your head." },
        { id: "up-dip", n: "Machine dips", img: "dip-machine", tip: "Torso upright. Go down until your elbows reach 90°." },
        { id: "pu-push", n: "Rope pushdown", img: "triceps-pushdown-rope-attachment", tip: "Elbows pinned to your sides." }
      ] }
    ]
  },

  lowerB: {
    key: "lowerB", title: "Lower B", focus: "Glutes & hinge · single-leg, core",
    tag: "Hip power and single-leg work. Great for fat loss and a stronger back.",
    finisher: { detail: "8 min EMOM: odd minutes 15 kettlebell swings, even minutes 30 s battle ropes.", alt: "Swap the swings for 30 s bike sprints and keep the battle ropes.", short: "5 min EMOM, same moves.", img: "one-arm-kettlebell-swings" },
    ex: [
      { id: "lb-main", tag: "A", sets: 4, reps: "5–7", rest: 150, restTxt: "2–3 min", inc: 5, b: "lb-thrust", moves: [
        { id: "lb-trap", n: "Trap-bar deadlift", img: "trap-bar-deadlift", tip: "Stand in the middle, chest up, push the floor away. Lock out with the glutes, not the lower back." },
        { id: "lb-thrust", n: "Barbell hip thrust", img: "barbell-hip-thrust", tip: "Upper back on the bench, chin tucked. Drive through the heels and squeeze the glutes for 1 s at the top.", reps: "8–10" }
      ] },
      { id: "lb-single", tag: "B", sets: 3, reps: "8–10 / leg", rest: 90, restTxt: "90 s", inc: 2.5, moves: [
        { id: "lb-split", n: "Bulgarian split squat", img: "split-squat-with-dumbbells", tip: "Back foot on the bench, front shin fairly upright. Torso tall, drop straight down." },
        { id: "lg-lunge", n: "DB walking lunge", img: "dumbbell-lunges", tip: "Long steps, torso tall, back knee kisses the floor.", reps: "10 / leg" },
        { id: "lb-stepup", n: "DB step-up", img: "dumbbell-step-ups", tip: "Whole foot on a knee-height box. Drive through the front heel; don't push off the back foot." }
      ] },
      { id: "lb-ext", tag: "C1", sets: 3, reps: "12–15", rest: 20, restTxt: "→ C2", inc: 5, drop: true, moves: [
        { id: "lg-ext", n: "Leg extension", img: "leg-extensions", tip: "Pause 1 second at the top and squeeze the quads." }
      ] },
      { id: "lb-curl", tag: "C2", sets: 3, reps: "10–12", rest: 60, restTxt: "60 s", inc: 2.5, moves: [
        { id: "lb-scurl", n: "Seated leg curl", img: "seated-leg-curl", tip: "Thighs locked down. 3 seconds back up." },
        { id: "lg-curl", n: "Lying leg curl", img: "lying-leg-curls", tip: "Hips pressed into the pad." }
      ] },
      { id: "lb-calf", tag: "D1", sets: 3, reps: "12–15", rest: 20, restTxt: "→ D2", inc: 5, cut: true, moves: [
        { id: "la-scalf", n: "Seated calf raise", img: "seated-calf-raise", tip: "Slow stretch at the bottom, pause at the top." },
        { id: "lg-calf", n: "Standing calf raise", img: "standing-calf-raises", tip: "Full stretch, 2-second pause." }
      ] },
      { id: "lb-core", tag: "D2", sets: 3, reps: "10 / side", rest: 60, restTxt: "60 s", inc: 2.5, cut: true, moves: [
        { id: "lb-pallof", n: "Pallof press", img: "pallof-press", tip: "Side-on to the cable, press out and hold 2 s. Resist the twist." },
        { id: "la-deadbug", n: "Dead bug", img: "dead-bug", tip: "Lower back pressed into the floor. Slow reaches.", bw: true }
      ] }
    ]
  }
};
