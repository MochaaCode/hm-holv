export interface Crop {
  id: string;
  name: string;
  season: string;
  growthDays: string;
  seedPrice: number;
  cropPrice: number;
  highestSellPrice: string;
}

export const cropsData: Crop[] = [
  {
    id: "potato",
    name: "Potato",
    season: "All seasons",
    growthDays: "4 (No reharvest)",
    seedPrice: 30,
    cropPrice: 60,
    highestSellPrice: "70G (Villa/Winter)",
  },
  {
    id: "tomato",
    name: "Tomato",
    season: "All seasons",
    growthDays: "6 (2 days reharvest)",
    seedPrice: 30,
    cropPrice: 30,
    highestSellPrice: "50G (Villa/Summer)",
  },
  {
    id: "corn",
    name: "Corn",
    season: "All seasons",
    growthDays: "10 (3 days reharvest)",
    seedPrice: 40,
    cropPrice: 40,
    highestSellPrice: "60G (Village/Summer)",
  },
  {
    id: "breadfruit",
    name: "Breadfruit",
    season: "All seasons",
    growthDays: "9 (4 days reharvest)",
    seedPrice: 50,
    cropPrice: 40,
    highestSellPrice: "-",
  },
  {
    id: "rice",
    name: "Rice",
    season: "Spring-Fall",
    growthDays: "7 (3 days reharvest)",
    seedPrice: 60,
    cropPrice: 50,
    highestSellPrice: "-",
  },
  {
    id: "carrot",
    name: "Carrot",
    season: "Spring",
    growthDays: "5 (No reharvest)",
    seedPrice: 30,
    cropPrice: 80,
    highestSellPrice: "100G (Villa/Spring, Winter)",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    season: "Spring",
    growthDays: "10 (3 days reharvest)",
    seedPrice: 40,
    cropPrice: 50,
    highestSellPrice: "70G (Cafe/Spring), 80G (Cafe/Winter)",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    season: "Summer",
    growthDays: "16 (5 days reharvest)",
    seedPrice: 50,
    cropPrice: 150,
    highestSellPrice: "180G (Cafe/Winter)",
  },
  {
    id: "onion",
    name: "Onion",
    season: "Fall",
    growthDays: "6 (No reharvest)",
    seedPrice: 30,
    cropPrice: 70,
    highestSellPrice: "90G (Villa/Fall)",
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    season: "Fall",
    growthDays: "9 (3 days reharvest)",
    seedPrice: 40,
    cropPrice: 40,
    highestSellPrice: "70G (Cafe/Fall)",
  },
  {
    id: "spinach",
    name: "Spinach",
    season: "Winter",
    growthDays: "5 (No reharvest)",
    seedPrice: 40,
    cropPrice: 60,
    highestSellPrice: "-",
  },
  {
    id: "alfafa-sprouts",
    name: "Alfafa Sprouts",
    season: "All seasons",
    growthDays: "8 (No reharvest)",
    seedPrice: 20,
    cropPrice: 40,
    highestSellPrice: "50G (Starling Ranch/Spring), 60G (FlowerShop/Winter)",
  },
];
