// method: 'airfryer' | 'stovetop'
// Helps plan cooking load — airfryer runs in parallel with stovetop

// Main 1 — always a non-veg chicken dish
// protein: per serving estimate for Shobhit (~200g chicken) — directional
export const nonVegMains = [
  { id: 'nv1',  name: 'Butter Chicken',               protein: 42, method: 'stovetop' },
  { id: 'nv2',  name: 'Black Pepper Chicken',          protein: 44, method: 'stovetop' },
  { id: 'nv3',  name: 'Chicken Curry',                 protein: 40, method: 'stovetop' },
  { id: 'nv4',  name: 'Chicken Masala',                protein: 40, method: 'stovetop' },
  { id: 'nv5',  name: 'Greek Yoghurt Lemon Chicken',   protein: 46, method: 'airfryer' },
  { id: 'nv6',  name: 'Chicken with Capsicum & Onion', protein: 42, method: 'airfryer' },
  { id: 'nv7',  name: 'Chicken Kathi Roll',            protein: 38, method: 'stovetop' },
  { id: 'nv8',  name: 'Chicken Roast',                 protein: 48, method: 'airfryer' },
  { id: 'nv9',  name: 'Chicken Ras',                   protein: 40, method: 'stovetop' },
  { id: 'nv10', name: 'Chicken Tikka',                 protein: 44, method: 'airfryer' },
  { id: 'nv11', name: 'Matar Pulao with Chicken Curry',protein: 40, method: 'stovetop' },
  { id: 'nv12', name: 'Chicken Biryani',               protein: 44, method: 'stovetop' },
];

// Main 2 — high-protein veg only (paneer, dal, eggs)
export const highProteinVegMains = [
  { id: 'v1',  name: 'Kadai Paneer',                  protein: 30, method: 'stovetop' },
  { id: 'v2',  name: 'Palak Paneer',                  protein: 28, method: 'stovetop' },
  { id: 'v3',  name: 'Matar Paneer',                  protein: 26, method: 'stovetop' },
  { id: 'v4',  name: 'Chilly Paneer',                 protein: 28, method: 'stovetop' },
  { id: 'v5',  name: 'Paneer Bhurji',                 protein: 30, method: 'stovetop' },
  { id: 'v6',  name: 'Rajma',                         protein: 22, method: 'stovetop' },
  { id: 'v7',  name: 'Chole',                         protein: 20, method: 'stovetop' },
  { id: 'v8',  name: 'Dal Makhani',                   protein: 20, method: 'stovetop' },
  { id: 'v9',  name: 'Moong Dal',                     protein: 18, method: 'stovetop' },
  { id: 'v10', name: 'Egg Curry',                     protein: 24, method: 'stovetop' },
  { id: 'v11', name: 'Moong Dal Chilla with Paneer',  protein: 28, method: 'stovetop' },
  { id: 'v12', name: 'Kadhi',                         protein: 16, method: 'stovetop' },
  { id: 'v13', name: 'Dosa with Paneer Filling',      protein: 24, method: 'stovetop' },
  { id: 'v14', name: 'Paneer Kathi Roll',             protein: 28, method: 'stovetop' },
];

// Side dish — quick, high-protein, veg
// Airfryer sides are preferred so stovetop stays free for mains
export const sides = [
  { id: 's1', name: 'Grilled Paneer with Sauteed Veggies', protein: 20, method: 'airfryer' },
  { id: 's2', name: 'Paneer Tikka',                         protein: 22, method: 'airfryer' },
  { id: 's3', name: 'Boiled Eggs (3 eggs) with Pepper',    protein: 18, method: 'airfryer' },
  { id: 's4', name: 'Roasted Veggies with Paneer',         protein: 18, method: 'airfryer' },
  { id: 's5', name: 'Paneer Bhurji',                        protein: 22, method: 'stovetop' },
  { id: 's6', name: 'Egg Bhurji (3 eggs)',                  protein: 18, method: 'stovetop' },
  { id: 's7', name: 'Moong Dal Sprouts with Lemon',        protein: 14, method: 'none'      },
];

// Salad — no cooking needed
export const salads = [
  { id: 'sl1', name: 'Chana Chaat' },
  { id: 'sl2', name: 'Moong Sprout Salad' },
  { id: 'sl3', name: 'Fruit Chaat (Apple, Banana, Cucumber, Grapes)' },
  { id: 'sl4', name: 'Cucumber & Tomato Kachumber' },
  { id: 'sl5', name: 'Greek Yoghurt Raita' },
  { id: 'sl6', name: 'Onion & Mint Salad' },
  { id: 'sl7', name: 'Pyaaz Ka Achaar + Cucumber Slices' },
];
