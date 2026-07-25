export interface Wine {
  id: string;
  name: string;
  vintage: string;
  varietal: 'Pinot Noir' | 'Rosé' | 'Cabernet Sauvignon' | 'Chardonnay';
  price: number;
  image: string;
  region: 'Chehalem Mountains' | 'Red Mountain' | 'Willamette Valley';
  appellation: string;
  alcohol: string;
  limited?: boolean;
  description: string;
  tastingNotes: string[];
  foodPairings: string[];
  cellaringNotes: string;
  accolades?: string;
  productionCases?: number;
}

export const LOGO_URL = "https://lh3.googleusercontent.com/aida/AP1WRLu6ERVSJbBN6-KaV6wsKG8AsSatsJ4hb6R9DYUgjhdeviR38YspAqvmQRYanGZSWn3iiRZ_eU4NyeDp1N8iSbqj3oRBK5J1ZnoSx40X9UkWSUgnENIUAo6H56uu2at0V2ZYbLFdhaelLlx9kV6mMYPKwT2bErHN3g76wzYhyxPjRoN4LxJ-mn036AHZOV3QeUHfRxR2UCm0web83qXc-8_nx3vGrhalgg5F7KseFiXnjoyZVzr6pQbH3VQ";

export const WINES: Wine[] = [
  {
    id: "prima-pinot-noir-2021",
    name: "Prima Pinot Noir",
    vintage: "2021",
    varietal: "Pinot Noir",
    price: 125.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsxt96veUkKVmqy44LXjkpzEqGEVlBrEhRcRPWkC-jETE8G1veksdakLU-vFs3onXDUtkrzaNTs-9RqbWUThs1BlPu9NKTo4wNv8jLh-emXi7DP9BPr9fJrwwFrbOt_5X6zkMTr6WJSTAn7OU3DVspn0t65TB7zq5zM-5COKH_pgs3x9_Ap8u-crF5n9yfs1aNhlDPYuYHpSwYnQ_y1OL8YkrGoGrLg5c26vNloxSPapNqoRONMKyoNKw",
    region: "Chehalem Mountains",
    appellation: "Chehalem Mountains AVA",
    alcohol: "14.1%",
    limited: true,
    description: "Our flagship reserve Pinot Noir crafted from hand-selected micro-blocks of ancient Jory volcanic soil. Unfiltered, biodynamically farmed, aged 18 months in French oak.",
    tastingNotes: ["Black Cherry", "Forest Floor", "Anise", "Silky Cacao Tannins"],
    foodPairings: ["Pan-seared Duck Breast with Cherry Reduction", "Wild Mushroom Truffle Risotto", "Cedar-planked Pacific Salmon"],
    cellaringNotes: "Drink now through 2038. Decant 45 minutes before serving.",
    accolades: "96 Points - Wine Spectator",
    productionCases: 180
  },
  {
    id: "cuvee-giselle-2023",
    name: "Cuvee Giselle Pinot Noir",
    vintage: "2023",
    varietal: "Pinot Noir",
    price: 95.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsH1P1ROmdFBRGfn6LfC5s6WBOCIP2YzxEgN35E86QZofVi2_M2Tdhww0kgbJ_CTfoU6Sw4zY46puWE6JbBWjAPvw9JrC5mHiXgpq3DaMuenAL7g0X0_a2U_I7aJre7yNlleZ25HwFvHJrC0LbGeFJN9cQcRvNzVeMqS0iUaJuWEfsUYQomdlLo66d0M9ESJ3ZkfnBvhtetWgCGRACZ1Nl0-aSuI5vVvhMqR-k9yOnGXdhxHCYIlHOsMA",
    region: "Chehalem Mountains",
    appellation: "Chehalem Mountains AVA",
    alcohol: "13.8%",
    limited: true,
    description: "Named after Ron Lachini's daughter, Giselle. Radiates elegance with dark raspberry, violet florals, and mineral backbone reflecting high-elevation vineyard blocks.",
    tastingNotes: ["Ripe Marionberry", "Crushed Violet", "Cinnamon Spice", "Cedar"],
    foodPairings: ["Grilled Lamb Chops", "Herb-crusted Pork Loin", "Aged Gruyère Cheese"],
    cellaringNotes: "Peak drinking window 2025–2035.",
    accolades: "94 Points - Vinous",
    productionCases: 250
  },
  {
    id: "lachini-estate-2023",
    name: "Lachini Estate Pinot Noir",
    vintage: "2023",
    varietal: "Pinot Noir",
    price: 75.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtHCH-qaw_8fOpQTLbXOtBH9mzYDWtgprnybwzRnSXw5NaTwfZT8z_0ahD2TqyOvNQN0duHXEJr6fZ1mc2CGOYPRF8HQMROhRBN945yfrNcM65DGGXnVgdilXxHlS7dpJ0KbgGQ1eWmxDbvmjOMz7p-_5PeijyPy87gEPncYYxm5PVQICrs5cMCfd3xPoobH1rN7aBTSS8xZ1RaFr8ZwgeAomi3RVYySI7_0MBBeG1qffBG_AzMffygDA",
    region: "Chehalem Mountains",
    appellation: "Willamette Valley AVA",
    alcohol: "13.7%",
    limited: false,
    description: "The classic heartbeat of Lachini Vineyards. Balanced, harmonious, and expressive of Oregon's cool climate with supple red fruits and refined acidity.",
    tastingNotes: ["Red Cherry", "Pomegranate", "Earthy Mineral", "French Oak Vanilla"],
    foodPairings: ["Roasted Pheasant", "Dungeness Crab Cakes", "Roasted Root Vegetables"],
    cellaringNotes: "Enjoys 5–10 years of cellar aging or immediate enjoyment with aerating.",
    accolades: "93 Points - Wine Enthusiast (Editor's Choice)",
    productionCases: 650
  },
  {
    id: "rose-pinot-noir-2024",
    name: "Rosé of Pinot Noir",
    vintage: "2024",
    varietal: "Rosé",
    price: 32.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvJ9haIP9LYKASO3aHQhVb8NvVa9OfmPiX9L-hfaj5k4j2_cJNHKMcVGCFEIkr9y2mzruP3v46_X-Isil3DyqfArvw6Ho5DH_6lOH71geI4tggr9lNncXU1TafNRrLjYpY1N3uFuguKQGO7fv0xrA2Qmw9O6Wnj5NmkOrqt7Mzde5RjicKqZVVcKDH7Rb-P5L9mRuptJDFfiC0GpjN3WflixBWoymxizbjVHLKPafBZltEq5xOM7jxcjw",
    region: "Willamette Valley",
    appellation: "Willamette Valley AVA",
    alcohol: "12.5%",
    limited: false,
    description: "Whole-cluster pressed estate Pinot Noir fruit yields a pale salmon rosé bursting with crisp alpine strawberry, watermelon rind, and bright citrus zest.",
    tastingNotes: ["Wild Strawberry", "White Peach", "Pink Grapefruit", "Wet Stone"],
    foodPairings: ["Chilled Oysters on the Half Shell", "Goat Cheese Crostini", "Summer Berry Salad"],
    cellaringNotes: "Best enjoyed fresh and well-chilled within 2 years of release.",
    accolades: "Top 10 Northwest Rosés 2024",
    productionCases: 400
  },
  {
    id: "sorellini-pinot-noir-2024",
    name: "Sorellini Pinot Noir",
    vintage: "2024",
    varietal: "Pinot Noir",
    price: 42.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLv1b31czMYR-onUuXV9G7EV2igKun-2uaclWJcOS3WuH_H0x6sMRLuNw3TKwlwgeyUKzcxs8cQpwlmm2toN1C-Kxu14R1K6y6CzagyM0d45HQo71wqWPJ-X36ZhwIPxIX03xOnEW3iO1aPxxbyHdKirYmr6BjsAtDmBf4_YOK_IcoEervDfpjb747r13XScPcD1zQ5KEPpOt3c1DWKU3AUMmRjVlPguUuSrTY-FivUnBdyRn6a1uSR0JJI",
    region: "Chehalem Mountains",
    appellation: "Willamette Valley AVA",
    alcohol: "13.5%",
    limited: false,
    description: "Translates to 'Little Sisters' in Italian. An approachable, fruit-forward Pinot Noir brimming with dark plum, clove, and silky rounded tannins.",
    tastingNotes: ["Bing Cherry", "Cranberry", "Baking Spice", "Light Toast"],
    foodPairings: ["Wood-fired Margherita Pizza", "Roasted Chicken with Thyme", "Charcuterie Board"],
    cellaringNotes: "Drink now or hold for up to 5 years.",
    accolades: "91 Points - James Suckling",
    productionCases: 500
  },
  {
    id: "la-bestia-cabernet-2022",
    name: "La Bestia Cabernet Sauvignon",
    vintage: "2022",
    varietal: "Cabernet Sauvignon",
    price: 85.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvk0eGjVRlTGZLeYgsXjoZw5OS1_SqPqNExD1cUzu3kP2jgnuNTbjdYz8JMs2cYKL-tFJif6LGZW5pGsTuXVPkCN-_gnl4RpjbjL8aagXqlUsz2bfK89MJ5iO0CtFtX339hCM1q-NySCj4sbzbn_SQVfSMYRVmXFPZBion6al1-KGIoXznnMGAXpf_ua-VT1kKoZy9myBf0vxn0SkiCPPXCkWAdAomANWtqjvZA21YUnEYagEnqY6r01B4",
    region: "Red Mountain",
    appellation: "Red Mountain AVA, WA",
    alcohol: "14.8%",
    limited: true,
    description: "Sourced from the sun-drenched slopes of Red Mountain. Bold, muscular, and structured with dense blackberry, graphite, espresso, and muscular structure.",
    tastingNotes: ["Black Currant", "Dark Chocolate", "Graphite", "Toasted Oak"],
    foodPairings: ["Prime Ribeye Steak with Garlic Butter", "Braised Beef Short Ribs", "Aged Cheddar"],
    cellaringNotes: "Cellar with confidence for 15+ years. Decant 1 hour prior to serving.",
    accolades: "95 Points - Jeb Dunnuck",
    productionCases: 200
  }
];

export const WINE_CLUB_TIERS = [
  {
    id: "estate-collector",
    name: "Estate Collector",
    bottlesPerShipment: 12,
    frequency: "Bi-annually (Spring & Fall)",
    discount: "20% Off All Purchases",
    shipping: "Complimentary Flat Rate Shipping",
    benefits: [
      "12 bottles per release (customizable)",
      "20% discount on all wines & merchandise",
      "Complimentary tasting for member + 3 guests (unlimited)",
      "Guaranteed allocation of Prima Reserve & Library releases",
      "Invitation to private Harvest Dinner with Ron Lachini",
      "Priority booking for Villa guest suite"
    ],
    priceEstimate: "$720 / shipment"
  },
  {
    id: "vigneron-tier",
    name: "Vigneron Reserve",
    bottlesPerShipment: 6,
    frequency: "Bi-annually (Spring & Fall)",
    discount: "15% Off All Purchases",
    shipping: "50% Discounted Shipping",
    benefits: [
      "6 bottles per release (curated by Winemaker)",
      "15% discount on all wines & merchandise",
      "Complimentary tasting for member + 1 guest (6x per year)",
      "Early access to new vintage releases",
      "Member-only access to Tasting Barn lounge"
    ],
    priceEstimate: "$390 / shipment"
  },
  {
    id: "willamette-explorer",
    name: "Willamette Explorer",
    bottlesPerShipment: 4,
    frequency: "Bi-annually (Spring & Fall)",
    discount: "10% Off All Purchases",
    shipping: "Standard Rates",
    benefits: [
      "4 bottles per release (Pinot Noir focused)",
      "10% discount on wine purchases",
      "Complimentary tasting for 2 guests (2x per year)",
      "Quarterly member newsletter & pairing recipes"
    ],
    priceEstimate: "$240 / shipment"
  }
];
