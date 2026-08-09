/**
 * Exotic Taste menu data.
 * Single source of truth — edit prices/items here.
 * `portion` is optional. Only items with confirmed prices are listed.
 * `sensory` / `ingredients` / `moods` are editorial metadata used by the UI.
 */

export type Mood = "spicy" | "comforting" | "crispy" | "rich" | "light" | "cold";

export type MenuItem = {
  name: string;
  price: number;
  portion?: string;
  description?: string;
  /** Short sensory descriptors, e.g. ["smoky", "rich", "spiced"] */
  sensory?: string[];
  /** Main components, shown as editorial annotations */
  ingredients?: string[];
  moods?: Mood[];
};

export type MenuCategory = {
  id: string;
  title: string;
  /** Layout personality used by the menu page */
  layout: "list" | "cards" | "type" | "stack" | "casual" | "gallery";
  kicker?: string;
  note?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters & Chaat",
    layout: "list",
    kicker: "Begin loudly",
    items: [
      {
        name: "Mixed Pakoda",
        portion: "12 pcs",
        price: 199,
        sensory: ["crisp", "hot", "salted"],
        ingredients: ["Onion", "Potato", "Besan", "Chilli"],
        moods: ["crispy", "spicy"],
      },
      {
        name: "Plain Bread Pakoda",
        portion: "8 pcs",
        price: 129,
        sensory: ["crunchy", "simple"],
        ingredients: ["Bread", "Besan"],
        moods: ["crispy", "comforting"],
      },
      {
        name: "Bread Pakoda",
        portion: "2 pcs",
        price: 119,
        sensory: ["crisp", "stuffed"],
        ingredients: ["Bread", "Aloo", "Besan"],
        moods: ["crispy"],
      },
      {
        name: "Healthy Kala Chana Chaat",
        price: 149,
        sensory: ["tangy", "fresh", "protein"],
        ingredients: ["Kala chana", "Onion", "Lime"],
        moods: ["light"],
      },
      {
        name: "Street Style Chole Chaat",
        price: 159,
        sensory: ["sharp", "sweet", "spiced"],
        ingredients: ["Chole", "Chutney", "Sev", "Lime"],
        moods: ["spicy", "light"],
      },
      {
        name: "Dal Tadka",
        price: 269,
        sensory: ["smoky", "slow", "buttery"],
        ingredients: ["Toor dal", "Ghee", "Jeera", "Chilli"],
        moods: ["comforting", "rich"],
      },
      {
        name: "Aloo Bread Roll",
        portion: "3 pcs",
        price: 149,
        sensory: ["crisp", "soft centre"],
        ingredients: ["Bread", "Aloo", "Masala"],
        moods: ["crispy"],
      },
      {
        name: "Aloo Pyaaz Bhajiya",
        portion: "10 pcs",
        price: 149,
        sensory: ["crunchy", "sweet onion"],
        ingredients: ["Onion", "Aloo", "Besan"],
        moods: ["crispy"],
      },
      {
        name: "Potato Cheese Balls",
        portion: "6 pcs",
        price: 159,
        sensory: ["molten", "crisp shell"],
        ingredients: ["Potato", "Cheese", "Herbs"],
        moods: ["crispy", "rich"],
      },
      {
        name: "Vegetable Cutlets",
        portion: "10 pcs",
        price: 129,
        sensory: ["crisp", "herby"],
        ingredients: ["Beans", "Carrot", "Potato"],
        moods: ["crispy", "light"],
      },
      {
        name: "Exotic Chole Bhature",
        price: 229,
        sensory: ["puffed", "spiced", "generous"],
        ingredients: ["Chole", "Maida", "Onion", "Lime"],
        moods: ["comforting", "spicy"],
      },
    ],
  },
  {
    id: "thalis",
    title: "Thalis",
    layout: "cards",
    kicker: "The whole table on one plate",
    items: [
      {
        name: "Exotic Chole Thali",
        price: 329,
        sensory: ["complete", "spiced"],
        ingredients: ["Chole", "Rice", "Roti", "Salad"],
        moods: ["comforting", "spicy"],
      },
      {
        name: "Exotic Executive Thali",
        price: 339,
        sensory: ["balanced", "generous"],
        ingredients: ["Sabzi", "Dal", "Rice", "Roti"],
        moods: ["comforting"],
      },
      {
        name: "Kuttu Poori with Dahi",
        price: 229,
        sensory: ["earthy", "cooling"],
        ingredients: ["Kuttu", "Dahi"],
        moods: ["light", "comforting"],
      },
      {
        name: "Vrati Jeera Aloo with Dahi",
        price: 199,
        sensory: ["mild", "cumin"],
        ingredients: ["Aloo", "Jeera", "Dahi"],
        moods: ["light"],
      },
    ],
  },
  {
    id: "paneer",
    title: "Paneer & Main Course",
    layout: "type",
    kicker: "Finished to order",
    items: [
      {
        name: "Shahi Paneer",
        price: 299,
        sensory: ["creamy", "royal", "mild"],
        ingredients: ["Paneer", "Cashew", "Cream", "Tomato"],
        moods: ["rich"],
      },
      {
        name: "Paneer Lababdar",
        price: 299,
        sensory: ["rich", "tomato", "creamy"],
        ingredients: ["Paneer", "Tomato", "Butter"],
        moods: ["rich"],
      },
      {
        name: "Kadhai Paneer",
        price: 299,
        sensory: ["smoky", "sharp", "spiced"],
        ingredients: ["Paneer", "Capsicum", "Tomato", "Spices"],
        moods: ["spicy", "rich"],
      },
      {
        name: "Matar Paneer",
        price: 299,
        sensory: ["homely", "sweet peas"],
        ingredients: ["Paneer", "Matar", "Tomato"],
        moods: ["comforting"],
      },
      {
        name: "Shahi Paneer Meal",
        price: 299,
        sensory: ["creamy", "full meal"],
        ingredients: ["Paneer", "Rice", "Roti"],
        moods: ["rich", "comforting"],
      },
      {
        name: "Kadhai Paneer Meal",
        price: 269,
        sensory: ["smoky", "full meal"],
        ingredients: ["Paneer", "Capsicum", "Rice"],
        moods: ["spicy", "comforting"],
      },
      {
        name: "Paneer Bhurji Meal",
        price: 279,
        sensory: ["crumbled", "peppery"],
        ingredients: ["Paneer", "Onion", "Tomato"],
        moods: ["comforting"],
      },
      {
        name: "Matar Paneer Meal",
        price: 259,
        sensory: ["homely", "complete"],
        ingredients: ["Paneer", "Matar", "Rice"],
        moods: ["comforting"],
      },
      {
        name: "Dal Tadka Rice Bowl",
        price: 219,
        sensory: ["warm", "smoky", "simple"],
        ingredients: ["Dal", "Rice", "Ghee"],
        moods: ["comforting", "light"],
      },
    ],
  },
  {
    id: "meals",
    title: "Meals",
    layout: "cards",
    kicker: "Lunch, solved",
    items: [
      {
        name: "Soya Chaap Meal",
        price: 249,
        sensory: ["chewy", "spiced"],
        ingredients: ["Soya chaap", "Masala", "Rice"],
        moods: ["spicy", "comforting"],
      },
      {
        name: "Matar Paneer Meal",
        price: 259,
        sensory: ["homely", "complete"],
        ingredients: ["Paneer", "Matar", "Rice"],
        moods: ["comforting"],
      },
      {
        name: "Paneer Bhurji Meal",
        price: 279,
        sensory: ["crumbled", "peppery"],
        ingredients: ["Paneer", "Onion", "Tomato"],
        moods: ["comforting"],
      },
      {
        name: "High Protein Macaroni Salad",
        price: 179,
        sensory: ["cold", "crunchy", "light"],
        ingredients: ["Macaroni", "Veg", "Herbs"],
        moods: ["light", "cold"],
      },
    ],
  },
  {
    id: "breads",
    title: "Parathas & Indian Breads",
    layout: "stack",
    kicker: "Off the tawa",
    items: [
      {
        name: "Ajwain Paratha",
        price: 69,
        sensory: ["flaky", "aromatic"],
        ingredients: ["Atta", "Ajwain", "Ghee"],
        moods: ["comforting"],
      },
      {
        name: "Aloo Paratha",
        price: 69,
        sensory: ["soft", "spiced"],
        ingredients: ["Atta", "Aloo"],
        moods: ["comforting"],
      },
      {
        name: "Lacha Lasuni Paratha",
        price: 69,
        sensory: ["layered", "garlic"],
        ingredients: ["Atta", "Garlic", "Ghee"],
        moods: ["comforting", "rich"],
      },
      {
        name: "Stuffed Aloo Paratha",
        price: 109,
        sensory: ["generous", "buttered"],
        ingredients: ["Atta", "Aloo", "Butter", "Dahi"],
        moods: ["comforting", "rich"],
      },
      {
        name: "Stuffed Pyaaz Paratha",
        price: 119,
        sensory: ["sweet onion", "crisp edge"],
        ingredients: ["Atta", "Onion", "Butter"],
        moods: ["comforting"],
      },
      {
        name: "Missi Roti",
        portion: "2 pcs",
        price: 119,
        sensory: ["nutty", "rustic"],
        ingredients: ["Besan", "Atta", "Masala"],
        moods: ["comforting"],
      },
    ],
  },
  {
    id: "macaroni",
    title: "Macaroni, Maggi & Corn",
    layout: "casual",
    kicker: "For the odd hours",
    items: [
      {
        name: "Vegetable Macaroni with Cheese",
        price: 189,
        sensory: ["cheesy", "saucy"],
        ingredients: ["Macaroni", "Cheese", "Veg"],
        moods: ["rich", "comforting"],
      },
      {
        name: "Vegetable Macaroni",
        price: 169,
        sensory: ["tangy", "quick"],
        ingredients: ["Macaroni", "Veg", "Tomato"],
        moods: ["comforting"],
      },
      {
        name: "Vegetable Paneer Maggi",
        price: 149,
        sensory: ["slurpy", "spiced"],
        ingredients: ["Maggi", "Paneer", "Veg"],
        moods: ["comforting", "spicy"],
      },
      {
        name: "Cheese Corn Maggi",
        price: 149,
        sensory: ["molten", "sweet corn"],
        ingredients: ["Maggi", "Cheese", "Corn"],
        moods: ["rich", "comforting"],
      },
      {
        name: "Classic Butter Sweet Corn",
        price: 149,
        sensory: ["buttery", "sweet"],
        ingredients: ["Corn", "Butter", "Pepper"],
        moods: ["light", "comforting"],
      },
      {
        name: "Garlic Chilli Cheese Corn",
        price: 159,
        sensory: ["hot", "garlicky"],
        ingredients: ["Corn", "Chilli", "Garlic", "Cheese"],
        moods: ["spicy", "rich"],
      },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    layout: "stack",
    kicker: "Pressed and cut",
    items: [
      {
        name: "Grilled Aloo Masala Sandwich",
        price: 159,
        sensory: ["toasted", "spiced"],
        ingredients: ["Bread", "Aloo", "Masala"],
        moods: ["crispy", "comforting"],
      },
      {
        name: "Grilled Paneer Veg Sandwich",
        price: 169,
        sensory: ["crisp", "creamy"],
        ingredients: ["Bread", "Paneer", "Veg"],
        moods: ["crispy", "rich"],
      },
      {
        name: "Grilled Veg Corn Sandwich",
        price: 149,
        sensory: ["sweet", "toasted"],
        ingredients: ["Bread", "Corn", "Veg"],
        moods: ["crispy", "light"],
      },
    ],
  },
  {
    id: "rice",
    title: "Rice & Biryani",
    layout: "list",
    kicker: "In progress",
    note: "Currently being confirmed. Please call to check today's rice and biryani availability.",
    items: [],
  },
  {
    id: "beverages",
    title: "Beverages",
    layout: "gallery",
    kicker: "Cold, tall, sweet",
    items: [
      {
        name: "Vrati Meethi Lassi",
        price: 99,
        sensory: ["cold", "sweet"],
        ingredients: ["Dahi", "Sugar"],
        moods: ["cold", "light"],
      },
      {
        name: "Vrati Namkeen Lassi",
        price: 99,
        sensory: ["cold", "salted"],
        ingredients: ["Dahi", "Salt", "Jeera"],
        moods: ["cold", "light"],
      },
      {
        name: "Dryfruit Meethi Lassi",
        price: 149,
        sensory: ["thick", "nutty", "cold"],
        ingredients: ["Dahi", "Dryfruit", "Sugar"],
        moods: ["cold", "rich"],
      },
      {
        name: "Cold Coffee",
        portion: "350 ml",
        price: 199,
        sensory: ["iced", "frothy"],
        ingredients: ["Coffee", "Milk", "Sugar"],
        moods: ["cold"],
      },
      {
        name: "Cold Coffee",
        portion: "250 ml",
        price: 149,
        sensory: ["iced", "quick"],
        ingredients: ["Coffee", "Milk"],
        moods: ["cold"],
      },
      {
        name: "Oreo Shake",
        portion: "350 ml",
        price: 199,
        sensory: ["thick", "sweet", "cold"],
        ingredients: ["Oreo", "Milk", "Ice cream"],
        moods: ["cold", "rich"],
      },
    ],
  },
];

export const moods: { id: Mood; label: string; line: string; accent: string }[] = [
  { id: "spicy", label: "Spicy", line: "heat that stays a while", accent: "var(--chilli)" },
  {
    id: "comforting",
    label: "Comforting",
    line: "the food you already know",
    accent: "var(--turmeric)",
  },
  { id: "crispy", label: "Crispy", line: "fried, salted, gone", accent: "var(--saffron)" },
  { id: "rich", label: "Rich", line: "butter, cream, cashew", accent: "var(--brass)" },
  { id: "light", label: "Light", line: "easy on the afternoon", accent: "var(--coriander)" },
  {
    id: "cold",
    label: "Something cold",
    line: "tall glass, long straw",
    accent: "var(--pistachio)",
  },
];

/** Flat list with category attached — used by mood + search surfaces. */
export const allItems = menu.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.title, categoryId: c.id })),
);

export function itemsByMood(mood: Mood) {
  return allItems.filter((i) => i.moods?.includes(mood));
}

/** Live Zomato ordering — all CTAs point here. No fake checkout. */
export const ORDER_URL =
  "https://www.zomato.com/ncr/exotic-taste-sector-49-noida/order";

export const PROFILE_URL =
  "https://www.zomato.com/ncr/exotic-taste-sector-49-noida";

export const RESTAURANT = {
  name: "Exotic Taste",
  address: "Door 146, 1st Floor, Zone 4, Near Prayag Hospital, Sector 49, Noida",
  phone: "+91 85276 10228",
  phoneHref: "tel:+918527610228",
  deliveryOnly: true,
  approxCost: "₹150 per order",
  rating: "4.2/5",
  fssai: "22725925001040",
  cuisines: [
    "Beverages",
    "Fast Food",
    "North Indian",
    "Sandwich",
    "Shake",
    "Street Food",
    "Kebab",
  ],
} as const;
