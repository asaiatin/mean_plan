import { nonVegMains, highProteinVegMains, sides, salads } from '../data/meals';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makePool(arr, size) {
  const pool = [];
  while (pool.length < size) pool.push(...shuffle(arr));
  return pool.slice(0, size);
}

export function getWeekStart() {
  const today = new Date();
  const day = today.getDay();
  const daysToMonday = day === 1 ? 0 : day === 0 ? 1 : 8 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + daysToMonday);
  return monday;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Prefer airfryer sides so stovetop stays free for the two mains
const airfryerSides = sides.filter(s => s.method === 'airfryer' || s.method === 'none');
const stovetopSides = sides.filter(s => s.method === 'stovetop');

function pickSidePool(size) {
  // Aim for ~75% airfryer sides across the week
  const afCount = Math.ceil(size * 0.75);
  const stCount = size - afCount;
  return [
    ...makePool(airfryerSides, afCount),
    ...makePool(stovetopSides, stCount),
  ].sort(() => Math.random() - 0.5);
}

export function generateWeekPlan() {
  const nonVegPool = makePool(nonVegMains,        7);
  const vegPool    = makePool(highProteinVegMains, 7);
  const sidePool   = pickSidePool(7);
  const saladPool  = makePool(salads,              7);

  const weekStart = getWeekStart();

  return DAYS.map((dayName, i) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    const dateLabel = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

    const mainNonVeg = nonVegPool[i];
    const mainVeg    = vegPool[i];
    const side       = sidePool[i];
    const salad      = saladPool[i];

    const proteinEst = mainNonVeg.protein + mainVeg.protein + side.protein;

    return { day: dayName, date: dateLabel, mainNonVeg, mainVeg, side, salad, proteinEst };
  });
}

export function regenerateDay(plan, index) {
  const usedNonVegIds = new Set(plan.filter((_, i) => i !== index).map(d => d.mainNonVeg.id));
  const usedVegIds    = new Set(plan.filter((_, i) => i !== index).map(d => d.mainVeg.id));

  const availableNonVeg = shuffle(nonVegMains.filter(m => !usedNonVegIds.has(m.id)));
  const availableVeg    = shuffle(highProteinVegMains.filter(m => !usedVegIds.has(m.id)));

  const mainNonVeg = (availableNonVeg.length > 0 ? availableNonVeg : shuffle(nonVegMains))[0];
  const mainVeg    = (availableVeg.length > 0    ? availableVeg    : shuffle(highProteinVegMains))[0];
  const side       = shuffle(sides)[0];
  const salad      = shuffle(salads)[0];

  const proteinEst = mainNonVeg.protein + mainVeg.protein + side.protein;

  const newPlan = [...plan];
  newPlan[index] = { ...plan[index], mainNonVeg, mainVeg, side, salad, proteinEst };
  return newPlan;
}

export function formatCopyText(plan) {
  const weekStart = getWeekStart();
  const weekEnd   = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const fmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  let text = `MEAL PLAN — ${fmt(weekStart)} to ${fmt(weekEnd)}\n`;
  text    += `(1 non-veg main + 1 high-protein veg main + side + salad | ~100g protein target)\n\n`;

  const methodLabel = (m) => m === 'airfryer' ? '[Airfryer]' : m === 'stovetop' ? '[Stovetop]' : '';

  plan.forEach((d) => {
    text += `${d.day.toUpperCase()} (${d.date})\n`;
    text += `  Main 1 (Non-veg): ${d.mainNonVeg.name} ${methodLabel(d.mainNonVeg.method)}\n`;
    text += `  Main 2 (Veg):     ${d.mainVeg.name} ${methodLabel(d.mainVeg.method)}\n`;
    text += `  Side:             ${d.side.name} ${methodLabel(d.side.method)}\n`;
    text += `  Salad:            ${d.salad.name}\n`;
    text += `  Est. protein:     ~${d.proteinEst}g (from mains + side)\n`;
    text += `\n`;
  });

  return text;
}
