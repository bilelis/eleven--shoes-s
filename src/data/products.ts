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
    id: "shoe-1",
    name: "Urban Classic Sneaker",
    price: 195,
    originalPrice: 220,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/616042892_17856958152597308_5003134075667001387_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwODQxODQ1MTYxNDkxMzc5NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=gJ0p3GJZC60Q7kNvwHd_M2P&_nc_oc=AdlpVg2SvGqse1Oi1nKE-dTe0JzH_ZYOGkU787hOfwJvZ1J6unJRToat1KOY403_pfU&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfpiPfI704qmMw7uOHxT4Bx9er_Eqyb_iVZX1QrCfxsBHQ&oe=6974E283",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/616042892_17856958152597308_5003134075667001387_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwODQxODQ1MTYxNDkxMzc5NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=gJ0p3GJZC60Q7kNvwHd_M2P&_nc_oc=AdlpVg2SvGqse1Oi1nKE-dTe0JzH_ZYOGkU787hOfwJvZ1J6unJRToat1KOY403_pfU&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfpiPfI704qmMw7uOHxT4Bx9er_Eqyb_iVZX1QrCfxsBHQ&oe=6974E283"],
    description: "Premium leather sneakers with memory foam insoles. Perfect blend of urban style and comfort.",
    details: ["Full-grain leather upper", "Memory foam insole", "Rubber outsole", "Breathable lining", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#1a1a1a" }],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-2",
    name: "Minimalist Runner",
    price: 185,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615978727_17856958110597308_5717450133404346764_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwODQxODI2NTUzODc3MjEyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=DGUUCLF_eEIQ7kNvwE9DQIc&_nc_oc=Adm8zaGk7u_EoSQxjGE_tFcM2rIMw0E9UnhFysrkH2zz7zH_0m7tyXjhGmWisZ9BLvQ&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afp6kXi_1cYbKjrf4UuJM-sSP9D85ovY_qJeA9d7kTE-zQ&oe=6974BFA1",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615978727_17856958110597308_5717450133404346764_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwODQxODI2NTUzODc3MjEyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=DGUUCLF_eEIQ7kNvwE9DQIc&_nc_oc=Adm8zaGk7u_EoSQxjGE_tFcM2rIMw0E9UnhFysrkH2zz7zH_0m7tyXjhGmWisZ9BLvQ&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afp6kXi_1cYbKjrf4UuJM-sSP9D85ovY_qJeA9d7kTE-zQ&oe=6974BFA1"],
    description: "Sleek design meets ultimate comfort. Lightweight construction for all-day wear.",
    details: ["Nappa leather upper", "Cushioned footbed", "Flexible rubber sole", "Padded collar", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Cream", hex: "#FAF7F2" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-3",
    name: "Street Elite Pro",
    price: 210,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/614663607_17856958059597308_8532102513802640286_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgwODQxNzk4NjczNDk4NjQwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=8ClcJyqA8pYQ7kNvwFLjkZv&_nc_oc=AdlZIr1fN0kiTkyjnE_2KPMqE0_McDLqP9n9yn6gT1YBfkq_HSsBxX4ZdOQZfeNiO-Y&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqqbkAbeGNg-WEx_WDh_3kaQOW_isiHCrOdx440ZZNJDQ&oe=6974B614",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/614663607_17856958059597308_8532102513802640286_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgwODQxNzk4NjczNDk4NjQwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=8ClcJyqA8pYQ7kNvwFLjkZv&_nc_oc=AdlZIr1fN0kiTkyjnE_2KPMqE0_McDLqP9n9yn6gT1YBfkq_HSsBxX4ZdOQZfeNiO-Y&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqqbkAbeGNg-WEx_WDh_3kaQOW_isiHCrOdx440ZZNJDQ&oe=6974B614"],
    description: "Bold statement sneakers with premium materials and superior craftsmanship.",
    details: ["Mixed leather and suede", "EVA midsole", "Leather lining", "Contrast stitching", "Made in Portugal"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-4",
    name: "Velocity Sport",
    price: 199,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/613559497_17856958029597308_2680707544376954569_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwODQxNzgwODUxOTAzNDM4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=T9gp1H1KMEcQ7kNvwGBUKaV&_nc_oc=AdlC42ySkJzzO0CuhrgObLTT104UT7NBIJFvcv56ycENU_mnyUQjcHcmUHaXJOw6jJg&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfrhUUru_84uCQY99JoiRO8YfGGHSkZ2wkiOVEwJDZdgjQ&oe=6974DF7B",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/613559497_17856958029597308_2680707544376954569_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwODQxNzgwODUxOTAzNDM4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=T9gp1H1KMEcQ7kNvwGBUKaV&_nc_oc=AdlC42ySkJzzO0CuhrgObLTT104UT7NBIJFvcv56ycENU_mnyUQjcHcmUHaXJOw6jJg&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfrhUUru_84uCQY99JoiRO8YfGGHSkZ2wkiOVEwJDZdgjQ&oe=6974DF7B"],
    description: "Performance meets style. Engineered for active lifestyles with maximum support.",
    details: ["Breathable mesh upper", "Responsive cushioning", "Durable rubber outsole", "Reinforced toe cap", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Navy", hex: "#1B2A4E" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-5",
    name: "Heritage Low",
    price: 175,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615578753_17856957915597308_429229878339418331_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwODQxNzQ4NTQyMzQxMTEyOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Y_meD7i5jZYQ7kNvwHjiI0a&_nc_oc=AdmfJZhwgsm99kfwc1g-bSu4n6fayDv0RslV3w7ub7joG5eVsKQ0P7wUcSg7HhQqVlc&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqpHtWzFPPW4-wNds_P3CTlxEDqDvTSK9DRZGWUhaLYAg&oe=6974E093",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615578753_17856957915597308_429229878339418331_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwODQxNzQ4NTQyMzQxMTEyOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Y_meD7i5jZYQ7kNvwHjiI0a&_nc_oc=AdmfJZhwgsm99kfwc1g-bSu4n6fayDv0RslV3w7ub7joG5eVsKQ0P7wUcSg7HhQqVlc&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqpHtWzFPPW4-wNds_P3CTlxEDqDvTSK9DRZGWUhaLYAg&oe=6974E093"],
    description: "Classic low-top design with modern comfort technology. Timeless style for everyday wear.",
    details: ["Canvas and leather upper", "OrthoLite insole", "Vulcanized rubber sole", "Vintage-inspired design", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [{ name: "Beige", hex: "#D4C5B0" }],
    inStock: true
  },
  {
    id: "shoe-6",
    name: "Metro Comfort",
    price: 189,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615042911_17856957831597308_8957789126264553655_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgwODQxNjcyNDA5MDE1NTQxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=QXkLzskSvw0Q7kNvwG2QFG4&_nc_oc=AdljfUS-gdt_1LmopMaxiATgtnYQxyzXvLCopQBxniaAbE546lLhO73MiFTUWBXIA68&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfrBDGhYcGXbLyw_4yGJj2gCBC8UOw9rd7fS9pU97RQmyQ&oe=6974C301",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/615042911_17856957831597308_8957789126264553655_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgwODQxNjcyNDA5MDE1NTQxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=QXkLzskSvw0Q7kNvwG2QFG4&_nc_oc=AdljfUS-gdt_1LmopMaxiATgtnYQxyzXvLCopQBxniaAbE546lLhO73MiFTUWBXIA68&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfrBDGhYcGXbLyw_4yGJj2gCBC8UOw9rd7fS9pU97RQmyQ&oe=6974C301"],
    description: "Urban sophistication with cloud-like comfort. Perfect for the modern commuter.",
    details: ["Premium suede upper", "Memory foam technology", "Anti-slip rubber sole", "Moisture-wicking lining", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Grey", hex: "#808080" }],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-7",
    name: "Retro Court",
    price: 169,
    originalPrice: 199,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610663390_17856047166597308_3115079538274686588_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzgwMzI2MTM4NDcyNTkxMDc4OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HFAwuEsByhgQ7kNvwEillGp&_nc_oc=AdnaFf_IHMNlx730-2eI_3_KebEOHxfUT5fl3C58ccLOCJXRGCSiAwhVx672MwpU_xE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqBlW4qHDzpJQI5Db1vCFs44NrKhZXPrgxhL-Mrz-B5Nw&oe=6974C86B",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610663390_17856047166597308_3115079538274686588_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzgwMzI2MTM4NDcyNTkxMDc4OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HFAwuEsByhgQ7kNvwEillGp&_nc_oc=AdnaFf_IHMNlx730-2eI_3_KebEOHxfUT5fl3C58ccLOCJXRGCSiAwhVx672MwpU_xE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_AfqBlW4qHDzpJQI5Db1vCFs44NrKhZXPrgxhL-Mrz-B5Nw&oe=6974C86B"],
    description: "Vintage tennis-inspired sneakers with contemporary updates. Nostalgic style meets modern comfort.",
    details: ["Leather and canvas construction", "Cushioned insole", "Herringbone outsole pattern", "Classic lace-up design", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [{ name: "White", hex: "#FFFFFF" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-8",
    name: "Flex Motion",
    price: 205,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610702444_17856047052597308_9031405890859640235_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzgwMzI2MTI5ODIyMjU4NTE5Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Esvo05RB3cwQ7kNvwF5H7ya&_nc_oc=Adl6pTZjdT3as54CEdRoRqPJz-Z5zcVWK60QeU0__vybTJx-mOv0DXvnG8YCx87ymsw&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afos1v9RQmV89xaBwnUW8766XsS8AsgTPWFmqOCfF1FfiQ&oe=6974BF71",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610702444_17856047052597308_9031405890859640235_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzgwMzI2MTI5ODIyMjU4NTE5Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Esvo05RB3cwQ7kNvwF5H7ya&_nc_oc=Adl6pTZjdT3as54CEdRoRqPJz-Z5zcVWK60QeU0__vybTJx-mOv0DXvnG8YCx87ymsw&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afos1v9RQmV89xaBwnUW8766XsS8AsgTPWFmqOCfF1FfiQ&oe=6974BF71"],
    description: "Advanced flexibility technology for natural movement. Engineered for peak performance.",
    details: ["Knit upper with reinforcements", "Flex grooves in outsole", "Responsive foam midsole", "Sock-like fit", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Charcoal", hex: "#36454F" }],
    inStock: true
  },
  {
    id: "bag-1",
    name: "Bordeaux Signature Bag",
    price: 289,
    category: "bags",
    subcategory: "Handbags",
    image: handbagBurgundy,
    images: [handbagBurgundy, handbagCream],
    description: "A timeless burgundy handbag crafted from premium Italian leather. Features gold-plated hardware and our signature clasp design.",
    details: ["100% Italian Leather", "Gold-plated brass hardware", "Adjustable shoulder strap", "Interior zip pocket", "Dimensions: 25cm x 20cm x 10cm"],
    colors: [{ name: "Burgundy", hex: "#4A0E0E" }, { name: "Cream", hex: "#FAF7F2" }],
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
    details: ["Premium calfskin leather", "Reinforced handles", "Magnetic snap closure", "Cotton lining", "Dimensions: 30cm x 28cm x 12cm"],
    colors: [{ name: "Cream", hex: "#FAF7F2" }, { name: "Burgundy", hex: "#4A0E0E" }],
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
    details: ["Genuine leather", "Adjustable strap", "Snap closure", "Card slots inside", "Dimensions: 18cm x 15cm x 6cm"],
    colors: [{ name: "Burgundy", hex: "#4A0E0E" }],
    inStock: true
  },
  {
    id: "shoe-9",
    name: "Premium High-Top",
    price: 225,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610587043_17856047037597308_5980388559330134684_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwMzI2MTE4NTc3MzMwMDU1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HSsqC3nkZfQQ7kNvwHfUyrA&_nc_oc=Adm8l1T36fuOTFtWwuWf1k5Ewolre9fXTHh4oKlhgFXQq_yYLX7sbDXy96CPPAlk9wk&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afofndms7THRpt8k1POWoUqUS5xO0DJm69FhuJBVRorh_g&oe=6974DDDF",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610587043_17856047037597308_5980388559330134684_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwMzI2MTE4NTc3MzMwMDU1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HSsqC3nkZfQQ7kNvwHfUyrA&_nc_oc=Adm8l1T36fuOTFtWwuWf1k5Ewolre9fXTHh4oKlhgFXQq_yYLX7sbDXy96CPPAlk9wk&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=gir27zDjQABa00-cOQMI4A&oh=00_Afofndms7THRpt8k1POWoUqUS5xO0DJm69FhuJBVRorh_g&oe=6974DDDF"],
    description: "Elevated high-top design with ankle support. Statement piece for the fashion-forward.",
    details: ["Full-grain leather construction", "Padded ankle collar", "Reinforced eyelets", "Cushioned midsole", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-10",
    name: "Casual Slip-On",
    price: 155,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610868737_17856047019597308_5878557504240880950_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzgwMzI2MTA0ODc4NzM1ODgwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=YLUfacgTacUQ7kNvwEW20uZ&_nc_oc=Adnr9386nGatbVDEqOCxRuqz9vD8jqPj4n3jgaCjUH9hhZprbzSpA_jJwIDPnXyMV1w&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_Afo7HwYXP23ctkDOQyOHlxhMJgpZIEkoQufCu7q3lYSnVw&oe=6974C2C1",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610868737_17856047019597308_5878557504240880950_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzgwMzI2MTA0ODc4NzM1ODgwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=YLUfacgTacUQ7kNvwEW20uZ&_nc_oc=Adnr9386nGatbVDEqOCxRuqz9vD8jqPj4n3jgaCjUH9hhZprbzSpA_jJwIDPnXyMV1w&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_Afo7HwYXP23ctkDOQyOHlxhMJgpZIEkoQufCu7q3lYSnVw&oe=6974C2C1"],
    description: "Effortless style with easy slip-on design. Perfect for quick outings and relaxed weekends.",
    details: ["Canvas upper", "Elastic side panels", "Cushioned footbed", "Flexible outsole", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Navy", hex: "#1B2A4E" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-11",
    name: "Sport Luxe",
    price: 215,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610636086_17856046977597308_7148108959390441226_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzgwMzI2MDU0Mjc1Mjk1NzQwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Ia72WeX6aGUQ7kNvwF4vuXm&_nc_oc=AdkFlOUGKn16vLO9YupcvLHl1vEGyj4KCUQSyVfhq7XVcBMvKu31BaTNoQCU85PTgpI&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_AfoFdf3IGi-NTt5GftR3IXPpfKM6bNTEcfssGB4gJ0HrRg&oe=6974DCA1",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610636086_17856046977597308_7148108959390441226_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzgwMzI2MDU0Mjc1Mjk1NzQwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Ia72WeX6aGUQ7kNvwF4vuXm&_nc_oc=AdkFlOUGKn16vLO9YupcvLHl1vEGyj4KCUQSyVfhq7XVcBMvKu31BaTNoQCU85PTgpI&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_AfoFdf3IGi-NTt5GftR3IXPpfKM6bNTEcfssGB4gJ0HrRg&oe=6974DCA1"],
    description: "Where athletic performance meets luxury design. Premium materials for discerning tastes.",
    details: ["Premium nubuck leather", "Air-cushioned sole", "Reflective details", "Orthopedic support", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Tan", hex: "#D2B48C" }],
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-12",
    name: "Weekend Essential",
    price: 179,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610971019_17856046947597308_3903452668829497057_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzgwMzI2MDM4ODYyMDY1NjU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=nF1Pvwbk7aQQ7kNvwFjWSre&_nc_oc=AdnyTQ9TaUi1tS0sP2-xWjt7EtFzF_qwajm3WXTDHsc5e2nrWphNvqeeSRQoxGVqtkY&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_AfqIqmqD_vLCrH_IAXG1UdIrsWcjHLEX4tKKJaAT833uLA&oe=6974D0C8",
    images: ["https://instagram.ftun16-1.fna.fbcdn.net/v/t51.82787-15/610971019_17856046947597308_3903452668829497057_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzgwMzI2MDM4ODYyMDY1NjU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=nF1Pvwbk7aQQ7kNvwFjWSre&_nc_oc=AdnyTQ9TaUi1tS0sP2-xWjt7EtFzF_qwajm3WXTDHsc5e2nrWphNvqeeSRQoxGVqtkY&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.ftun16-1.fna&_nc_gid=uwYd4u_h69l4Dj_5Taxk8g&oh=00_AfqIqmqD_vLCrH_IAXG1UdIrsWcjHLEX4tKKJaAT833uLA&oe=6974D0C8"],
    description: "Your go-to sneaker for casual adventures. Versatile design that pairs with everything.",
    details: ["Soft leather upper", "Comfort insole", "Lightweight construction", "Classic silhouette", "Made in Portugal"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [{ name: "Olive", hex: "#808000" }],
    isNew: true,
    inStock: true
  },
  {
    id: "heel-1",
    name: "Elegance Slingback Heels",
    price: 249,
    category: "shoes",
    subcategory: "Heels",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616214745_17857419621597308_3639467210395505698_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgxMDYwOTgzMzY3MDYzNDk1Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=pXH-XzZvHwoQ7kNvwEObBZo&_nc_oc=AdnhXQrTYIf66KjdHH9hWdNiIzfbtbDY3w6u3zB0WNlYIbE2wpaOr_tpK-kKnkDGZ94&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=kgX9zDlKH_utjUTb1NRUqg&oh=00_AfpCs44yTPqrc4RCcGTLbtcOzGRIzloaQVL90WYFKZu8Qg&oe=6974DC37",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616214745_17857419621597308_3639467210395505698_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgxMDYwOTgzMzY3MDYzNDk1Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=pXH-XzZvHwoQ7kNvwEObBZo&_nc_oc=AdnhXQrTYIf66KjdHH9hWdNiIzfbtbDY3w6u3zB0WNlYIbE2wpaOr_tpK-kKnkDGZ94&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=kgX9zDlKH_utjUTb1NRUqg&oh=00_AfpCs44yTPqrc4RCcGTLbtcOzGRIzloaQVL90WYFKZu8Qg&oe=6974DC37"],
    description: "Sophisticated slingback heels with toecap detail. Perfect for elegant occasions and professional settings.",
    details: ["Premium leather construction", "Cushioned insole", "Slingback strap", "Toecap design", "Made in Italy"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [{ name: "Nude", hex: "#E8D5C4" }],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "heel-2",
    name: "Classic Pointed Heels",
    price: 239,
    category: "shoes",
    subcategory: "Heels",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616072615_17857419765597308_3640091233249522738_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzgxMDYxMDg1ODgyNTYyMzAzMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=JLpRyb3sdGUQ7kNvwFuKxuD&_nc_oc=Adk_e-kxLgVXBefC8ASXG5Hl8nzxVkZpqSWGfN37qGBWSO4koULrZwrLWZK4h7SnLY0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=kgX9zDlKH_utjUTb1NRUqg&oh=00_AfrRhOi2YUMmMPPuTSdJY_DyhCi5tnwCOIf6yk6YGz95Qw&oe=6974CA3C",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616072615_17857419765597308_3640091233249522738_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzgxMDYxMDg1ODgyNTYyMzAzMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=JLpRyb3sdGUQ7kNvwFuKxuD&_nc_oc=Adk_e-kxLgVXBefC8ASXG5Hl8nzxVkZpqSWGfN37qGBWSO4koULrZwrLWZK4h7SnLY0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=kgX9zDlKH_utjUTb1NRUqg&oh=00_AfrRhOi2YUMmMPPuTSdJY_DyhCi5tnwCOIf6yk6YGz95Qw&oe=6974CA3C"],
    description: "Timeless pointed-toe heels with slingback design. A wardrobe essential for the modern woman.",
    details: ["Italian leather", "Pointed toe", "Comfortable heel height", "Adjustable strap", "Made in Italy"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    isNew: true,
    inStock: true
  },
  {
    id: "bag-4",
    name: "Designer Shoulder Bag",
    price: 319,
    category: "bags",
    subcategory: "Handbags",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616043353_17857418619597308_5280716161148581618_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgxMDYwNTMxNDg0NDk0NDIyNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=reyFyvpS1i8Q7kNvwHAYZSX&_nc_oc=Adkw-G2hRMkk_z7b9eCmjzZXH1Am7jaPG89DY4TIq4XqnLFrGXgM3hSEOcJ_jHXilgA&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=7KfBF9CDXEq7pHCKt-8Eog&oh=00_AfpD3qd2v9BDPiyhJvVKXVjnuuZJ-3dWnAwxdr6J8sfDfg&oe=6974DA2C",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616043353_17857418619597308_5280716161148581618_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgxMDYwNTMxNDg0NDk0NDIyNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=reyFyvpS1i8Q7kNvwHAYZSX&_nc_oc=Adkw-G2hRMkk_z7b9eCmjzZXH1Am7jaPG89DY4TIq4XqnLFrGXgM3hSEOcJ_jHXilgA&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=7KfBF9CDXEq7pHCKt-8Eog&oh=00_AfpD3qd2v9BDPiyhJvVKXVjnuuZJ-3dWnAwxdr6J8sfDfg&oe=6974DA2C"],
    description: "Luxurious designer shoulder bag with premium hardware. Perfect companion for sophisticated outings.",
    details: ["Genuine Italian leather", "Gold-tone hardware", "Multiple compartments", "Detachable strap", "Dimensions: 28cm x 22cm x 11cm"],
    colors: [{ name: "Camel", hex: "#C19A6B" }],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "bag-5",
    name: "Structured Briefcase Bag",
    price: 299,
    category: "bags",
    subcategory: "Handbags",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616234116_17857418718597308_8103768564707720314_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgxMDYwNTc1MzQ1MTY5NDA4NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=382QOMHtuzsQ7kNvwFi7lBa&_nc_oc=Adkb1WmPSAasSrYMoMgYzYZ34z4OSH3wWjZ0mHQFk55d7gsFXDU4Gv1AXwkz2dgMHVQ&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=7KfBF9CDXEq7pHCKt-8Eog&oh=00_AfqI1bN0dn0UqBDUrt3MEEC1tocdCsuegVfQILCVf-IOxQ&oe=6974C4C0",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616234116_17857418718597308_8103768564707720314_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgxMDYwNTc1MzQ1MTY5NDA4NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=382QOMHtuzsQ7kNvwFi7lBa&_nc_oc=Adkb1WmPSAasSrYMoMgYzYZ34z4OSH3wWjZ0mHQFk55d7gsFXDU4Gv1AXwkz2dgMHVQ&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=7KfBF9CDXEq7pHCKt-8Eog&oh=00_AfqI1bN0dn0UqBDUrt3MEEC1tocdCsuegVfQILCVf-IOxQ&oe=6974C4C0"],
    description: "Professional structured briefcase-style bag. Combines business functionality with elegant design.",
    details: ["Structured leather construction", "Top handle", "Shoulder strap included", "Interior organizer pockets", "Dimensions: 32cm x 26cm x 10cm"],
    colors: [{ name: "Brown", hex: "#8B4513" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-13",
    name: "Puma Suede Classic",
    price: 165,
    originalPrice: 189,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/614663607_17856958059597308_8532102513802640286_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgwODQxNzk4NjczNDk4NjQwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=8ClcJyqA8pYQ7kNvwEnbpsN&_nc_oc=AdnuJlXLqBOlE4sywt3AIGfNXaltXQLZj-kVNF8vfM8PmumY7CKo8Lef2DmaBwW9Ikw&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfqruNU5mPrCbEJwq7xxcp7v-DewMomsrDq90468WKxtOw&oe=6974EE54",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/614663607_17856958059597308_8532102513802640286_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgwODQxNzk4NjczNDk4NjQwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=8ClcJyqA8pYQ7kNvwEnbpsN&_nc_oc=AdnuJlXLqBOlE4sywt3AIGfNXaltXQLZj-kVNF8vfM8PmumY7CKo8Lef2DmaBwW9Ikw&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfqruNU5mPrCbEJwq7xxcp7v-DewMomsrDq90468WKxtOw&oe=6974EE54"],
    description: "Iconic Puma Suede sneakers with premium suede upper. A timeless classic with modern comfort.",
    details: ["Premium suede upper", "Rubber sole", "Puma branding", "Classic silhouette", "Made in Vietnam"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Blue", hex: "#4169E1" }],
    isNew: true,
    inStock: true
  },
  {
    id: "shoe-14",
    name: "Adidas Spezial",
    price: 189,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/610971019_17856046947597308_3903452668829497057_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzgwMzI2MDM4ODYyMDY1NjU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=nF1Pvwbk7aQQ7kNvwHitbB2&_nc_oc=AdnP2iJ_MQRSQZ_b0En2UXG8aVA68cwoE_jn2Ud905v30OYNysgE4k1T7wMB_N8P1eI&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=rOxUjGsa-Y9yDDk297hhKw&oh=00_AfpEfdZ-OeU-PE5prPKYQBbu_ofMoCzAzr7gbcxSpDXvZw&oe=6974D0C8",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/610971019_17856046947597308_3903452668829497057_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzgwMzI2MDM4ODYyMDY1NjU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=nF1Pvwbk7aQQ7kNvwHitbB2&_nc_oc=AdnP2iJ_MQRSQZ_b0En2UXG8aVA68cwoE_jn2Ud905v30OYNysgE4k1T7wMB_N8P1eI&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=rOxUjGsa-Y9yDDk297hhKw&oh=00_AfpEfdZ-OeU-PE5prPKYQBbu_ofMoCzAzr7gbcxSpDXvZw&oe=6974D0C8"],
    description: "Adidas Spezial heritage sneakers. Retro styling with contemporary comfort technology.",
    details: ["Suede and leather upper", "Gum rubber sole", "Spezial branding", "Retro design", "Made in Vietnam"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "Brown", hex: "#8B4513" }],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "shoe-15",
    name: "Air Max Runner",
    price: 219,
    category: "shoes",
    subcategory: "Sneakers",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/610587043_17856047037597308_5980388559330134684_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwMzI2MTE4NTc3MzMwMDU1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HSsqC3nkZfQQ7kNvwEtQ3jq&_nc_oc=AdlR4HlGoxF_FHnsRfTl0bURWzufFnG2onEMniNUaruEXvlMtfYuYlszzUOlNIRP_60&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfokaRX3TGuE8n0L3T9EeFtTcjsdi9qbWvhqLgdPsXvspQ&oe=6974DDDF",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/610587043_17856047037597308_5980388559330134684_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgwMzI2MTE4NTc3MzMwMDU1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwMjR4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=HSsqC3nkZfQQ7kNvwEtQ3jq&_nc_oc=AdlR4HlGoxF_FHnsRfTl0bURWzufFnG2onEMniNUaruEXvlMtfYuYlszzUOlNIRP_60&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfokaRX3TGuE8n0L3T9EeFtTcjsdi9qbWvhqLgdPsXvspQ&oe=6974DDDF"],
    description: "Air cushioned running sneakers with visible air unit. Maximum comfort for all-day wear.",
    details: ["Air cushioning technology", "Breathable mesh upper", "Visible air unit", "Durable rubber outsole", "Made in Vietnam"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [{ name: "White", hex: "#FFFFFF" }],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "heel-3",
    name: "Griddy Heels Collection",
    price: 259,
    category: "shoes",
    subcategory: "Heels",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616102562_17857418040597308_156586180724933418_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgxMDYwMjU1NDk0MjU1NDQ1MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=2wuwYc_u5b0Q7kNvwEyqyJ6&_nc_oc=Adluwy08J5lpb2Fbk9skrr7Y3M_RMLpiAtAE6vocGw0kOsvsOkoU0bgwOU1YTXSNFA0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfpJPC8fjmwlKpA6rc1Z8N2qoCYK8zMxNsTlbOu1CPFU6A&oe=6974F15B",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616102562_17857418040597308_156586180724933418_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgxMDYwMjU1NDk0MjU1NDQ1MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=2wuwYc_u5b0Q7kNvwEyqyJ6&_nc_oc=Adluwy08J5lpb2Fbk9skrr7Y3M_RMLpiAtAE6vocGw0kOsvsOkoU0bgwOU1YTXSNFA0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfpJPC8fjmwlKpA6rc1Z8N2qoCYK8zMxNsTlbOu1CPFU6A&oe=6974F15B"],
    description: "Classy heels from the Griddy collection. Designed for the fashion-forward woman who values both style and comfort.",
    details: ["Premium leather", "Comfortable heel height", "Elegant silhouette", "Cushioned footbed", "Made in Italy"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    isNew: true,
    inStock: true
  },
  {
    id: "bag-6",
    name: "Griddy Purse",
    price: 279,
    category: "bags",
    subcategory: "Handbags",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616887743_17857418088597308_5253824734817221083_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgxMDYwMjY0Mzc2MTE0MDIwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=2zOzMCVwBVAQ7kNvwHQ94Se&_nc_oc=AdmSMptnSznkBDV1vEQCgZ12utX0vln3R3z_7BwWUhVvFnLpzidJIv9YLveA0ebHiKI&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfrufWY8R6EAgzMDa9-ejlqg71GUhMrt1IhZheux7k4Sqg&oe=6974C10A",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/616887743_17857418088597308_5253824734817221083_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgxMDYwMjY0Mzc2MTE0MDIwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=2zOzMCVwBVAQ7kNvwHQ94Se&_nc_oc=AdmSMptnSznkBDV1vEQCgZ12utX0vln3R3z_7BwWUhVvFnLpzidJIv9YLveA0ebHiKI&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_AfrufWY8R6EAgzMDa9-ejlqg71GUhMrt1IhZheux7k4Sqg&oe=6974C10A"],
    description: "Sophisticated purse from the Griddy collection. Compact yet spacious design for everyday essentials.",
    details: ["Genuine leather", "Multiple compartments", "Chain strap", "Magnetic closure", "Dimensions: 22cm x 18cm x 8cm"],
    colors: [{ name: "Burgundy", hex: "#4A0E0E" }],
    isNew: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: "heel-4",
    name: "Classy Slingback Pumps",
    price: 269,
    category: "shoes",
    subcategory: "Heels",
    image: "https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/617016174_17857418130597308_1496327470011064556_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgxMDYwMjcyOTY4NTY2MTk4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=CUfrZg1oXqoQ7kNvwEWzZmU&_nc_oc=AdkMSodB4aRHF8VZurmIMJSFKz0K4pqQ3HpZXbDzv34vg6ixWo5fhOZDLqG8l55vAo0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_Afr8KQDkWbB72Bq-OAO97CeSX5aoBi5E07v3Cd0aw0Lltg&oe=6974E502",
    images: ["https://scontent-pmo1-1.cdninstagram.com/v/t51.82787-15/617016174_17857418130597308_1496327470011064556_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgxMDYwMjcyOTY4NTY2MTk4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNTB4MTY4OC5zZHIuQzMifQ%3D%3D&_nc_ohc=CUfrZg1oXqoQ7kNvwEWzZmU&_nc_oc=AdkMSodB4aRHF8VZurmIMJSFKz0K4pqQ3HpZXbDzv34vg6ixWo5fhOZDLqG8l55vAo0&_nc_ad=z-m&_nc_cid=1666&_nc_zt=23&_nc_ht=scontent-pmo1-1.cdninstagram.com&_nc_gid=XGFBblfsYBru0_MetIoJRA&oh=00_Afr8KQDkWbB72Bq-OAO97CeSX5aoBi5E07v3Cd0aw0Lltg&oe=6974E502"],
    description: "Classy slingback pumps with elegant design. Perfect for special occasions and professional events.",
    details: ["Patent leather finish", "Slingback strap", "Pointed toe", "Comfortable heel", "Made in Italy"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [{ name: "Red", hex: "#DC143C" }],
    isNew: true,
    inStock: true
  }
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (category: "bags" | "shoes") =>
  products.filter((p) => p.category === category);
export const getNewArrivals = () => products.filter((p) => p.isNew);
export const getBestsellers = () => products.filter((p) => p.isBestseller);
