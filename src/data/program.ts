/* Gyms and Cult classes. The lifting sessions live in sessions.ts.
   Exercise photos: free-exercise-db (github.com/yuhonas/free-exercise-db), public domain. */
import type { GymInfo, ClassInfo } from "./types";
export { PROGRAM, WARMUP, COOLDOWN, BACK_ROUTINE } from "./sessions";

export const GYMS: Record<"stepup" | "cult", GymInfo> = {
  "stepup": {
    "name": "Step Up Fitness",
    "short": "Step Up",
    "area": "Vile Parle East",
    "address": "501 E Square, Subhash Road, Vile Parle East, Mumbai 400057",
    "hours": "6:00 AM – 10:00 PM",
    "type": "Full gym: free weights, machines, cables, cardio, steam and showers",
    "days": [
      "mon",
      "tue",
      "thu",
      "fri"
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Step+Up+Fitness+E+Square+Subhash+Road+Vile+Parle+East+Mumbai",
    "source": "https://www.cult.fit/cult/center/vile-parle/step-up-fitness-vile-parle-east/865"
  },
  "cult": {
    "name": "Cult Andheri East",
    "short": "Cult Andheri",
    "area": "Andheri East",
    "address": "T-11/12, 3rd Floor, B-Wing, Pinnacle Business Park, Mahakali Caves Road, Andheri East, Mumbai 400093",
    "hours": "Classes 6:00 AM – 12:00 PM and 4:00 PM – 10:00 PM",
    "type": "Group classes: Boxing, HRX, S&C, Dance Fitness, Yoga (book in the cult.fit app)",
    "days": [
      "wed"
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Cult+Pinnacle+Business+Park+Mahakali+Caves+Road+Andheri+East",
    "source": "https://www.cure.fit/cult/center/andheri-east/cult-andheri-east-/277"
  }
};

export const CLASSES: Record<string, ClassInfo> = {
  "boxing": {
    "name": "Boxing",
    "sub": "Bag & pads",
    "lvl": 3,
    "intensity": "High intensity",
    "kcal": "500–700",
    "why": "Cardio-heavy rounds of combos, footwork and pad or bag work, with core finishers. Builds stamina and core strength and burns a lot of calories.",
    "focus": [
      "Cardio",
      "Core",
      "Shoulders",
      "Coordination"
    ],
    "bring": [
      "Hand wraps or gloves (check whether the centre lends them)",
      "Towel and water",
      "Light, flat shoes"
    ],
    "tips": [
      "Keep your guard up between combos",
      "Turn your hips and back foot into each punch. Don't punch with just the arms.",
      "Breathe out sharply on every punch"
    ],
    "back": "Rotate through the feet and hips, not the lower back. Keep the core braced on hooks."
  },
  "burn": {
    "name": "Burn",
    "sub": "HIIT cardio",
    "lvl": 3,
    "intensity": "High intensity",
    "kcal": "450–650",
    "why": "Short, all-out intervals of cardio and bodyweight moves with brief rests. Built to spike your heart rate, so it's one of the best fat-loss classes.",
    "focus": [
      "HIIT",
      "Fat loss",
      "Legs",
      "Stamina"
    ],
    "bring": [
      "Towel and plenty of water",
      "Cushioned trainers for the jumps"
    ],
    "tips": [
      "Go hard in the work intervals and recover fully in the rests",
      "Land softly through the whole foot",
      "Take the low-impact option the trainer shows as soon as your form slips"
    ],
    "back": "Pick the low-impact versions of jumps and burpees. Keep the core braced on mountain climbers and planks."
  },
  "hrx": {
    "name": "HRX Workout",
    "sub": "Functional",
    "lvl": 3,
    "intensity": "Medium–high intensity",
    "kcal": "400–600",
    "why": "Trainer-led full-body circuits with bodyweight, dumbbells and kettlebells. Mixes strength and conditioning in one session.",
    "focus": [
      "Full body",
      "Strength",
      "Conditioning"
    ],
    "bring": [
      "Towel and water",
      "Cross-trainers or flat shoes",
      "Arrive 10 minutes early to set up your station"
    ],
    "tips": [
      "Use weights you can control for every rep",
      "On jumps, land softly or step them out",
      "Keep moving during the work intervals and slow down if your form breaks"
    ],
    "back": "Tell the trainer before class. Swap heavy floor pickups and fast twisting for slower, braced versions."
  },
  "sc": {
    "name": "S&C",
    "sub": "Weights circuit",
    "lvl": 2,
    "intensity": "Medium intensity",
    "kcal": "350–500",
    "why": "Strength & Conditioning: squats, presses, rows and carries at a steadier pace. The closest class to a gym session.",
    "focus": [
      "Strength",
      "Muscle",
      "Core"
    ],
    "bring": [
      "Towel and water",
      "Flat, stable shoes"
    ],
    "tips": [
      "Pick a weight that lets you finish every rep cleanly",
      "Brace before each lift",
      "Treat it as a lighter lifting day so your legs are fresh for Thursday"
    ],
    "back": "Ask for lighter loads on floor pickups and hinge with a flat back."
  },
  "dance": {
    "name": "Dance Fitness",
    "sub": "Cardio to music",
    "lvl": 2,
    "intensity": "Medium intensity",
    "kcal": "350–500",
    "why": "Choreographed cardio to Bollywood and pop. Steady effort and a lot of fun, which makes it good active recovery between lifting days.",
    "focus": [
      "Cardio",
      "Coordination",
      "Recovery"
    ],
    "bring": [
      "Towel and water",
      "Light shoes with some grip"
    ],
    "tips": [
      "Follow the lower-intensity version for the first few songs",
      "Keep moving even when you miss steps"
    ],
    "back": "Skip fast twists and deep back bends. Smaller steps are fine."
  },
  "yoga": {
    "name": "Yoga",
    "sub": "Mobility",
    "lvl": 1,
    "intensity": "Low intensity",
    "kcal": "150–250",
    "why": "Mobility, balance and breathing. The lowest intensity, and the right pick when you're sore or need recovery mid-week.",
    "focus": [
      "Mobility",
      "Recovery",
      "Breathing"
    ],
    "bring": [
      "Towel and water",
      "Fitted clothes"
    ],
    "tips": [
      "Go to the edge of the stretch, never into pain",
      "Match each movement to a breath"
    ],
    "back": "Go easy on deep forward folds and twists. Bend your knees and use blocks."
  },
  "other": {
    "name": "Other",
    "sub": "Name it",
    "lvl": 0,
    "intensity": "",
    "kcal": "",
    "why": "Did a different class? Type its name and it's logged the same way.",
    "focus": [],
    "bring": [],
    "tips": [],
    "back": ""
  }
};
