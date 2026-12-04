// Seven-Day Desk-Break Plan — a short-text entry for make.fun.
// One 5-minute routine per day for office workers: no equipment,
// gentle stretches, eye rest, posture work and a breathing reset.
// Writes the plan to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Seven-Day Desk-Break Plan — 5 minutes a day, no equipment

Safety first: move gently, never force a joint, and stop if anything hurts. Breathe normally throughout. If you have an injury, a medical condition, or pain that keeps coming back, check with a clinician before starting.

Day 1 — Neck & Shoulders
Slow neck rolls: drop your chin to your chest, roll one ear toward each shoulder, 30 seconds each side. Shoulder rolls: lift, roll back and down, 10 slow circles. Ear-to-shoulder hold: 20 seconds each side, no pulling on your head.

Day 2 — Eyes & Posture Reset
20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Then sit tall, feet flat, and squeeze your shoulder blades together for 5 seconds, 8 times. Finish with 10 slow blinks, then slowly look left, right, up and down.

Day 3 — Wrists & Forearms
Prayer stretch: palms together, lower hands until you feel a mild stretch, hold 20 seconds. Reverse prayer: backs of hands together, 20 seconds. Wrist circles, 10 each way, then spread your fingers wide and make a fist, 10 times.

Day 4 — Lower Back & Hips
Seated twist: sit tall, turn gently to the right, hold the chair arm, 20 seconds each side. Standing hip stretch: step one foot back, bend the front knee slightly, 20 seconds each side. Finish with 10 slow standing back bends, hands on hips, small range only.

Day 5 — Chest Opener & Breathing
Doorway stretch: forearms on the door frame, step through until your chest opens, hold 20 seconds. Breathing reset: inhale for 4 counts, exhale for 6, 5 rounds. End with arms wide, palms up, three slow shoulder rolls.

Day 6 — Full-Body Desk Flow
One minute each: march in place, arm circles, gentle side bends, calf raises, neck rolls. Move at half speed, keep your knees soft, and pause whenever you need a breath.

Day 7 — Rest & Habit Lock-In
Today is light: repeat your favourite move from Days 1–6 for 2 minutes, then set three phone reminders for next week — mid-morning, lunch, mid-afternoon. A short break you actually take beats a perfect one you skip.
`;

const DAYS = [
  "Day 1",
  "Day 2",
  "Day 3",
  "Day 4",
  "Day 5",
  "Day 6",
  "Day 7",
];

// Guards: the plan must have 7 distinct day sections, every day present,
// and a total length in the 1,200–3,000 character window.
for (const day of DAYS) {
  if (!PLAN.includes(day)) {
    throw new Error(`Plan is missing ${day}.`);
  }
}
const dayCount = (PLAN.match(/^Day \d — /gm) ?? []).length;
if (dayCount !== 7) {
  throw new Error(`Plan must contain 7 day sections, found ${dayCount}.`);
}
// Every day must carry a real routine, not just a heading.
const sections = PLAN.split(/^Day \d — /gm).slice(1);
for (let i = 0; i < sections.length; i++) {
  if (sections[i].trim().length < 100) {
    throw new Error(`Day ${i + 1} routine is too short to follow.`);
  }
}
if (PLAN.length < 1200 || PLAN.length > 3000) {
  throw new Error(
    `Plan must be 1,200–3,000 chars, got ${PLAN.length}.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PLAN, "utf8");
chmodSync(outPath, 0o644);
process.stdout.write(PLAN);
