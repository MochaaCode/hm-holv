export interface Recipe {
  name: string;
  price: number;
  utensil: "Pot" | "Frying Pan" | "Oven" | "Mixer";
  ingredients: string;
}

export const recipesData: Recipe[] = [
  {
    name: "Strawberry Jam",
    price: 160,
    utensil: "Pot",
    ingredients: "Strawberry x3",
  },
  {
    name: "Cheese",
    price: 500,
    utensil: "Pot",
    ingredients: "Milk Sx3 or Milk Mx2 or Milk Lx1",
  },
  { name: "Onion Soup", price: 100, utensil: "Pot", ingredients: "Onion" },
  {
    name: "French Fries",
    price: 360,
    utensil: "Pot",
    ingredients: "Potato, Olive Oil",
  },
  {
    name: "Sandwich",
    price: 400,
    utensil: "Frying Pan",
    ingredients: "Bread, Cheese, Boiled Egg, Tomato",
  },
  {
    name: "Pancake",
    price: 240,
    utensil: "Frying Pan",
    ingredients: "Breadfruit, Milk (any size), Egg",
  },
  {
    name: "Fried Rice",
    price: 250,
    utensil: "Frying Pan",
    ingredients: "Rice, Egg",
  },
  {
    name: "Cookies",
    price: 220,
    utensil: "Oven",
    ingredients: "Breadfruit, Butter, Egg",
  },
  {
    name: "Cake",
    price: 240,
    utensil: "Oven",
    ingredients: "Breadfruit, Milk (any size), Egg",
  },
  {
    name: "Pizza",
    price: 520,
    utensil: "Oven",
    ingredients: "Cheese, Tomato, Breadfruit",
  },
  {
    name: "Apple Juice",
    price: 120,
    utensil: "Mixer",
    ingredients: "Apple x3",
  },
  {
    name: "Vegetable Juice",
    price: 180,
    utensil: "Mixer",
    ingredients: "Potatoes, Tomatoes, Carrot",
  },
  {
    name: "Butter",
    price: 450,
    utensil: "Mixer",
    ingredients: "Milk Sx3 or Milk Mx2, or Milk Lx1",
  },
];
