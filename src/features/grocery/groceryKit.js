import { Gr } from "../year/academicPhase.js";
export const gi = {
  skillsDone: [],
  routineSlots: {},
  hourly: Gr,
  routineTemplate: `auto`,
};
export const _i = [
  `Fruit & veg`,
  `Meat & fish`,
  `Dairy & eggs`,
  `Bakery`,
  `Cupboard`,
  `Frozen`,
  `Drinks`,
  `Snacks`,
  `Household`,
  `Toiletries`,
];
const vi = _i;
const z = (e, t, n, r, i, a, o = []) => ({
  name: e,
  category: t,
  price: n,
  unit: r,
  kcal: i,
  protein: a,
  tags: o,
});
export const yi = [
  z(`Bananas`, `Fruit & veg`, 0.95, `bunch of 5`, 525, 6, [`healthy`, `fruit`, `staple`]),
  z(`Apples`, `Fruit & veg`, 1.35, `pack of 6`, 570, 3, [`healthy`, `fruit`]),
  z(`Satsumas`, `Fruit & veg`, 1.29, `net`, 300, 3, [`healthy`, `fruit`]),
  z(`Frozen berries`, `Fruit & veg`, 2.25, `500g`, 250, 4, [`healthy`, `fruit`, `freezes`]),
  z(`Carrots`, `Fruit & veg`, 0.55, `1kg`, 400, 9, [`healthy`, `veg`, `staple`, `cheap`]),
  z(`Onions`, `Fruit & veg`, 0.85, `1kg`, 400, 11, [`healthy`, `veg`, `staple`, `cheap`]),
  z(`Potatoes`, `Fruit & veg`, 1.15, `2.5kg`, 1900, 50, [`healthy`, `veg`, `staple`, `cheap`]),
  z(`Broccoli`, `Fruit & veg`, 0.69, `head`, 100, 8, [`healthy`, `veg`]),
  z(`Frozen mixed veg`, `Fruit & veg`, 1.15, `1kg`, 450, 25, [
    `healthy`,
    `veg`,
    `freezes`,
    `cheap`,
  ]),
  z(`Salad bag`, `Fruit & veg`, 0.85, `bag`, 40, 3, [`healthy`, `veg`, `perishable`]),
  z(`Tomatoes`, `Fruit & veg`, 0.89, `pack`, 90, 4, [`healthy`, `veg`, `perishable`]),
  z(`Peppers`, `Fruit & veg`, 1.45, `pack of 3`, 90, 3, [`healthy`, `veg`]),
  z(`Garlic`, `Fruit & veg`, 0.45, `bulb`, 40, 2, [`healthy`, `veg`, `staple`]),
  z(`Spinach`, `Fruit & veg`, 1.1, `bag`, 50, 6, [`healthy`, `veg`, `perishable`]),
  z(`Mushrooms`, `Fruit & veg`, 0.95, `pack`, 60, 6, [`healthy`, `veg`]),
  z(`Chicken thighs`, `Meat & fish`, 3.29, `1kg`, 2200, 180, [`protein`, `cheap`, `freezes`]),
  z(`Chicken breast`, `Meat & fish`, 5.49, `1kg`, 1650, 310, [`protein`, `freezes`]),
  z(`Beef mince (5%)`, `Meat & fish`, 4.19, `500g`, 850, 105, [`protein`, `freezes`]),
  z(`Pork sausages`, `Meat & fish`, 1.79, `pack of 8`, 1600, 60, [`protein`, `freezes`]),
  z(`Bacon`, `Meat & fish`, 2.15, `pack`, 900, 60, [`protein`]),
  z(`Tinned tuna`, `Meat & fish`, 2.99, `4 tins`, 480, 105, [`protein`, `cupboard`, `cheap`]),
  z(`Frozen white fish`, `Meat & fish`, 3.49, `4 fillets`, 480, 90, [
    `protein`,
    `healthy`,
    `freezes`,
  ]),
  z(`Frozen prawns`, `Meat & fish`, 3.29, `250g`, 180, 45, [`protein`, `healthy`, `freezes`]),
  z(`Milk`, `Dairy & eggs`, 1.45, `4 pints`, 1200, 75, [`staple`, `perishable`]),
  z(`Eggs`, `Dairy & eggs`, 2.15, `box of 12`, 900, 78, [`protein`, `staple`, `cheap`]),
  z(`Cheddar`, `Dairy & eggs`, 2.99, `400g`, 1650, 100, [`protein`]),
  z(`Greek yoghurt`, `Dairy & eggs`, 1.85, `1kg`, 600, 90, [`protein`, `healthy`]),
  z(`Butter`, `Dairy & eggs`, 2.25, `250g`, 1800, 2, []),
  z(`Soft cheese`, `Dairy & eggs`, 1.1, `180g`, 450, 10, []),
  z(`Bread`, `Bakery`, 1.05, `800g loaf`, 1900, 70, [`staple`, `cheap`]),
  z(`Wraps`, `Bakery`, 1.1, `pack of 8`, 1200, 36, [`staple`]),
  z(`Bagels`, `Bakery`, 1.15, `pack of 5`, 1150, 45, []),
  z(`Pitta bread`, `Bakery`, 0.85, `pack of 6`, 950, 32, [`cheap`]),
  z(`Rice`, `Cupboard`, 1.85, `2kg`, 7e3, 140, [`staple`, `cheap`, `bulk`]),
  z(`Pasta`, `Cupboard`, 0.95, `1kg`, 3500, 120, [`staple`, `cheap`, `bulk`]),
  z(`Porridge oats`, `Cupboard`, 1.25, `1kg`, 3700, 110, [`staple`, `healthy`, `cheap`, `bulk`]),
  z(`Tinned tomatoes`, `Cupboard`, 0.45, `tin`, 70, 4, [`staple`, `cheap`]),
  z(`Baked beans`, `Cupboard`, 0.55, `tin`, 300, 18, [`protein`, `cheap`, `staple`]),
  z(`Chickpeas`, `Cupboard`, 0.55, `tin`, 350, 20, [`protein`, `healthy`, `cheap`]),
  z(`Red lentils`, `Cupboard`, 1.35, `500g`, 1700, 120, [`protein`, `healthy`, `cheap`, `bulk`]),
  z(`Peanut butter`, `Cupboard`, 1.55, `340g`, 2e3, 85, [`protein`, `cheap`]),
  z(`Cooking oil`, `Cupboard`, 2.45, `1L`, 8e3, 0, [`staple`]),
  z(`Stock cubes`, `Cupboard`, 0.75, `pack`, 100, 3, [`staple`, `cheap`]),
  z(`Curry paste`, `Cupboard`, 1.25, `jar`, 400, 6, []),
  z(`Pasta sauce`, `Cupboard`, 0.85, `jar`, 250, 8, [`cheap`]),
  z(`Soy sauce`, `Cupboard`, 1.1, `bottle`, 100, 8, []),
  z(`Mixed herbs`, `Cupboard`, 0.85, `jar`, 20, 1, [`staple`]),
  z(`Salt & pepper`, `Cupboard`, 1.2, `pair`, 0, 0, [`staple`]),
  z(`Sugar`, `Cupboard`, 0.95, `1kg`, 4e3, 0, []),
  z(`Tea bags`, `Cupboard`, 1.45, `160 bags`, 0, 0, [`staple`]),
  z(`Coffee`, `Cupboard`, 3.29, `200g jar`, 0, 0, []),
  z(`Frozen chips`, `Frozen`, 1.35, `1.5kg`, 2100, 30, [`cheap`, `freezes`]),
  z(`Frozen pizza`, `Frozen`, 1.75, `each`, 900, 40, []),
  z(`Frozen chicken nuggets`, `Frozen`, 2.25, `pack`, 1300, 60, []),
  z(`Ice cream`, `Frozen`, 2.15, `1L`, 1600, 20, [`treat`]),
  z(`Orange juice`, `Drinks`, 1.25, `1L`, 450, 6, []),
  z(`Squash`, `Drinks`, 0.95, `bottle`, 150, 0, [`cheap`]),
  z(`Fizzy drinks`, `Drinks`, 2.2, `6 cans`, 800, 0, [`treat`]),
  z(`Energy drinks`, `Drinks`, 3.5, `4 pack`, 450, 0, [`treat`]),
  z(`Crisps`, `Snacks`, 1.65, `multipack`, 1300, 15, [`treat`, `snack`]),
  z(`Chocolate`, `Snacks`, 1.35, `sharing bar`, 1200, 12, [`treat`, `snack`]),
  z(`Biscuits`, `Snacks`, 0.95, `pack`, 1400, 15, [`treat`, `snack`]),
  z(`Cereal bars`, `Snacks`, 1.75, `pack of 6`, 700, 10, [`snack`]),
  z(`Nuts`, `Snacks`, 2.25, `200g`, 1200, 40, [`protein`, `healthy`, `snack`]),
  z(`Popcorn`, `Snacks`, 1.15, `bag`, 500, 8, [`snack`]),
  z(`Washing up liquid`, `Household`, 1.05, `bottle`, 0, 0, [`household`]),
  z(`Bin bags`, `Household`, 1.35, `roll`, 0, 0, [`household`]),
  z(`Kitchen roll`, `Household`, 1.45, `2 rolls`, 0, 0, [`household`]),
  z(`Cling film / foil`, `Household`, 1.2, `roll`, 0, 0, [`household`]),
  z(`Laundry detergent`, `Household`, 3.5, `bottle`, 0, 0, [`household`]),
  z(`Surface cleaner`, `Household`, 1.25, `spray`, 0, 0, [`household`]),
  z(`Sponges`, `Household`, 0.85, `pack`, 0, 0, [`household`]),
  z(`Toilet roll`, `Household`, 3.25, `9 rolls`, 0, 0, [`household`, `essential`]),
  z(`Freezer bags`, `Household`, 1.05, `pack`, 0, 0, [`household`]),
  z(`Shower gel`, `Toiletries`, 1.15, `bottle`, 0, 0, [`toiletries`]),
  z(`Shampoo`, `Toiletries`, 1.35, `bottle`, 0, 0, [`toiletries`]),
  z(`Toothpaste`, `Toiletries`, 1.05, `tube`, 0, 0, [`toiletries`, `essential`]),
  z(`Deodorant`, `Toiletries`, 1.25, `each`, 0, 0, [`toiletries`]),
  z(`Paracetamol`, `Toiletries`, 0.55, `pack`, 0, 0, [`toiletries`, `essential`]),
];
export const bi = Object.fromEntries(yi.map((e) => [e.name, e]));
export const xi = [
  {
    name: `Aldi`,
    index: 0.93,
    note: `Usually cheapest; smaller range, no delivery`,
  },
  {
    name: `Lidl`,
    index: 0.94,
    note: `Line-ball with Aldi; better bakery`,
  },
  {
    name: `Asda`,
    index: 1.02,
    note: `Cheapest of the big four, large stores`,
  },
  {
    name: `Morrisons`,
    index: 1.05,
    note: `Good fresh counters, mid-priced`,
  },
  {
    name: `Tesco`,
    index: 1.08,
    note: `Everywhere, and Clubcard prices close the gap`,
  },
  {
    name: `Sainsbury's`,
    index: 1.11,
    note: `Dearest of the six; Nectar prices help`,
  },
];
const Si = (e, t, n, r, i, a) => ({
  id: e,
  name: t,
  blurb: n,
  icon: r,
  tone: i,
  items: a,
});
export const Ci = [
  Si(
    `essentials`,
    `Student essentials`,
    `The baseline week. Everything you'd notice the absence of.`,
    `Basket`,
    `cobalt`,
    {
      Milk: 1,
      Eggs: 1,
      Bread: 1,
      Pasta: 1,
      Rice: 1,
      "Tinned tomatoes": 3,
      Onions: 1,
      Carrots: 1,
      "Chicken thighs": 1,
      "Frozen mixed veg": 1,
      Cheddar: 1,
      "Porridge oats": 1,
      Bananas: 1,
      "Cooking oil": 1,
      "Tea bags": 1,
    },
  ),
  Si(
    `cheap_week`,
    `Cheap week`,
    `A full week under £20 without living on beans. Rice, lentils, eggs and frozen veg do the work.`,
    `PiggyBank`,
    `mint`,
    {
      Rice: 1,
      Pasta: 1,
      "Red lentils": 1,
      Eggs: 1,
      "Baked beans": 4,
      "Tinned tomatoes": 4,
      Onions: 1,
      Carrots: 1,
      Potatoes: 1,
      "Frozen mixed veg": 1,
      Bread: 1,
      Milk: 1,
      "Porridge oats": 1,
      Bananas: 1,
    },
  ),
  Si(
    `healthy_week`,
    `Healthy week`,
    `More veg, more protein, less of everything that comes in a multipack.`,
    `Heart`,
    `mint`,
    {
      "Chicken breast": 1,
      "Frozen white fish": 1,
      Eggs: 1,
      "Greek yoghurt": 1,
      Spinach: 1,
      Broccoli: 1,
      Peppers: 1,
      Tomatoes: 1,
      "Frozen berries": 1,
      "Porridge oats": 1,
      Rice: 1,
      Nuts: 1,
      Bananas: 1,
      Apples: 1,
    },
  ),
  Si(
    `gym_bulk`,
    `Gym bulk`,
    `Built around protein per pound, not per gram. This is the cheap way to eat for training.`,
    `Dumbbell`,
    `amber`,
    {
      "Chicken thighs": 2,
      Eggs: 2,
      "Greek yoghurt": 2,
      "Tinned tuna": 1,
      "Peanut butter": 1,
      Rice: 1,
      "Porridge oats": 1,
      Milk: 2,
      "Frozen mixed veg": 1,
      Bananas: 2,
      Nuts: 1,
      "Beef mince (5%)": 1,
    },
  ),
  Si(
    `exam_week`,
    `Exam week`,
    `Nothing that needs cooking when you've no attention left. Assembled, not prepared.`,
    `BookOpen`,
    `coral`,
    {
      Wraps: 1,
      "Tinned tuna": 1,
      "Greek yoghurt": 1,
      Bananas: 1,
      Nuts: 1,
      "Frozen pizza": 2,
      "Cereal bars": 1,
      Eggs: 1,
      Bread: 1,
      Milk: 1,
      "Salad bag": 1,
      Coffee: 1,
      "Frozen chips": 1,
    },
  ),
  Si(
    `meal_prep`,
    `Meal prep kit`,
    `One Sunday, five dinners. Everything here batches and freezes.`,
    `Layers`,
    `skyblue`,
    {
      "Chicken thighs": 2,
      Rice: 1,
      "Tinned tomatoes": 4,
      Onions: 1,
      Peppers: 1,
      "Frozen mixed veg": 1,
      "Red lentils": 1,
      "Curry paste": 1,
      "Stock cubes": 1,
      "Freezer bags": 1,
      "Cooking oil": 1,
    },
  ),
  Si(
    `house_clean`,
    `House cleaning`,
    `The shared-house shop nobody volunteers for. Split it and it's £2 each.`,
    `Sparkles`,
    `cobalt`,
    {
      "Washing up liquid": 1,
      "Bin bags": 1,
      "Kitchen roll": 1,
      "Surface cleaner": 1,
      Sponges: 1,
      "Laundry detergent": 1,
      "Toilet roll": 1,
      "Cling film / foil": 1,
    },
  ),
  Si(
    `first_year`,
    `First year starter pack`,
    `Everything a kitchen needs on day one that nobody tells you to buy.`,
    `GraduationCap`,
    `amber`,
    {
      "Cooking oil": 1,
      "Salt & pepper": 1,
      "Mixed herbs": 1,
      "Stock cubes": 1,
      Rice: 1,
      Pasta: 1,
      "Tinned tomatoes": 3,
      "Washing up liquid": 1,
      Sponges: 1,
      "Bin bags": 1,
      "Kitchen roll": 1,
      "Toilet roll": 1,
      "Cling film / foil": 1,
      "Tea bags": 1,
      Sugar: 1,
    },
  ),
];
export const wi = [
  {
    id: `moving_in`,
    name: `Moving in`,
    blurb: `The first shop in a new place, before the kitchen has anything in it.`,
    items: [
      `Bin bags`,
      `Toilet roll`,
      `Washing up liquid`,
      `Sponges`,
      `Kitchen roll`,
      `Cooking oil`,
      `Salt & pepper`,
      `Tea bags`,
      `Milk`,
      `Bread`,
      `Pasta`,
      `Tinned tomatoes`,
    ],
  },
  {
    id: `moving_out`,
    name: `Moving out`,
    blurb: `What to use up, and the cleaning kit for getting the deposit back.`,
    items: [`Surface cleaner`, `Bin bags`, `Sponges`, `Kitchen roll`, `Laundry detergent`],
  },
  {
    id: `freshers`,
    name: `Freshers week`,
    blurb: `Enough to survive the week without a £40 delivery at 2am.`,
    items: [
      `Bread`,
      `Eggs`,
      `Milk`,
      `Frozen pizza`,
      `Squash`,
      `Paracetamol`,
      `Crisps`,
      `Bananas`,
      `Porridge oats`,
    ],
  },
  {
    id: `house_party`,
    name: `House party`,
    blurb: `The shared-cost list. Assign it and nobody buys four bags of ice.`,
    items: [
      `Crisps`,
      `Popcorn`,
      `Fizzy drinks`,
      `Bin bags`,
      `Kitchen roll`,
      `Pitta bread`,
      `Soft cheese`,
    ],
  },
  {
    id: `kitchen_essentials`,
    name: `Kitchen essentials`,
    blurb: `The cupboard staples every other recipe assumes you already have.`,
    items: [
      `Cooking oil`,
      `Salt & pepper`,
      `Mixed herbs`,
      `Stock cubes`,
      `Soy sauce`,
      `Garlic`,
      `Onions`,
      `Rice`,
      `Pasta`,
    ],
  },
  {
    id: `exam_survival`,
    name: `Exam survival shop`,
    blurb: `Food that happens without a decision, for the fortnight you have none left.`,
    items: [
      `Wraps`,
      `Tinned tuna`,
      `Greek yoghurt`,
      `Bananas`,
      `Nuts`,
      `Cereal bars`,
      `Coffee`,
      `Frozen pizza`,
    ],
  },
  {
    id: `healthy_eating`,
    name: `Healthy eating`,
    blurb: `The short list that moves the needle: protein, veg, and something to put it on.`,
    items: [
      `Chicken breast`,
      `Eggs`,
      `Greek yoghurt`,
      `Spinach`,
      `Broccoli`,
      `Frozen berries`,
      `Porridge oats`,
      `Rice`,
      `Apples`,
    ],
  },
  {
    id: `cleaning`,
    name: `Cleaning supplies`,
    blurb: `A full restock. Buy it once a term and forget it.`,
    items: [
      `Surface cleaner`,
      `Washing up liquid`,
      `Sponges`,
      `Bin bags`,
      `Laundry detergent`,
      `Kitchen roll`,
      `Toilet roll`,
    ],
  },
];
const Ti = (e, t, n, r, i, a, o) => ({
  id: e,
  name: t,
  tag: n,
  minutes: r,
  serves: i,
  keeps: a,
  items: o,
});
export const Ei = [
  Ti(`chilli`, `Chilli & rice`, `Batch`, 35, 4, 3, {
    "Beef mince (5%)": 1,
    "Tinned tomatoes": 2,
    Onions: 0.2,
    Peppers: 0.3,
    Rice: 0.25,
    "Stock cubes": 0.1,
  }),
  Ti(`curry`, `Chickpea curry`, `Veggie`, 30, 4, 3, {
    Chickpeas: 2,
    "Tinned tomatoes": 1,
    "Curry paste": 0.5,
    Onions: 0.2,
    Rice: 0.25,
    Spinach: 0.5,
  }),
  Ti(`stirfry`, `Chicken stir fry`, `Fast`, 20, 2, 1, {
    "Chicken thighs": 0.3,
    "Frozen mixed veg": 0.3,
    Rice: 0.15,
    "Soy sauce": 0.2,
    Garlic: 0.2,
  }),
  Ti(`bolognese`, `Lentil bolognese`, `Veggie`, 30, 4, 3, {
    "Red lentils": 0.5,
    "Tinned tomatoes": 2,
    Onions: 0.2,
    Carrots: 0.2,
    Pasta: 0.25,
    "Mixed herbs": 0.1,
  }),
  Ti(`tunapasta`, `Tuna pasta bake`, `Fast`, 25, 3, 2, {
    "Tinned tuna": 0.5,
    Pasta: 0.25,
    "Pasta sauce": 1,
    Cheddar: 0.25,
    "Frozen mixed veg": 0.2,
  }),
  Ti(`fishchips`, `Fish, chips & peas`, `Fast`, 25, 2, 0, {
    "Frozen white fish": 0.5,
    "Frozen chips": 0.35,
    "Frozen mixed veg": 0.2,
  }),
  Ti(`eggfried`, `Egg fried rice`, `Cheap`, 15, 2, 0, {
    Eggs: 0.33,
    Rice: 0.15,
    "Frozen mixed veg": 0.2,
    "Soy sauce": 0.2,
  }),
  Ti(`jacket`, `Jacket potato & beans`, `Cheap`, 55, 2, 0, {
    Potatoes: 0.25,
    "Baked beans": 1,
    Cheddar: 0.15,
  }),
  Ti(`fajitas`, `Chicken fajitas`, `Sharing`, 25, 3, 1, {
    "Chicken breast": 0.3,
    Wraps: 0.5,
    Peppers: 0.66,
    Onions: 0.2,
    Cheddar: 0.2,
  }),
  Ti(`soup`, `Lentil & carrot soup`, `Cheap`, 30, 4, 3, {
    "Red lentils": 0.4,
    Carrots: 0.4,
    Onions: 0.2,
    "Stock cubes": 0.2,
    Bread: 0.5,
  }),
  Ti(`omelette`, `Omelette & salad`, `Fast`, 12, 1, 0, {
    Eggs: 0.25,
    Cheddar: 0.1,
    "Salad bag": 0.5,
    Tomatoes: 0.3,
  }),
  Ti(`sausagemash`, `Sausage & mash`, `Comfort`, 35, 3, 1, {
    "Pork sausages": 0.5,
    Potatoes: 0.3,
    "Frozen mixed veg": 0.2,
    "Stock cubes": 0.1,
  }),
  Ti(`porridge`, `Porridge & banana`, `Breakfast`, 5, 1, 0, {
    "Porridge oats": 0.08,
    Milk: 0.1,
    Bananas: 0.2,
  }),
  Ti(`wrap`, `Tuna & salad wrap`, `Lunch`, 8, 1, 0, {
    "Tinned tuna": 0.25,
    Wraps: 0.25,
    "Salad bag": 0.4,
    Tomatoes: 0.3,
  }),
  Ti(`prawnpasta`, `Garlic prawn pasta`, `Fast`, 20, 2, 0, {
    "Frozen prawns": 0.5,
    Pasta: 0.2,
    Garlic: 0.3,
    Tomatoes: 0.5,
  }),
  Ti(`shakshuka`, `Shakshuka`, `Veggie`, 25, 2, 0, {
    Eggs: 0.33,
    "Tinned tomatoes": 1,
    Peppers: 0.33,
    Onions: 0.2,
    Bread: 0.4,
  }),
];
const Di = {
  "Chicken breast": {
    cheaper: `Chicken thighs`,
    why: `Thighs are roughly 40% cheaper per kilo and harder to overcook.`,
  },
  "Beef mince (5%)": {
    cheaper: `Red lentils`,
    why: `Half the mince, half lentils — same texture, a third of the cost.`,
  },
  "Frozen berries": {
    cheaper: `Bananas`,
    why: `Bananas are the cheapest fruit per portion by a distance.`,
  },
  "Fizzy drinks": {
    cheaper: `Squash`,
    healthier: `Squash`,
    why: `A bottle of squash is about eight cans' worth for a quarter of the price.`,
  },
  "Energy drinks": {
    cheaper: `Coffee`,
    healthier: `Coffee`,
    why: `A jar of coffee is roughly 60 cups. Four energy drinks is one.`,
  },
  Crisps: {
    healthier: `Popcorn`,
    why: `Popcorn is about a third of the calories for the same bag-sized habit.`,
  },
  Chocolate: {
    healthier: `Nuts`,
    why: `Nuts carry protein and actually fill you up.`,
  },
  "Frozen chicken nuggets": {
    healthier: `Frozen white fish`,
    why: `Similar effort, roughly double the protein.`,
  },
  "Frozen pizza": {
    healthier: `Wraps`,
    why: `Wraps plus whatever's in the fridge is faster than the oven takes to heat.`,
  },
  "Orange juice": {
    cheaper: `Squash`,
    why: `Juice is one of the most expensive ways to buy sugar.`,
  },
  Bacon: {
    cheaper: `Eggs`,
    why: `Eggs are the cheapest protein in the shop, by weight and by portion.`,
  },
  Bagels: {
    cheaper: `Bread`,
    why: `A loaf is about the same money for twice the servings.`,
  },
};
const Oi = {
  Pasta: [`Pasta sauce`, `Cheddar`],
  Rice: [`Soy sauce`, `Frozen mixed veg`],
  "Tinned tomatoes": [`Onions`, `Garlic`],
  Eggs: [`Bread`, `Milk`],
  "Chicken thighs": [`Rice`, `Frozen mixed veg`],
  Potatoes: [`Baked beans`, `Cheddar`],
  "Red lentils": [`Stock cubes`, `Carrots`],
  Wraps: [`Salad bag`, `Cheddar`],
};
const ki = [
  `Bin bags`,
  `Toilet roll`,
  `Washing up liquid`,
  `Milk`,
  `Cooking oil`,
  `Stock cubes`,
  `Toothpaste`,
  `Kitchen roll`,
];
export const Ai = [
  `Rice`,
  `Pasta`,
  `Porridge oats`,
  `Tinned tomatoes`,
  `Baked beans`,
  `Cooking oil`,
  `Milk`,
  `Eggs`,
  `Bread`,
  `Butter`,
  `Tea bags`,
  `Toilet roll`,
  `Bin bags`,
  `Washing up liquid`,
];
export const ji = [`In stock`, `Running low`, `Out`];
export const Mi = [
  `Fresh food shop`,
  `Weekly shop`,
  `Monthly essentials`,
  `Meal prep Sunday`,
  `Exam week shop`,
  `Placement week shop`,
  `House essentials`,
  `Holiday shop`,
];
export const Ni = [`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`];
export const Pi = {
  weeklyBudget: 35,
  homeStore: `Aldi`,
  housemates: [`You`, `Sam`, `Priya`],
  lists: [
    {
      id: 1,
      name: `Weekly shop`,
      type: `Weekly shop`,
      date: `2026-07-24`,
      notes: ``,
      archived: false,
      done: false,
      assigned: {},
      items: {
        Milk: 1,
        Eggs: 1,
        Bread: 1,
        "Chicken thighs": 1,
        Rice: 1,
        "Frozen mixed veg": 1,
        Bananas: 1,
        Cheddar: 1,
        "Tinned tomatoes": 3,
        Onions: 1,
      },
      ticked: [`Bananas`],
    },
    {
      id: 2,
      name: `House essentials`,
      type: `House essentials`,
      date: `2026-07-27`,
      notes: `Split three ways`,
      archived: false,
      done: false,
      assigned: {
        "Toilet roll": `Sam`,
        "Bin bags": `Priya`,
      },
      items: {
        "Toilet roll": 1,
        "Bin bags": 1,
        "Washing up liquid": 1,
        "Kitchen roll": 1,
        "Laundry detergent": 1,
      },
      ticked: [],
    },
  ],
  pantry: {
    Rice: `Running low`,
    Pasta: `In stock`,
    "Porridge oats": `In stock`,
    "Tinned tomatoes": `In stock`,
    "Baked beans": `Out`,
    "Cooking oil": `In stock`,
    Milk: `Running low`,
    Eggs: `In stock`,
    Bread: `Out`,
    Butter: `In stock`,
    "Tea bags": `In stock`,
    "Toilet roll": `Running low`,
    "Bin bags": `Out`,
    "Washing up liquid": `In stock`,
  },
  meals: {},
  history: [
    {
      id: 101,
      name: `Weekly shop`,
      date: `2026-07-17`,
      total: 31.4,
      items: 14,
    },
    {
      id: 102,
      name: `Weekly shop`,
      date: `2026-07-10`,
      total: 28.75,
      items: 12,
    },
    {
      id: 103,
      name: `Meal prep Sunday`,
      date: `2026-07-06`,
      total: 22.1,
      items: 11,
    },
    {
      id: 104,
      name: `Weekly shop`,
      date: `2026-07-03`,
      total: 26.9,
      items: 13,
    },
  ],
};
const Fi = 864e5;
export const B = (e) => `£${(Math.round(e * 100) / 100).toFixed(2)}`;
const Ii = (e, t) => Math.round((new Date(e) - new Date(t)) / Fi);
const Li = (e, t = (e) => e) => e.reduce((e, n) => e + t(n), 0);
const Ri = (e) => bi[e]?.price || 0;
export const zi = (e) => Li(Object.entries(e?.items || {}), ([e, t]) => Ri(e) * t);
export const Bi = (e) => Object.keys(e?.items || {}).length;
export const Vi = (e) => {
  let t = Bi(e),
    n = (e?.ticked || []).filter((t) => e.items[t] != null).length;
  return {
    done: n,
    total: t,
    pct: t ? Math.round((n / t) * 100) : 0,
  };
};
export const Hi = (e) => {
  let t = Object.entries(e?.items || {});
  return {
    kcal: Math.round(Li(t, ([e, t]) => (bi[e]?.kcal || 0) * t)),
    protein: Math.round(Li(t, ([e, t]) => (bi[e]?.protein || 0) * t)),
  };
};
export function Ui(props) {
  let t = {};
  Object.entries(props?.items || {}).forEach(([e, n]) => {
    let r = bi[e]?.category || `Cupboard`;
    (t[r] = t[r] || []).push({
      name: e,
      qty: n,
    });
  });
  return vi
    .filter((e) => t[e])
    .map((e) => ({
      category: e,
      items: t[e].sort((e, t) => e.name.localeCompare(t.name)),
    }));
}
export function Wi(e, t) {
  let n = zi(e),
    r = xi
      .map((e) => ({
        ...e,
        total: n * e.index,
      }))
      .sort((e, t) => e.total - t.total),
    i = r[0],
    a = r.find((e) => e.name === t) || i;
  return {
    rows: r,
    cheapest: i,
    home: a,
    saving: Math.max(0, a.total - i.total),
    dearest: r[r.length - 1],
    spread: r[r.length - 1].total - i.total,
  };
}
export function Gi(props) {
  let t = Object.entries(props || {});
  return {
    out: t.filter(([, e]) => e === `Out`).map(([e]) => e),
    low: t.filter(([, e]) => e === `Running low`).map(([e]) => e),
    stocked: t.filter(([, e]) => e === `In stock`).map(([e]) => e),
  };
}
export function Ki(e, t) {
  let { stocked } = Gi(t),
    r = {},
    i = [];
  Object.entries(e).forEach(([e, t]) => {
    if (stocked.includes(e)) {
      i.push(e);
      return;
    }
    r[e] = t;
  });
  return {
    items: r,
    skipped: i,
  };
}
export function qi(e, t) {
  let n = Object.entries(e || {})
      .filter(([, e]) => e)
      .map(([e, t]) => ({
        day: e,
        meal: Ei.find((e) => e.id === t),
      }))
      .filter((e) => e.meal),
    r = {};
  n.forEach(({ meal }) => {
    Object.entries(meal.items).forEach(([e, t]) => {
      r[e] = Math.round(((r[e] || 0) + t) * 100) / 100;
    });
  });
  let i = Object.fromEntries(Object.entries(r).map(([e, t]) => [e, Math.max(1, Math.ceil(t))])),
    { items, skipped } = Ki(i, t),
    s = Li(n, (e) => e.meal.serves),
    c = Li(n, (e) => e.meal.keeps),
    l = Hi({
      items: i,
    });
  return {
    chosen: n,
    items: items,
    skipped: skipped,
    cost: Li(Object.entries(items), ([e, t]) => Ri(e) * t),
    servings: s,
    leftovers: c,
    kcalPerServing: s ? Math.round(l.kcal / s) : 0,
    proteinPerServing: s ? Math.round(l.protein / s) : 0,
    minutes: Li(n, (e) => e.meal.minutes),
  };
}
export function Ji(e, t, n = `cheaper`) {
  let r = Object.keys(e?.items || {}),
    i = [];
  r.forEach((e) => {
    let t = Di[e];
    if (!t) {
      return;
    }
    let a = n === `healthier` ? t.healthier || null : t.cheaper || null;
    if (!a || r.includes(a)) {
      return;
    }
    let o = Ri(e) - Ri(a);
    i.push({
      kind: `swap`,
      from: e,
      to: a,
      why: t.why,
      saving: n === `cheaper` ? o : 0,
    });
  });
  r.forEach((e) => {
    (Oi[e] || []).forEach((t) => {
      if (!(r.includes(t) || i.some((e) => e.to === t))) {
        i.push({
          kind: `pair`,
          from: e,
          to: t,
          why: `${e} without ${t.toLowerCase()} is a meal you won't end up cooking.`,
          saving: 0,
        });
      }
    });
  });
  let { stocked: a } = Gi(t);
  ki.forEach((e) => {
    if (!(r.includes(e) || a.includes(e) || i.some((t) => t.to === e))) {
      i.push({
        kind: `forgotten`,
        to: e,
        why: `One of the things most often noticed once you're home.`,
        saving: 0,
      });
    }
  });
  r.forEach((e) => {
    let t = bi[e];
    if (!(!t || !t.tags.includes(`bulk`) || i.some((t) => t.kind === `bulk` && t.to === e))) {
      i.push({
        kind: `bulk`,
        to: e,
        why: `${e} keeps for months and the big bag is usually a third cheaper per kilo.`,
        saving: 0,
      });
    }
  });
  return i.slice(0, 8);
}
const Yi = (e, t, n) =>
  Li(
    (e || []).filter((e) => {
      let r = -Ii(e.date, t);
      return r >= 0 && r < n;
    }),
    (e) => e.total,
  );
export function Xi(e, t) {
  let n = Yi(e, t, 28),
    r = Yi(e, t, 56) - n;
  return {
    recent: n,
    prior: r,
    changePct: r > 0 ? Math.round(((n - r) / r) * 100) : 0,
  };
}
export function Zi(e, t) {
  let n = (e.lists || []).filter((e) => !e.archived).filter((e) => !e.done),
    r = Xi(e.history, t),
    { out } = Gi(e.pantry),
    a = Yi(e.history, t, 7),
    o = e.weeklyBudget || 0,
    s = [
      {
        key: `planning`,
        label: `Planning ahead`,
        weight: 25,
        score: Math.min(100, n.length * 50),
        detail: n.length
          ? `${n.length} shop${n.length === 1 ? `` : `s`} planned`
          : `Nothing planned`,
      },
      {
        key: `budget`,
        label: `Inside budget`,
        weight: 30,
        score:
          o > 0
            ? a === 0
              ? 70
              : Math.max(0, Math.min(100, Math.round((1 - (a - o) / o) * 100)))
            : 50,
        detail: o > 0 ? `${B(a)} against ${B(o)} a week` : `No weekly budget set`,
      },
      {
        key: `pantry`,
        label: `Cupboard known`,
        weight: 15,
        score: Math.min(100, Object.keys(e.pantry || {}).length * 8),
        detail: `${Object.keys(e.pantry || {}).length} staples tracked, ${out.length} out`,
      },
      {
        key: `meals`,
        label: `Meals decided`,
        weight: 20,
        score: Math.min(100, Object.values(e.meals || {}).filter(Boolean).length * 15),
        detail: `${Object.values(e.meals || {}).filter(Boolean).length} of 7 days planned`,
      },
      {
        key: `trend`,
        label: `Spending steady`,
        weight: 10,
        score: r.prior === 0 ? 60 : Math.max(0, Math.min(100, 100 - r.changePct * 2)),
        detail:
          r.prior === 0
            ? `Not enough history yet`
            : `${r.changePct >= 0 ? `+` : ``}${r.changePct}% against the month before`,
      },
    ],
    c = Math.round(Li(s, (e) => e.score * e.weight) / Li(s, (e) => e.weight));
  return {
    total: c,
    band: c >= 80 ? `Sorted` : c >= 60 ? `Steady` : c >= 40 ? `Getting there` : `Needs a plan`,
    parts: s,
  };
}
export function Qi(e, t) {
  let n = [],
    r = (e.lists || []).filter((e) => !e.archived && !e.done),
    i = e.weeklyBudget || 0,
    a = Xi(e.history, t),
    { out: o, low } = Gi(e.pantry),
    c = Yi(e.history, t, 7),
    l = Yi(e.history, t, 28);
  if (
    (a.prior > 0 && a.changePct >= 12
      ? n.push({
          tone: `warning`,
          icon: `trend`,
          text: `You've spent ${a.changePct}% more on groceries this month than last — ${B(a.recent)} against ${B(a.prior)}.`,
        })
      : a.prior > 0 &&
        a.changePct <= -12 &&
        n.push({
          tone: `positive`,
          icon: `trend`,
          text: `Grocery spending is down ${Math.abs(a.changePct)}% on last month. That's ${B(a.prior - a.recent)} you didn't spend.`,
        }),
    i > 0)
  ) {
    let e = i * 4;
    if (c > i) {
      n.push({
        tone: `warning`,
        icon: `money`,
        text: `You've already spent ${B(c)} on food this week — ${B(c - i)} past your ${B(i)} budget, before anything still on a list.`,
      });
    } else {
      if (l > 0 && l < e * 0.9) {
        n.push({
          tone: `positive`,
          icon: `money`,
          text: `Spending is running about ${B(e - l)} under budget across the month so far.`,
        });
      }
    }
  }
  r.forEach((e) => {
    let t = zi(e);
    if (i > 0 && t > i * 1.1) {
      n.push({
        tone: `warning`,
        icon: `list`,
        text: `"${e.name}" comes to ${B(t)} — ${B(t - i)} above your weekly budget.`,
        listId: e.id,
      });
    }
  });
  let u = r.filter((e) => e.date).sort((e, t) => new Date(e.date) - new Date(t.date))[0];
  if (u) {
    let e = Ii(u.date, t);
    if (e === 0) {
      n.push({
        tone: `info`,
        icon: `calendar`,
        text: `Your ${u.name.toLowerCase()} is today.`,
        listId: u.id,
      });
    } else {
      if (e === 1) {
        n.push({
          tone: `info`,
          icon: `calendar`,
          text: `Your planned grocery shop is tomorrow.`,
          listId: u.id,
        });
      } else {
        if (e < 0) {
          n.push({
            tone: `warning`,
            icon: `calendar`,
            text: `"${u.name}" was planned for ${Math.abs(e)} days ago and hasn't been marked done.`,
            listId: u.id,
          });
        }
      }
    }
  } else {
    if (r.length === 0) {
      n.push({
        tone: `warning`,
        icon: `calendar`,
        text: `Nothing planned. A shop without a list is the one that costs the most.`,
      });
    }
  }
  let d = [...(e.history || [])].sort((e, t) => new Date(t.date) - new Date(e.date))[0];
  if (d) {
    let e = -Ii(d.date, t);
    if (e >= 10) {
      n.push({
        tone: `warning`,
        icon: `calendar`,
        text: `It's been ${e} days since your last shop — you may need to plan the next one.`,
      });
    }
  }
  if (o.length >= 2) {
    n.push({
      tone: `warning`,
      icon: `pantry`,
      text: `You're out of ${o
        .slice(0, 3)
        .map((e) => e.toLowerCase())
        .join(`, `)}${o.length > 3 ? ` and ${o.length - 3} more` : ``}.`,
    });
  } else {
    if (o.length === 1) {
      n.push({
        tone: `warning`,
        icon: `pantry`,
        text: `You're out of ${o[0].toLowerCase()}.`,
      });
    }
  }
  if (low.length >= 3) {
    n.push({
      tone: `info`,
      icon: `pantry`,
      text: `Running low on ${low
        .slice(0, 3)
        .map((e) => e.toLowerCase())
        .join(`, `)}.`,
    });
  }
  let f = r.flatMap((e) => Object.keys(e.items || {})),
    p = f.filter((e) => (bi[e]?.tags || []).some((e) => e === `fruit` || e === `veg`)).length,
    m = f.filter((e) => (bi[e]?.tags || []).includes(`snack`)).length;
  if (f.length >= 6 && p <= 1) {
    n.push({
      tone: `warning`,
      icon: `health`,
      text: `There's almost no fruit or veg on your current lists. Frozen counts, and it's the cheapest way to fix this.`,
    });
  }
  if (m >= 3) {
    n.push({
      tone: `warning`,
      icon: `health`,
      text: `${m} snack items across your lists. They're rarely the biggest line, but they're usually the easiest one to cut.`,
    });
  }
  let h = r.sort((e, t) => zi(t) - zi(e))[0];
  if (h && Bi(h) >= 5) {
    let t = Wi(h, e.homeStore);
    if (t.saving >= 2) {
      n.push({
        tone: `info`,
        icon: `store`,
        text: `"${h.name}" would be about ${B(t.saving)} cheaper at ${t.cheapest.name} than at ${e.homeStore}.`,
        listId: h.id,
      });
    }
  }
  let g = Object.values(e.meals || {}).filter(Boolean).length;
  if (g === 0) {
    n.push({
      tone: `info`,
      icon: `meal`,
      text: `No meals planned this week. Deciding them first is the single change that cuts a food bill most.`,
    });
  } else {
    if (g >= 5) {
      n.push({
        tone: `positive`,
        icon: `meal`,
        text: `${g} of 7 dinners decided. That's most of the week's thinking already done.`,
      });
    }
  }
  let _ = {
    warning: 0,
    info: 1,
    positive: 2,
  };
  return n.sort((e, t) => _[e.tone] - _[t.tone]).slice(0, 6);
}
