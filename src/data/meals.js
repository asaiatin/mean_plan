// Main 1 — always a non-veg chicken dish
// protein: per serving estimate for Shobhit (~200g chicken) — directional
export const nonVegMains = [
  { id: 'nv1',  name: 'Butter Chicken',               protein: 42 },
  { id: 'nv2',  name: 'Black Pepper Chicken',          protein: 44 },
  { id: 'nv3',  name: 'Chicken Curry',                 protein: 40 },
  { id: 'nv4',  name: 'Chicken Masala',                protein: 40 },
  { id: 'nv5',  name: 'Greek Yoghurt Lemon Chicken',   protein: 46 },
  { id: 'nv6',  name: 'Chicken with Capsicum & Onion', protein: 42 },
  { id: 'nv7',  name: 'Chicken Kathi Roll',            protein: 38 },
  { id: 'nv8',  name: 'Chicken Roast',                 protein: 48 },
  { id: 'nv9',  name: 'Chicken Ras',                   protein: 40 },
  { id: 'nv10', name: 'Chicken Tikka',                 protein: 44 },
  { id: 'nv11', name: 'Matar Pulao with Chicken Curry',protein: 40, includesCarb: true },
  { id: 'nv12', name: 'Chicken Biryani',               protein: 44, includesCarb: true },
];

// Main 2 — high-protein veg only (paneer, dal, eggs)
// Low-protein sabzis like bhindi, lauki, baingan are excluded
// protein: per serving estimate — includes what Shobhit eats too
export const highProteinVegMains = [
  { id: 'v1',  name: 'Kadai Paneer',                  protein: 30 },
  { id: 'v2',  name: 'Palak Paneer',                  protein: 28 },
  { id: 'v3',  name: 'Matar Paneer',                  protein: 26 },
  { id: 'v4',  name: 'Chilly Paneer',                 protein: 28 },
  { id: 'v5',  name: 'Paneer Bhurji',                 protein: 30 },
  { id: 'v6',  name: 'Rajma',                         protein: 22 },
  { id: 'v7',  name: 'Chole',                         protein: 20 },
  { id: 'v8',  name: 'Dal Makhani',                   protein: 20 },
  { id: 'v9',  name: 'Moong Dal',                     protein: 18 },
  { id: 'v10', name: 'Egg Curry',                     protein: 24 },
  { id: 'v11', name: 'Moong Dal Chilla with Paneer',  protein: 28 },
  { id: 'v12', name: 'Kadhi',                         protein: 16 },
  { id: 'v13', name: 'Dosa with Paneer Filling',      protein: 24, includesCarb: true },
  { id: 'v14', name: 'Paneer Kathi Roll',             protein: 28, includesCarb: true },
];

// Side dish — quick to cook, high-protein, veg (paneer or egg based)
export const sides = [
  { id: 's1', name: 'Paneer Bhurji',                       protein: 22 },
  { id: 's2', name: 'Grilled Paneer with Sauteed Veggies', protein: 20 },
  { id: 's3', name: 'Egg Bhurji (3 eggs)',                  protein: 18 },
  { id: 's4', name: 'Boiled Eggs (3 eggs) with Pepper',    protein: 18 },
  { id: 's5', name: 'Paneer Tikka (grilled, no skewer)',    protein: 22 },
  { id: 's6', name: 'Moong Dal Sprouts with Lemon',        protein: 14 },
];

// Salad — anything goes, light
export const salads = [
  { id: 'sl1', name: 'Chana Chaat' },
  { id: 'sl2', name: 'Moong Sprout Salad' },
  { id: 'sl3', name: 'Fruit Chaat (Apple, Banana, Cucumber, Grapes)' },
  { id: 'sl4', name: 'Cucumber & Tomato Kachumber' },
  { id: 'sl5', name: 'Greek Yoghurt Raita' },
  { id: 'sl6', name: 'Onion & Mint Salad' },
  { id: 'sl7', name: 'Pyaaz Ka Achaar + Cucumber Slices' },
];

// Roti/rice is made at home by Aayushi — not part of the cook's plan
