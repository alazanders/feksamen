// product info used on home and products pages
const PRODUCTS = {
  oats: {
    id: "oats",
    name: "Oats",
    unit: "1 kg",
    price: 16,
    priceLabel: "16 kr / kg",
    image: "assets/images/oats.jpg",
    imageCredit: "Unsplash",
  },
  redOnions: {
    id: "redOnions",
    name: "Red onions",
    unit: "0.5 kg",
    price: 45,
    priceLabel: "45 kr / kg",
    image: "assets/images/red-onions.webp",
    imageCredit: "Pexels",
  },
  garlic: {
    id: "garlic",
    name: "Garlic",
    unit: "0.2 kg",
    price: 38,
    priceLabel: "38 kr",
    image: "assets/images/garlic.jpeg",
    imageCredit: "Unsplash",
  },
  potatoes: {
    id: "potatoes",
    name: "Potatoes",
    unit: "1 kg",
    price: 32,
    priceLabel: "32 kr / kg",
    image: "assets/images/potatoes.jpg",
    imageCredit: "Unsplash",
  },
  carrots: {
    id: "carrots",
    name: "Carrots",
    unit: "1 kg",
    price: 48,
    priceLabel: "48 kr / kg",
    image: "assets/images/carrots.jpg",
    imageCredit: "Pexels",
  },
};

// popular items on the home page (design uses slightly different labels)
const POPULAR_PRODUCTS = [
  {
    id: "oats",
    name: "Oats",
    unit: "1 kg",
    price: 48,
    priceLabel: "48 kr / kg",
    image: PRODUCTS.oats.image,
  },
  {
    id: "redOnions",
    name: "Red Onions",
    unit: "0.5 kg",
    price: 48,
    priceLabel: "48 kr / kg",
    image: PRODUCTS.redOnions.image,
  },
  {
    id: "garlic",
    name: "Garlic",
    unit: "0.2 kg",
    price: 48,
    priceLabel: "48 kr / kg",
    image: PRODUCTS.garlic.image,
  },
];
