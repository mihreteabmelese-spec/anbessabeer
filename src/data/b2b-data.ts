export interface B2BProduct {
  id: string;
  code: string;
  name: string;
  category: "Bottles" | "Cans" | "Draught" | "Specialty" | "Multipacks";
  packaging: string;
  unitsPerCase: number;
  volume: string;
  abv: string;
  minimumOrderQuantity: number; // MOQ in cases/kegs
  pricingNote: string;
  image: string;
  description: string;
  palletCapacity: string;
  shelfLife: string;
}

export interface EthiopianRegionOption {
  id: string;
  name: string;
  commercialHub: string;
}

export const ETHIOPIAN_REGIONS: EthiopianRegionOption[] = [
  { id: "addis_ababa", name: "Addis Ababa", commercialHub: "Addis Ababa Central Depot" },
  { id: "oromia", name: "Oromia", commercialHub: "Adama / Bishoftu / Jimma / Hawassa Corridor" },
  { id: "amhara", name: "Amhara", commercialHub: "Bahir Dar / Gondar / Dessie" },
  { id: "tigray", name: "Tigray", commercialHub: "Mekelle / Shire" },
  { id: "sidama", name: "Sidama", commercialHub: "Hawassa Commercial Depot" },
  { id: "central_ethiopia", name: "Central Ethiopia", commercialHub: "Hosanna / Butajira" },
  { id: "south_ethiopia", name: "South Ethiopia", commercialHub: "Arba Minch / Wolaita Sodo" },
  { id: "southwest_ethiopia", name: "Southwest Ethiopia", commercialHub: "Bonga / Mizan Teferi" },
  { id: "somali", name: "Somali", commercialHub: "Jigjiga / Gode" },
  { id: "dire_dawa", name: "Dire Dawa", commercialHub: "Dire Dawa Special Zone Depot" },
  { id: "harari", name: "Harari", commercialHub: "Harar Trade Center" },
  { id: "afar", name: "Afar", commercialHub: "Semera / Awash" },
  { id: "gambela", name: "Gambela", commercialHub: "Gambela Hub" },
  { id: "benishangul_gumuz", name: "Benishangul-Gumuz", commercialHub: "Assosa Hub" },
];

export const BUSINESS_TYPES = [
  {
    id: "distributor",
    label: "Regional Distributor",
    description: "Official territory wholesale distributor",
  },
  { id: "hotel", label: "Hotel / Resort", description: "Hospitality and guest services" },
  { id: "restaurant", label: "Restaurant & Lounge", description: "Dining and catering service" },
  { id: "bar", label: "Bar / Club", description: "Beverage service venue" },
  {
    id: "supermarket",
    label: "Supermarket / Hypermarket",
    description: "Modern trade & grocery chain",
  },
  { id: "retailer", label: "Beverage Retailer / Grocery", description: "Local retail shop" },
  {
    id: "wholesaler",
    label: "Independent Wholesaler",
    description: "Sub-distributor & bulk resale",
  },
  {
    id: "other",
    label: "Other Commercial Business",
    description: "Corporate, events, or institutional",
  },
] as const;

export const B2B_PRODUCTS: B2BProduct[] = [
  {
    id: "prod-1",
    code: "ANB-BTL-330",
    name: "Anbessa Premium Lager Glass Bottle",
    category: "Bottles",
    packaging: "Returnable Glass Crate (24 x 330ml)",
    unitsPerCase: 24,
    volume: "330ml",
    abv: "5.0% ABV",
    minimumOrderQuantity: 20, // 20 crates
    pricingNote: "Volume tier quote upon business verification",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785293044/A6_zqiuqk.jpg",
    description:
      "The flagship golden lager brewed with select Ethiopian barley and pristine spring water. High turnover for bars, hotels and retail.",
    palletCapacity: "60 crates / pallet (1,440 bottles)",
    shelfLife: "12 Months",
  },
  {
    id: "prod-2",
    code: "ANB-CAN-500",
    name: "Anbessa Lion Emblem Can",
    category: "Cans",
    packaging: "Shrink Tray (24 x 500ml Cans)",
    unitsPerCase: 24,
    volume: "500ml",
    abv: "5.0% ABV",
    minimumOrderQuantity: 15, // 15 trays
    pricingNote: "Tiered wholesale pricing based on monthly volume",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292812/A8_lndr8m.jpg",
    description:
      "Aluminum can packaging offering superior freshness retention, portability, and excellent shelf presence for supermarkets and resorts.",
    palletCapacity: "72 trays / pallet (1,728 cans)",
    shelfLife: "12 Months",
  },
  {
    id: "prod-3",
    code: "ANB-KEG-30L",
    name: "Anbessa Fresh Draught Keg (30L)",
    category: "Draught",
    packaging: "Stainless Steel DIN Keg (30 Liters)",
    unitsPerCase: 1,
    volume: "30 Liters (~90 Glasses)",
    abv: "5.0% ABV",
    minimumOrderQuantity: 5, // 5 kegs
    pricingNote: "Includes brewery tap line maintenance support",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292800/A7_rjmoon.jpg",
    description:
      "Direct brewery fresh draft for high-volume bars, hotels, taprooms and restaurants. Delivers perfect head and crisp finish on tap.",
    palletCapacity: "12 kegs / pallet",
    shelfLife: "60 Days (Cold Chain)",
  },
  {
    id: "prod-4",
    code: "ANB-KEG-50L",
    name: "Anbessa Master Draught Keg (50L)",
    category: "Draught",
    packaging: "Stainless Steel DIN Keg (50 Liters)",
    unitsPerCase: 1,
    volume: "50 Liters (~150 Glasses)",
    abv: "5.0% ABV",
    minimumOrderQuantity: 4, // 4 kegs
    pricingNote: "High-volume venue commercial terms available",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292800/A7_rjmoon.jpg",
    description:
      "Maximum efficiency 50L draught keg for major venues, club events, and festival catering with high-velocity pours.",
    palletCapacity: "8 kegs / pallet",
    shelfLife: "60 Days (Cold Chain)",
  },
  {
    id: "prod-5",
    code: "ANB-AMB-330",
    name: "Anbessa Amber Reserve",
    category: "Specialty",
    packaging: "Export Corrugated Carton (24 x 330ml)",
    unitsPerCase: 24,
    volume: "330ml",
    abv: "5.5% ABV",
    minimumOrderQuantity: 10, // 10 cartons
    pricingNote: "Specialty specialty tier pricing",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292853/A9_dktafi.jpg",
    description:
      "Rich toasted malt aroma with deep amber hue. Highly requested in upscale lounges, luxury hotels and specialty dining establishments.",
    palletCapacity: "65 cartons / pallet",
    shelfLife: "12 Months",
  },
  {
    id: "prod-6",
    code: "ANB-EXP-330",
    name: "Anbessa Export Edition Gold",
    category: "Specialty",
    packaging: "International Grade Carton (24 x 330ml)",
    unitsPerCase: 24,
    volume: "330ml",
    abv: "5.2% ABV",
    minimumOrderQuantity: 25, // 25 cartons
    pricingNote: "Export & regional corridor contract rates",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292891/A12_m6ywhr.jpg",
    description:
      "Premium export quality recipe with reinforced packaging for cross-border transit, duty-free shops, and executive hospitality.",
    palletCapacity: "65 cartons / pallet",
    shelfLife: "18 Months",
  },
  {
    id: "prod-7",
    code: "ANB-PACK-6X",
    name: "Anbessa Chill Multipack (6-Pack Bundle)",
    category: "Multipacks",
    packaging: "Master Case (4 x 6-Packs = 24 Bottles)",
    unitsPerCase: 24,
    volume: "6 x 330ml per pack",
    abv: "5.0% ABV",
    minimumOrderQuantity: 15, // 15 master cases
    pricingNote: "Retail promotional rate available",
    image: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292876/A11_eevvqg.jpg",
    description:
      "Consumer-ready retail packs in branded cardboard carriers, ideal for supermarkets, convenience stores and take-home retail.",
    palletCapacity: "60 master cases / pallet",
    shelfLife: "12 Months",
  },
];

export interface B2BOrderItem {
  productId: string;
  productCode: string;
  productName: string;
  packaging: string;
  unitsPerCase: number;
  cases: number;
  totalUnits: number;
}

export interface B2BOrderSubmission {
  orderId: string;
  submittedAt: string;
  businessName: string;
  businessType: string;
  customBusinessType?: string;
  tinNumber?: string;
  contactPerson: string;
  phone: string;
  email: string;
  region: string;
  city: string;
  deliveryAddress: string;
  items: B2BOrderItem[];
  totalCases: number;
  totalUnits: number;
  preferredDeliveryDate: string;
  paymentTerms: string;
  status:
    "Submitted" | "Under Review" | "Approved" | "Preparing" | "Out for Delivery" | "Completed";
  notes?: string;
}

export interface DistributorApplicationSubmission {
  applicationId: string;
  submittedAt: string;
  companyName: string;
  tradeLicenseNo: string;
  tinNumber: string;
  contactPerson: string;
  phone: string;
  email: string;
  region: string;
  city: string;
  warehouseAddress: string;
  distributionArea: string;
  storageCapacitySqM: string;
  truckFleetCount: string;
  yearsInDistribution: string;
  currentBrandsDistributed: string;
  estimatedMonthlyVolumeCases: string;
  status: "Under Review";
  notes?: string;
}

// LocalStorage helpers for mock persistence and state demonstration
export const B2B_STORAGE_KEYS = {
  ORDERS: "anbessa_b2b_orders",
  APPLICATIONS: "anbessa_b2b_distributor_applications",
  SAVED_BUSINESS_PROFILE: "anbessa_b2b_saved_profile",
};

export function getSavedB2BOrders(): B2BOrderSubmission[] {
  if (typeof window === "undefined") return getInitialSampleOrders();
  try {
    const raw = localStorage.getItem(B2B_STORAGE_KEYS.ORDERS);
    return raw ? JSON.parse(raw) : getInitialSampleOrders();
  } catch {
    return getInitialSampleOrders();
  }
}

export function saveB2BOrder(order: B2BOrderSubmission): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getSavedB2BOrders();
    const updated = [order, ...existing.filter((o) => o.orderId !== order.orderId)];
    localStorage.setItem(B2B_STORAGE_KEYS.ORDERS, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to save B2B order to storage", e);
  }
}

export function getSavedDistributorApplications(): DistributorApplicationSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(B2B_STORAGE_KEYS.APPLICATIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDistributorApplication(app: DistributorApplicationSubmission): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getSavedDistributorApplications();
    const updated = [app, ...existing.filter((a) => a.applicationId !== app.applicationId)];
    localStorage.setItem(B2B_STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to save application to storage", e);
  }
}

export function getInitialSampleOrders(): B2BOrderSubmission[] {
  return [
    {
      orderId: "ANB-B2B-2026-8192",
      submittedAt: "2026-08-14T09:30:00Z",
      businessName: "Abyssinia Grand Hotel & Lounge",
      businessType: "Hotel / Resort",
      tinNumber: "0059281944",
      contactPerson: "Dawit Haile",
      phone: "+251 911 234 567",
      email: "procurement@abyssiniagrand.et",
      region: "Addis Ababa",
      city: "Bole Sub-city, Addis Ababa",
      deliveryAddress: "Airport Road, Behind Millennium Hall",
      items: [
        {
          productId: "prod-1",
          productCode: "ANB-BTL-330",
          productName: "Anbessa Premium Lager Glass Bottle",
          packaging: "Returnable Glass Crate (24 x 330ml)",
          unitsPerCase: 24,
          cases: 50,
          totalUnits: 1200,
        },
        {
          productId: "prod-3",
          productCode: "ANB-KEG-30L",
          productName: "Anbessa Fresh Draught Keg (30L)",
          packaging: "Stainless Steel DIN Keg (30 Liters)",
          unitsPerCase: 1,
          cases: 8,
          totalUnits: 8,
        },
      ],
      totalCases: 58,
      totalUnits: 1208,
      preferredDeliveryDate: "2026-08-18",
      paymentTerms: "Bank Transfer (Commercial Bank of Ethiopia)",
      status: "Under Review",
      notes: "Delivery via loading bay at Basement 1. Forklift accessible.",
    },
  ];
}
