import handbagBurgundy from "@/assets/handbag-burgundy.jpg";
import handbagCream from "@/assets/handbag-cream.jpg";
import sneakerBlack from "@/assets/sneaker-black.jpg";
import sneakerCream from "@/assets/sneaker-cream.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "bags" | "shoes";
  subcategory: string;
  image: string;
  images: string[];
  description: string;
  details: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  isNew?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "bag-1",
    name: "Bordeaux Signature Bag",
    price: 289,
    category: "bags",
    subcategory: "Handbags",
    image: handbagBurgundy,
    images: [handbagBurgundy, handbagCream],
    description: "A timeless burgundy handbag crafted from premium Italian leather. Features gold-plated hardware and our signature clasp design.",
    details: [
      "100% Italian Leather",
      "Gold-plated brass hardware",
      "Adjustable shoulder strap",
      "Interior zip pocket",
      "Dimensions: 25cm x 20cm x 10cm"
    ],
    colors: [
      { name: "Burgundy", hex: "#4A0E0E" },
      { name: "Cream", hex: "#FAF7F2" }
    ],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "bag-2",
    name: "Crème Élégance Tote",
    price: 245,
    category: "bags",
    subcategory: "Handbags",
    image: handbagCream,
    images: [handbagCream, handbagBurgundy],
    description: "Elegant cream leather tote for the modern woman. Spacious interior with organized compartments.",
    details: [
      "Premium calfskin leather",
      "Reinforced handles",
      "Magnetic snap closure",
      "Cotton lining",
      "Dimensions: 30cm x 28cm x 12cm"
    ],
    colors: [
      { name: "Cream", hex: "#FAF7F2" },
      { name: "Burgundy", hex: "#4A0E0E" }
    ],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-1",
    name: "Midnight Runner",
    price: 195,
    originalPrice: 220,
    category: "shoes",
    subcategory: "Sneakers",
    image: sneakerBlack,
    images: [sneakerBlack, sneakerCream],
    description: "Premium leather sneakers with memory foam insoles. Perfect blend of style and comfort.",
    details: [
      "Full-grain leather upper",
      "Memory foam insole",
      "Rubber outsole",
      "Breathable lining",
      "Made in Portugal"
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Cream", hex: "#FAF7F2" }
    ],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-2",
    name: "Cloud Walker",
    price: 175,
    category: "shoes",
    subcategory: "Sneakers",
    image: sneakerCream,
    images: [sneakerCream, sneakerBlack],
    description: "Minimalist cream sneakers with ultra-light construction. Everyday elegance at its finest.",
    details: [
      "Nappa leather upper",
      "Cushioned footbed",
      "Flexible rubber sole",
      "Padded collar",
      "Made in Portugal"
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Cream", hex: "#FAF7F2" },
      { name: "Black", hex: "#1a1a1a" }
    ],
    isNew: true,
    inStock: true
  },
  {
    id: "bag-3",
    name: "Mini Crossbody",
    price: 165,
    category: "bags",
    subcategory: "Crossbody",
    image: handbagBurgundy,
    images: [handbagBurgundy],
    description: "Compact crossbody perfect for essentials. Adjustable strap for versatile styling.",
    details: [
      "Genuine leather",
      "Adjustable strap",
      "Snap closure",
      "Card slots inside",
      "Dimensions: 18cm x 15cm x 6cm"
    ],
    colors: [
      { name: "Burgundy", hex: "#4A0E0E" }
    ],
    inStock: true
  },
  {
    id: "shoe-3",
    name: "Street Elite",
    price: 210,
    category: "shoes",
    subcategory: "Sneakers",
    image: sneakerBlack,
    images: [sneakerBlack],
    description: "Bold statement sneakers with premium materials and superior craftsmanship.",
    details: [
      "Mixed leather and suede",
      "EVA midsole",
      "Leather lining",
      "Contrast stitching",
      "Made in Portugal"
    ],
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "Black", hex: "#1a1a1a" }
    ],
    isBestseller: true,
    inStock: true
  }
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (category: "bags" | "shoes") => 
  products.filter((p) => p.category === category);
export const getNewArrivals = () => products.filter((p) => p.isNew);
export const getBestsellers = () => products.filter((p) => p.isBestseller);
