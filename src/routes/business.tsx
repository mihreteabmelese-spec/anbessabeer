import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  B2B_PRODUCTS,
  ETHIOPIAN_REGIONS,
  BUSINESS_TYPES,
  type B2BProduct,
  type B2BOrderItem,
  type B2BOrderSubmission,
  type DistributorApplicationSubmission,
  getSavedB2BOrders,
  saveB2BOrder,
  getSavedDistributorApplications,
  saveDistributorApplication,
  getInitialSampleOrders,
} from "@/data/b2b-data";
import {
  Building2,
  Truck,
  PackageCheck,
  ShoppingBag,
  ClipboardList,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight,
  ArrowLeft,
  Search,
  Plus,
  Minus,
  Trash2,
  FileText,
  ShieldCheck,
  Award,
  Layers,
  HelpCircle,
  Warehouse,
  Send,
  Download,
} from "lucide-react";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "B2B & Distributor Portal | Anbessa Beer" },
      {
        name: "description",
        content:
          "Official wholesale and distributor portal for Anbessa Beer in Ethiopia. Wholesale orders, regional distribution partnerships, and business client management.",
      },
    ],
  }),
  component: BusinessPortalPage,
});

const gold = "#e5c04c";
const logoUrl =
  "https://res.cloudinary.com/z2zsqkap/image/upload/v1785294250/anbessa_logo_A_o4loi0.png";

function optimizeCloudinaryUrl(url: string, width = 600) {
  if (!url || !url.includes("cloudinary.com")) return url;
  if (url.includes("/upload/f_auto,")) {
    return url;
  }
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}

type TabType = "catalog" | "order" | "distributor" | "dashboard" | "contact";

function BusinessPortalPage() {
  const [activeTab, setActiveTab] = useState<TabType>("catalog");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Orders & Applications State
  const [savedOrders, setSavedOrders] = useState<B2BOrderSubmission[]>(() =>
    getInitialSampleOrders(),
  );
  const [submittedOrder, setSubmittedOrder] = useState<B2BOrderSubmission | null>(null);
  const [submittedApp, setSubmittedApp] = useState<DistributorApplicationSubmission | null>(null);
  const [orderSearchId, setOrderSearchId] = useState<string>("");

  useEffect(() => {
    setSavedOrders(getSavedB2BOrders());
  }, []);

  // Order Form State
  const [orderForm, setOrderForm] = useState({
    businessName: "",
    businessType: "hotel",
    customBusinessType: "",
    tinNumber: "",
    contactPerson: "",
    phone: "",
    email: "",
    region: "addis_ababa",
    city: "",
    deliveryAddress: "",
    preferredDeliveryDate: "",
    paymentTerms: "bank_transfer",
    notes: "",
  });

  // Distributor Form State
  const [distributorForm, setDistributorForm] = useState({
    companyName: "",
    tradeLicenseNo: "",
    tinNumber: "",
    contactPerson: "",
    phone: "",
    email: "",
    region: "addis_ababa",
    city: "",
    warehouseAddress: "",
    distributionArea: "",
    storageCapacitySqM: "",
    truckFleetCount: "",
    yearsInDistribution: "3-5",
    currentBrandsDistributed: "",
    estimatedMonthlyVolumeCases: "5000",
    notes: "",
  });

  // Filter products
  const filteredProducts = useMemo(() => {
    return B2B_PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === "All" || p.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.packaging.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart calculations
  const cartItems: B2BOrderItem[] = useMemo(() => {
    const items: B2BOrderItem[] = [];
    for (const [prodId, cases] of Object.entries(cart)) {
      if (cases > 0) {
        const prod = B2B_PRODUCTS.find((p) => p.id === prodId);
        if (prod) {
          items.push({
            productId: prod.id,
            productCode: prod.code,
            productName: prod.name,
            packaging: prod.packaging,
            unitsPerCase: prod.unitsPerCase,
            cases: cases,
            totalUnits: cases * prod.unitsPerCase,
          });
        }
      }
    }
    return items;
  }, [cart]);

  const totalCasesInCart = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.cases, 0);
  }, [cartItems]);

  const totalUnitsInCart = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.totalUnits, 0);
  }, [cartItems]);

  // Cart operations
  const updateQuantity = (productId: string, delta: number) => {
    const prod = B2B_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    setCart((prev) => {
      const current = prev[productId] || 0;
      let next = current + delta;
      if (next < 0) next = 0;

      // If adding from 0, snap directly to Minimum Order Quantity (MOQ)
      if (current === 0 && delta > 0 && prod.minimumOrderQuantity > 1) {
        next = prod.minimumOrderQuantity;
      } else if (next > 0 && next < prod.minimumOrderQuantity && delta < 0) {
        next = 0; // Removing below MOQ clears the item
      }

      const copy = { ...prev };
      if (next === 0) {
        delete copy[productId];
      } else {
        copy[productId] = next;
      }
      return copy;
    });
  };

  const setDirectQuantity = (productId: string, val: number) => {
    const prod = B2B_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    setCart((prev) => {
      const copy = { ...prev };
      if (val <= 0) {
        delete copy[productId];
      } else {
        copy[productId] = val;
      }
      return copy;
    });
  };

  const removeCartItem = (productId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Please add at least one product to your wholesale order request.");
      return;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `ANB-B2B-2026-${randomSuffix}`;

    const regionObj = ETHIOPIAN_REGIONS.find((r) => r.id === orderForm.region);
    const regionName = regionObj ? regionObj.name : orderForm.region;

    const bType = BUSINESS_TYPES.find((b) => b.id === orderForm.businessType);
    const bTypeLabel = bType ? bType.label : orderForm.businessType;

    const newOrder: B2BOrderSubmission = {
      orderId,
      submittedAt: new Date().toISOString(),
      businessName: orderForm.businessName,
      businessType: bTypeLabel,
      customBusinessType:
        orderForm.businessType === "other" ? orderForm.customBusinessType : undefined,
      tinNumber: orderForm.tinNumber,
      contactPerson: orderForm.contactPerson,
      phone: orderForm.phone,
      email: orderForm.email,
      region: regionName,
      city: orderForm.city,
      deliveryAddress: orderForm.deliveryAddress,
      items: cartItems,
      totalCases: totalCasesInCart,
      totalUnits: totalUnitsInCart,
      preferredDeliveryDate: orderForm.preferredDeliveryDate || "Earliest Available Batch",
      paymentTerms: orderForm.paymentTerms,
      status: "Under Review",
      notes: orderForm.notes,
    };

    saveB2BOrder(newOrder);
    setSavedOrders(getSavedB2BOrders());
    setSubmittedOrder(newOrder);
    setCart({});
  };

  const handleDistributorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const appId = `ANB-DIST-2026-${randomSuffix}`;

    const regionObj = ETHIOPIAN_REGIONS.find((r) => r.id === distributorForm.region);
    const regionName = regionObj ? regionObj.name : distributorForm.region;

    const newApp: DistributorApplicationSubmission = {
      applicationId: appId,
      submittedAt: new Date().toISOString(),
      companyName: distributorForm.companyName,
      tradeLicenseNo: distributorForm.tradeLicenseNo,
      tinNumber: distributorForm.tinNumber,
      contactPerson: distributorForm.contactPerson,
      phone: distributorForm.phone,
      email: distributorForm.email,
      region: regionName,
      city: distributorForm.city,
      warehouseAddress: distributorForm.warehouseAddress,
      distributionArea: distributorForm.distributionArea,
      storageCapacitySqM: distributorForm.storageCapacitySqM,
      truckFleetCount: distributorForm.truckFleetCount,
      yearsInDistribution: distributorForm.yearsInDistribution,
      currentBrandsDistributed: distributorForm.currentBrandsDistributed,
      estimatedMonthlyVolumeCases: distributorForm.estimatedMonthlyVolumeCases,
      status: "Under Review",
      notes: distributorForm.notes,
    };

    saveDistributorApplication(newApp);
    setSubmittedApp(newApp);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-gold selection:text-charcoal">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-border/50 transition-all">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src={optimizeCloudinaryUrl(logoUrl, 100)}
                alt="Anbessa logo"
                className="w-8 h-8 object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg text-foreground leading-none">
                  Anbessa
                </span>
                <span className="text-[10px] tracking-[0.2em] text-gold uppercase font-semibold">
                  Commercial Portal
                </span>
              </div>
            </Link>
            <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gold/15 text-gold border border-gold/30">
              B2B &amp; Wholesale
            </span>
          </div>

          {/* Navigation tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-charcoal-mid/60 p-1 rounded-full border border-border/50 text-xs font-medium">
            <button
              onClick={() => {
                setActiveTab("catalog");
                setSubmittedOrder(null);
              }}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                activeTab === "catalog"
                  ? "bg-gold text-charcoal font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Wholesale Catalog
            </button>
            <button
              onClick={() => {
                setActiveTab("order");
                setSubmittedOrder(null);
              }}
              className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === "order"
                  ? "bg-gold text-charcoal font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Order Request</span>
              {totalCasesInCart > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-charcoal text-gold font-bold">
                  {totalCasesInCart}
                </span>
              )}
            </button>
            <button
              onClick={() => {
                setActiveTab("distributor");
                setSubmittedApp(null);
              }}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                activeTab === "distributor"
                  ? "bg-gold text-charcoal font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Distributor Application
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                activeTab === "dashboard"
                  ? "bg-gold text-charcoal font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Order Tracker ({savedOrders.length})
            </button>
            <button
              onClick={() => setActiveTab("contact")}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                activeTab === "contact"
                  ? "bg-gold text-charcoal font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Commercial Desk
            </button>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-border/60 hover:border-gold/50 bg-charcoal-mid/60 text-foreground hover:text-gold transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Consumer Site</span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="lg:hidden flex overflow-x-auto gap-2 px-4 py-2 bg-charcoal-mid/40 border-t border-border/30 no-scrollbar text-xs">
          <button
            onClick={() => {
              setActiveTab("catalog");
              setSubmittedOrder(null);
            }}
            className={`px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${
              activeTab === "catalog"
                ? "bg-gold text-charcoal font-bold"
                : "bg-charcoal text-muted-foreground"
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => {
              setActiveTab("order");
              setSubmittedOrder(null);
            }}
            className={`px-3 py-1 rounded-full whitespace-nowrap shrink-0 flex items-center gap-1 ${
              activeTab === "order"
                ? "bg-gold text-charcoal font-bold"
                : "bg-charcoal text-muted-foreground"
            }`}
          >
            <span>Order</span>
            {totalCasesInCart > 0 && (
              <span className="w-4 h-4 rounded-full bg-gold text-charcoal text-[10px] font-bold flex items-center justify-center">
                {totalCasesInCart}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab("distributor");
              setSubmittedApp(null);
            }}
            className={`px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${
              activeTab === "distributor"
                ? "bg-gold text-charcoal font-bold"
                : "bg-charcoal text-muted-foreground"
            }`}
          >
            Distributor Form
          </button>
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${
              activeTab === "dashboard"
                ? "bg-gold text-charcoal font-bold"
                : "bg-charcoal text-muted-foreground"
            }`}
          >
            Tracker
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${
              activeTab === "contact"
                ? "bg-gold text-charcoal font-bold"
                : "bg-charcoal text-muted-foreground"
            }`}
          >
            Commercial Desk
          </button>
        </div>
      </header>

      {/* Main Hero Header */}
      <section className="relative overflow-hidden py-14 md:py-20 border-b border-border/40 bg-gradient-to-b from-charcoal to-background">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold/15 text-gold border border-gold/30 mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>United Beverages Commercial Trade Division</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground font-bold tracking-tight mb-4">
              Partner With <span className="text-gold-gradient italic">Anbessa</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-8">
              Built for regional distributors, hotels, supermarkets, restaurants, retailers,
              wholesalers, and commercial trade partners across all regions of Ethiopia.
            </p>

            {/* Quick Metrics / Guarantees */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-border/40">
              <div className="p-3 rounded-xl bg-charcoal-mid/40 border border-border/40">
                <div className="flex items-center gap-2 text-gold mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Logistics
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground">National Depots</p>
                <p className="text-[11px] text-muted-foreground">Direct brewery dispatch</p>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-mid/40 border border-border/40">
                <div className="flex items-center gap-2 text-gold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Cold Chain
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground">Peak Freshness</p>
                <p className="text-[11px] text-muted-foreground">Draft &amp; packaged security</p>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-mid/40 border border-border/40">
                <div className="flex items-center gap-2 text-gold mb-1">
                  <Award className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Accounts
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground">Dedicated Reps</p>
                <p className="text-[11px] text-muted-foreground">Custom commercial terms</p>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-mid/40 border border-border/40">
                <div className="flex items-center gap-2 text-gold mb-1">
                  <ClipboardList className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Ordering
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground">Live Tracking</p>
                <p className="text-[11px] text-muted-foreground">Transparent status updates</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dynamic Workspace based on Active Tab */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-8">
        {/* ========================================================================= */}
        {/* TAB 1: WHOLESALE CATALOG & PRODUCT EXPLORER */}
        {/* ========================================================================= */}
        {activeTab === "catalog" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Catalog Header & Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border/50">
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground font-bold">
                  Wholesale Product Portfolio
                </h2>
                <p className="text-muted-foreground text-xs md:text-sm">
                  Select products and configure case quantities. Minimum order quantities (MOQ)
                  apply per SKU.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SKU or packaging..."
                    className="w-full sm:w-60 pl-9 pr-4 py-2 rounded-full bg-charcoal-mid border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold"
                  />
                </div>

                {totalCasesInCart > 0 && (
                  <button
                    onClick={() => setActiveTab("order")}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shadow-lg transition-all"
                    style={{ background: gold, color: "#1a1a1a" }}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Review Order ({totalCasesInCart} cases)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {["All", "Bottles", "Cans", "Draught", "Specialty", "Multipacks"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                    selectedCategory === cat
                      ? "bg-gold text-charcoal border-gold font-bold shadow-md"
                      : "bg-charcoal-mid/60 border-border text-muted-foreground hover:text-foreground hover:border-gold/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => {
                const inCart = cart[prod.id] || 0;
                return (
                  <div
                    key={prod.id}
                    className="rounded-2xl bg-charcoal-mid/70 border border-border/60 hover:border-gold/50 transition-all flex flex-col overflow-hidden group shadow-lg"
                  >
                    <div className="relative aspect-16/10 bg-black/40 p-4 flex items-center justify-center overflow-hidden">
                      <img
                        src={optimizeCloudinaryUrl(prod.image, 400)}
                        alt={prod.name}
                        className="h-full max-h-44 object-contain group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-charcoal/90 text-gold border border-gold/30 backdrop-blur-sm">
                        {prod.code}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-semibold bg-black/70 text-foreground/90 backdrop-blur-sm">
                        {prod.abv}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                            {prod.category}
                          </span>
                          <span className="text-[11px] text-muted-foreground font-mono">
                            {prod.unitsPerCase > 1
                              ? `${prod.unitsPerCase} units/case`
                              : "Single unit"}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-foreground mb-2 leading-snug">
                          {prod.name}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                          {prod.description}
                        </p>

                        <div className="space-y-1.5 text-[11px] text-muted-foreground bg-charcoal/60 p-3 rounded-xl border border-border/40 mb-4 font-mono">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Packaging:</span>
                            <span className="text-foreground font-semibold text-right">
                              {prod.packaging}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Pallet Specs:</span>
                            <span className="text-foreground text-right">
                              {prod.palletCapacity}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Min. Order (MOQ):</span>
                            <span className="text-gold font-bold">
                              {prod.minimumOrderQuantity} Cases/Units
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Pricing Tier:</span>
                            <span className="text-foreground font-medium text-right">
                              {prod.pricingNote}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Selector & Order Action */}
                      <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-3">
                        {inCart === 0 ? (
                          <button
                            onClick={() => updateQuantity(prod.id, prod.minimumOrderQuantity)}
                            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-gold/40 hover:bg-gold hover:text-charcoal text-gold transition-all flex items-center justify-center gap-2"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Order (MOQ: {prod.minimumOrderQuantity})</span>
                          </button>
                        ) : (
                          <div className="w-full flex items-center justify-between gap-2 bg-charcoal p-1.5 rounded-xl border border-gold/50">
                            <button
                              onClick={() => updateQuantity(prod.id, -1)}
                              className="w-8 h-8 rounded-lg bg-charcoal-mid text-foreground hover:text-gold flex items-center justify-center font-bold"
                              title="Decrease cases"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <div className="text-center">
                              <span className="font-bold text-sm text-gold font-mono">
                                {inCart}
                              </span>
                              <span className="text-[10px] text-muted-foreground block leading-none">
                                cases ({inCart * prod.unitsPerCase} units)
                              </span>
                            </div>
                            <button
                              onClick={() => updateQuantity(prod.id, 1)}
                              className="w-8 h-8 rounded-lg bg-charcoal-mid text-foreground hover:text-gold flex items-center justify-center font-bold"
                              title="Increase cases"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom floating cart bar */}
            {totalCasesInCart > 0 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] bg-charcoal-mid/95 backdrop-blur-md border border-gold/60 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4 animate-in slide-in-from-bottom-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold text-charcoal flex items-center justify-center font-bold">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">
                      {cartItems.length} Products Selected
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {totalCasesInCart} Total Cases • ~{totalUnitsInCart.toLocaleString()} Packaged
                      Units
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab("order")}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-opacity whitespace-nowrap"
                  style={{ background: gold, color: "#1a1a1a" }}
                >
                  Proceed to Order Form →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: WHOLESALE ORDER REQUEST & CHECKOUT FORM */}
        {/* ========================================================================= */}
        {activeTab === "order" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {submittedOrder ? (
              <div className="max-w-2xl mx-auto rounded-2xl bg-charcoal-mid border border-gold/50 p-8 text-center shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-gold/20 text-gold flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-gold/15 text-gold border border-gold/30">
                  {submittedOrder.orderId}
                </span>
                <h2 className="font-display text-3xl font-bold text-foreground mt-4 mb-2">
                  Order Request Submitted
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Thank you,{" "}
                  <strong className="text-foreground">{submittedOrder.businessName}</strong>. Your
                  wholesale request has been received by the United Beverages Commercial Dispatch
                  Division.
                </p>

                <div className="bg-charcoal/80 rounded-xl p-4 border border-border/40 text-left text-xs text-muted-foreground space-y-2 mb-6 font-mono">
                  <div className="flex justify-between">
                    <span>Reference ID:</span>
                    <span className="text-gold font-bold">{submittedOrder.orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Client:</span>
                    <span className="text-foreground">
                      {submittedOrder.businessName} ({submittedOrder.businessType})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Territory:</span>
                    <span className="text-foreground">
                      {submittedOrder.city}, {submittedOrder.region}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Volume:</span>
                    <span className="text-foreground font-bold">
                      {submittedOrder.totalCases} Cases (~{submittedOrder.totalUnits} Units)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="text-amber-400 font-bold">Pending Commercial Review</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gold/10 border border-gold/20 text-left text-xs text-gold/90 mb-6">
                  <p className="font-semibold mb-1">Next Steps:</p>
                  <p className="text-[11px] leading-relaxed">
                    Our dedicated regional territory account manager will contact{" "}
                    {submittedOrder.contactPerson} ({submittedOrder.phone}) to verify proforma
                    invoice, schedule brewery direct dispatch, and confirm credit or bank settlement
                    terms.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => {
                      setSubmittedOrder(null);
                      setActiveTab("dashboard");
                    }}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-charcoal border border-border text-foreground hover:border-gold/50 transition-all"
                  >
                    View in Order Tracker
                  </button>
                  <button
                    onClick={() => {
                      setSubmittedOrder(null);
                      setActiveTab("catalog");
                    }}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity"
                    style={{ background: gold, color: "#1a1a1a" }}
                  >
                    Place Another Request
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Form: Business details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="p-6 rounded-2xl bg-charcoal-mid/80 border border-border">
                    <div className="flex items-center gap-2 mb-4 text-gold">
                      <Building2 className="w-5 h-5" />
                      <h3 className="font-display text-xl font-bold text-foreground">
                        Business &amp; Delivery Information
                      </h3>
                    </div>

                    <form
                      id="b2b-order-form"
                      onSubmit={handleOrderSubmit}
                      className="space-y-4 text-xs"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Registered Business Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Radisson Blu Hotel / Nile Bar &amp; Lounge"
                            value={orderForm.businessName}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, businessName: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>

                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Business Type *
                          </label>
                          <select
                            value={orderForm.businessType}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, businessType: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          >
                            {BUSINESS_TYPES.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {orderForm.businessType === "other" && (
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Specify Business Type *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Catering Agency, Embassy, Event Organizer"
                            value={orderForm.customBusinessType}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, customBusinessType: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Contact Person Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Full name of procurement manager"
                            value={orderForm.contactPerson}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, contactPerson: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>

                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Business TIN Number (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="10-digit Tax Identification Number"
                            value={orderForm.tinNumber}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, tinNumber: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Direct Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+251 91 123 4567"
                            value={orderForm.phone}
                            onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Commercial Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="procurement@company.et"
                            value={orderForm.email}
                            onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Ethiopian Region *
                          </label>
                          <select
                            value={orderForm.region}
                            onChange={(e) => setOrderForm({ ...orderForm, region: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          >
                            {ETHIOPIAN_REGIONS.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            City / Sub-City / Woreda *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Bole Sub-city / Adama Kebele 04"
                            value={orderForm.city}
                            onChange={(e) => setOrderForm({ ...orderForm, city: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Specific Delivery Address / Warehouse Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Street name, landmark, warehouse loading gate number"
                          value={orderForm.deliveryAddress}
                          onChange={(e) =>
                            setOrderForm({ ...orderForm, deliveryAddress: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Requested Delivery Date
                          </label>
                          <input
                            type="date"
                            value={orderForm.preferredDeliveryDate}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, preferredDeliveryDate: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          />
                        </div>

                        <div>
                          <label className="block text-muted-foreground mb-1.5 font-medium">
                            Preferred Settlement Terms
                          </label>
                          <select
                            value={orderForm.paymentTerms}
                            onChange={(e) =>
                              setOrderForm({ ...orderForm, paymentTerms: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                          >
                            <option value="bank_transfer">
                              Bank Transfer (CBE / Awash / Dashen / Telebirr)
                            </option>
                            <option value="cash_on_delivery">
                              Cash On Delivery / Certified Cheque
                            </option>
                            <option value="credit_facility">
                              Approved Corporate Credit Facility (30 Days)
                            </option>
                            <option value="letter_of_credit">
                              Letter of Credit (Export / Special Corridor)
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Delivery Instructions / Forklift &amp; Gate Access (Optional)
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Provide any specific unloading specifications, gate pass requirements, or draft installation needs."
                          value={orderForm.notes}
                          onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>
                    </form>
                  </div>
                </div>

                {/* Right Sidebar: Order Summary */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 rounded-2xl bg-charcoal-mid/80 border border-border flex flex-col justify-between sticky top-24">
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-border/50 mb-4">
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="w-5 h-5 text-gold" />
                          <h3 className="font-display text-lg font-bold text-foreground">
                            Order Request Items
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("catalog")}
                          className="text-xs text-gold hover:underline font-semibold"
                        >
                          + Add More Products
                        </button>
                      </div>

                      {cartItems.length === 0 ? (
                        <div className="text-center py-10 px-4">
                          <PackageCheck className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                          <p className="text-sm font-semibold text-foreground mb-1">
                            Your Order Request is Empty
                          </p>
                          <p className="text-xs text-muted-foreground mb-4">
                            Browse the wholesale catalog and add product cases respecting minimum
                            order requirements.
                          </p>
                          <button
                            type="button"
                            onClick={() => setActiveTab("catalog")}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-gold text-charcoal shadow-sm"
                          >
                            Browse Catalog
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                          {cartItems.map((item) => (
                            <div
                              key={item.productId}
                              className="p-3 rounded-xl bg-charcoal border border-border/60 flex items-center justify-between gap-3 text-xs"
                            >
                              <div className="min-w-0 flex-1">
                                <span className="text-[10px] font-mono text-gold font-semibold uppercase block">
                                  {item.productCode}
                                </span>
                                <h4 className="font-bold text-foreground truncate">
                                  {item.productName}
                                </h4>
                                <p className="text-[11px] text-muted-foreground">
                                  {item.packaging}
                                </p>
                              </div>

                              <div className="flex items-center gap-2">
                                <div className="text-right">
                                  <span className="font-mono font-bold text-gold text-sm">
                                    {item.cases}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground block leading-none">
                                    cases
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeCartItem(item.productId)}
                                  className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-charcoal-mid transition-colors"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Summary Metrics */}
                      {cartItems.length > 0 && (
                        <div className="pt-4 mt-4 border-t border-border/40 space-y-2 text-xs">
                          <div className="flex justify-between text-muted-foreground">
                            <span>Total Requested Cases / Kegs:</span>
                            <span className="font-mono font-bold text-foreground">
                              {totalCasesInCart}
                            </span>
                          </div>
                          <div className="flex justify-between text-muted-foreground">
                            <span>Estimated Total Packaged Units:</span>
                            <span className="font-mono font-bold text-foreground">
                              ~{totalUnitsInCart.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-muted-foreground">
                            <span>Commercial Pricing:</span>
                            <span className="font-semibold text-gold">
                              Formal Proforma upon Review
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-6 mt-6 border-t border-border/40">
                      <button
                        type="submit"
                        form="b2b-order-form"
                        disabled={cartItems.length === 0}
                        className="w-full py-3 px-4 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ background: gold, color: "#1a1a1a" }}
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Wholesale Order Request</span>
                      </button>
                      <p className="text-[11px] text-center text-muted-foreground mt-2">
                        Submitting generates a tracking reference. No payment is charged immediately
                        online.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: DISTRIBUTOR PARTNERSHIP APPLICATION */}
        {/* ========================================================================= */}
        {activeTab === "distributor" && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            {submittedApp ? (
              <div className="rounded-2xl bg-charcoal-mid border border-gold/50 p-8 text-center shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-gold/20 text-gold flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-gold/15 text-gold border border-gold/30">
                  {submittedApp.applicationId}
                </span>
                <h2 className="font-display text-3xl font-bold text-foreground mt-4 mb-2">
                  Distributor Application Submitted
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Thank you, <strong className="text-foreground">{submittedApp.companyName}</strong>
                  . Your regional distributor partnership application is now registered for review
                  by the Commercial Board of United Beverages Share Company.
                </p>

                <div className="bg-charcoal/80 rounded-xl p-4 border border-border/40 text-left text-xs text-muted-foreground space-y-2 mb-6 font-mono max-w-xl mx-auto">
                  <div className="flex justify-between">
                    <span>Application ID:</span>
                    <span className="text-gold font-bold">{submittedApp.applicationId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Company:</span>
                    <span className="text-foreground">{submittedApp.companyName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Target Region:</span>
                    <span className="text-foreground">
                      {submittedApp.region} ({submittedApp.city})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Warehouse Capacity:</span>
                    <span className="text-foreground">
                      {submittedApp.storageCapacitySqM} sq. meters
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fleet Size:</span>
                    <span className="text-foreground">{submittedApp.truckFleetCount} Vehicles</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="text-amber-400 font-bold">Commercial Committee Review</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gold/10 border border-gold/20 text-left text-xs text-gold/90 mb-6 max-w-xl mx-auto">
                  <p className="font-semibold mb-1">Official Selection Process:</p>
                  <p className="text-[11px] leading-relaxed">
                    Official regional distributor licenses require site visits to inspect warehouse
                    safety, cold storage, and financial guarantee clearance. Our Commercial
                    Expansion Director will reach out directly to {submittedApp.contactPerson} (
                    {submittedApp.phone}).
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSubmittedApp(null);
                    setActiveTab("catalog");
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity"
                  style={{ background: gold, color: "#1a1a1a" }}
                >
                  Return to Wholesale Portal
                </button>
              </div>
            ) : (
              <div className="p-6 md:p-8 rounded-2xl bg-charcoal-mid/80 border border-border">
                <div className="border-b border-border/50 pb-6 mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold/15 text-gold border border-gold/30 mb-3">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Official Distributor Program</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                    Apply to Become an Anbessa Distributor
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Join the exclusive regional distribution network of United Beverages. We partner
                    with established logistics and FMCG operators with sound warehouse
                    infrastructure and strong market reach across Ethiopia.
                  </p>
                </div>

                <form onSubmit={handleDistributorSubmit} className="space-y-6 text-xs">
                  {/* Company & Legal Info */}
                  <div>
                    <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      <span>1. Corporate Information</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Company / Enterprise Legal Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Abyssinia Logistics &amp; Distribution PLC"
                          value={distributorForm.companyName}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, companyName: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Principal Contact Person *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Managing Director / Commercial Lead"
                          value={distributorForm.contactPerson}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              contactPerson: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Trade License / Registration Number *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. BL/AA/2018/XXXXX"
                          value={distributorForm.tradeLicenseNo}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              tradeLicenseNo: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Tax Identification Number (TIN) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="10-digit TIN"
                          value={distributorForm.tinNumber}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, tinNumber: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Official Corporate Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+251 11 XXXXXXX / +251 91 XXXXXXX"
                          value={distributorForm.phone}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, phone: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Official Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="distribution@company.et"
                          value={distributorForm.email}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, email: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Territory & Infrastructure */}
                  <div className="pt-4 border-t border-border/40">
                    <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Warehouse className="w-4 h-4" />
                      <span>2. Territory &amp; Logistics Infrastructure</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Primary Target Region *
                        </label>
                        <select
                          value={distributorForm.region}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, region: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        >
                          {ETHIOPIAN_REGIONS.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} — ({r.commercialHub})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          City / Main Operating Base *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Hawassa, Adama, Bahir Dar, Mekelle"
                          value={distributorForm.city}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, city: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Specific Distribution Territory / Zones to Cover *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Specify the exact towns, zones, and retail corridors you intend to supply"
                          value={distributorForm.distributionArea}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              distributionArea: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Warehouse Floor Area (Sq. Meters) *
                        </label>
                        <input
                          type="number"
                          required
                          placeholder="e.g. 500"
                          value={distributorForm.storageCapacitySqM}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              storageCapacitySqM: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Dedicated Truck / Fleet Count *
                        </label>
                        <input
                          type="number"
                          required
                          placeholder="e.g. 6 Isuzu trucks, 4 vans"
                          value={distributorForm.truckFleetCount}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              truckFleetCount: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Commercial Track Record */}
                  <div className="pt-4 border-t border-border/40">
                    <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      <span>3. Commercial Experience &amp; Volume Projections</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Years in Beverage / FMCG Distribution
                        </label>
                        <select
                          value={distributorForm.yearsInDistribution}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              yearsInDistribution: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        >
                          <option value="1-2">1 to 2 Years</option>
                          <option value="3-5">3 to 5 Years</option>
                          <option value="5-10">5 to 10 Years</option>
                          <option value="10+">Over 10 Years</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Estimated Monthly Volume Commitment (Cases) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 5,000 to 15,000 cases"
                          value={distributorForm.estimatedMonthlyVolumeCases}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              estimatedMonthlyVolumeCases: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Other Beverage / Food Brands Currently Distributed
                        </label>
                        <input
                          type="text"
                          placeholder="List any non-competing beverage, soft drink, or packaged goods lines"
                          value={distributorForm.currentBrandsDistributed}
                          onChange={(e) =>
                            setDistributorForm({
                              ...distributorForm,
                              currentBrandsDistributed: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-muted-foreground mb-1.5 font-medium">
                          Additional Company Background &amp; Capital Capabilities
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Detail your sales team structure, sub-distributor network, and credit/bank letter capacity."
                          value={distributorForm.notes}
                          onChange={(e) =>
                            setDistributorForm({ ...distributorForm, notes: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal border border-border text-foreground focus:outline-none focus:border-gold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/40">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-xl text-xs font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      style={{ background: gold, color: "#1a1a1a" }}
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Official Distributor Application</span>
                    </button>
                    <p className="text-[11px] text-center text-muted-foreground mt-2">
                      Applications undergo technical and compliance vetting. Submitting does not
                      automatically guarantee regional territory exclusivity.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: B2B ORDER TRACKER & DASHBOARD */}
        {/* ========================================================================= */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/50">
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-foreground font-bold">
                  B2B Order Tracker &amp; Records
                </h2>
                <p className="text-muted-foreground text-xs md:text-sm">
                  Track real-time status of wholesale orders submitted across Ethiopian distribution
                  channels.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search Reference ID (e.g. ANB-B2B-)"
                  value={orderSearchId}
                  onChange={(e) => setOrderSearchId(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-charcoal-mid border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold w-64"
                />
              </div>
            </div>

            {/* Orders list */}
            {savedOrders.length === 0 ? (
              <div className="p-12 rounded-2xl bg-charcoal-mid/60 border border-border text-center">
                <ClipboardList className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                <h3 className="text-base font-bold text-foreground mb-1">No Orders Recorded Yet</h3>
                <p className="text-xs text-muted-foreground max-w-md mx-auto mb-4">
                  When your business submits a wholesale order request, it will appear here with
                  live review milestones.
                </p>
                <button
                  onClick={() => setActiveTab("catalog")}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-gold text-charcoal shadow-sm"
                >
                  Create Wholesale Order
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {savedOrders
                  .filter(
                    (o) =>
                      orderSearchId.trim() === "" ||
                      o.orderId.toLowerCase().includes(orderSearchId.toLowerCase()) ||
                      o.businessName.toLowerCase().includes(orderSearchId.toLowerCase()),
                  )
                  .map((order) => {
                    const statuses = [
                      "Submitted",
                      "Under Review",
                      "Approved",
                      "Preparing",
                      "Out for Delivery",
                      "Completed",
                    ];
                    const currentIdx = statuses.indexOf(order.status);

                    return (
                      <div
                        key={order.orderId}
                        className="rounded-2xl bg-charcoal-mid/80 border border-border p-6 shadow-xl space-y-6"
                      >
                        {/* Header line */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/40">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono text-sm font-bold text-gold">
                                {order.orderId}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-gold/15 text-gold border border-gold/30">
                                {order.businessType}
                              </span>
                            </div>
                            <h3 className="font-display text-lg font-bold text-foreground">
                              {order.businessName}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              Delivery to: {order.deliveryAddress}, {order.city} ({order.region})
                            </p>
                          </div>

                          <div className="text-right">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{order.status}</span>
                            </span>
                            <span className="block text-[11px] text-muted-foreground mt-1 font-mono">
                              Date: {new Date(order.submittedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        {/* Status tracker visual */}
                        <div className="py-2">
                          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                            Milestone Tracking
                          </p>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {statuses.map((st, idx) => {
                              const isCompleted = idx <= (currentIdx >= 0 ? currentIdx : 1);
                              const isCurrent = idx === (currentIdx >= 0 ? currentIdx : 1);
                              return (
                                <div
                                  key={st}
                                  className={`p-2.5 rounded-xl border text-center transition-all ${
                                    isCurrent
                                      ? "bg-gold/20 border-gold text-gold font-bold"
                                      : isCompleted
                                        ? "bg-charcoal border-gold/40 text-foreground"
                                        : "bg-charcoal/40 border-border/40 text-muted-foreground/60"
                                  }`}
                                >
                                  <div className="w-5 h-5 rounded-full mx-auto mb-1 flex items-center justify-center text-[10px] font-bold border border-current">
                                    {idx + 1}
                                  </div>
                                  <p className="text-[10px] leading-tight font-medium">{st}</p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Order items grid */}
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                            Items in Request ({order.totalCases} cases / ~{order.totalUnits} units)
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {order.items.map((item, i) => (
                              <div
                                key={i}
                                className="p-3 rounded-xl bg-charcoal border border-border/40 text-xs flex justify-between items-center"
                              >
                                <div>
                                  <p className="font-bold text-foreground">{item.productName}</p>
                                  <p className="text-[11px] text-muted-foreground">
                                    {item.packaging}
                                  </p>
                                </div>
                                <div className="text-right font-mono">
                                  <span className="font-bold text-gold">{item.cases} Cases</span>
                                  <span className="text-[10px] text-muted-foreground block">
                                    (~{item.totalUnits} units)
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Order footer details */}
                        <div className="pt-4 border-t border-border/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-muted-foreground">
                          <div>
                            <span>Procurement Lead: </span>
                            <strong className="text-foreground">{order.contactPerson}</strong> (
                            {order.phone})
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setCart(
                                  order.items.reduce(
                                    (acc, it) => ({ ...acc, [it.productId]: it.cases }),
                                    {},
                                  ),
                                );
                                setActiveTab("order");
                              }}
                              className="px-3 py-1.5 rounded-lg border border-border hover:border-gold/50 text-foreground hover:text-gold transition-colors font-medium"
                            >
                              Re-order Batch
                            </button>
                            <a
                              href="tel:+251118123456"
                              className="px-3 py-1.5 rounded-lg bg-charcoal border border-gold/40 text-gold font-medium hover:bg-gold hover:text-charcoal transition-all"
                            >
                              Call Commercial Desk
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: DIRECT COMMERCIAL DESK & REGIONAL CONTACTS */}
        {/* ========================================================================= */}
        {activeTab === "contact" && (
          <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold/15 text-gold border border-gold/30 mb-3 inline-block">
                Dedicated Business Team
              </span>
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Connect with Anbessa Commercial Trade
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct contacts for wholesale inquiries, draught equipment installations,
                distributor agreements, and regional supply logistics.
              </p>
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-charcoal-mid/80 border border-border hover:border-gold/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Headquarters Trade Office
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    United Beverages Share Company Commercial Division
                  </p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>Bole Sub-City, Addis Ababa, Ethiopia</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gold shrink-0" />
                      <span>+251 11 812 3456 / +251 11 812 3457</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gold shrink-0" />
                      <span>commercial@unitedbeverages.et</span>
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-6 border-t border-border/40">
                  <span className="text-[11px] text-gold font-semibold">
                    Hours: Mon – Sat (8:00 AM – 6:00 PM)
                  </span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-charcoal-mid/80 border border-border hover:border-gold/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Brewery Direct Dispatch
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Bulk Container &amp; Truckload Logistics
                  </p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>United Beverages Main Brewery Logistics Gate, Ethiopia</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gold shrink-0" />
                      <span>+251 91 100 2233</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gold shrink-0" />
                      <span>dispatch@unitedbeverages.et</span>
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-6 border-t border-border/40">
                  <span className="text-[11px] text-gold font-semibold">
                    24/7 Loading Dock Operations
                  </span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-charcoal-mid/80 border border-border hover:border-gold/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Key Accounts &amp; On-Premise
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Hotels, Draught Tap Installs &amp; Resorts
                  </p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>Professional Draught System Installation &amp; Maintenance</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gold shrink-0" />
                      <span>+251 92 233 4455</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gold shrink-0" />
                      <span>hospitality@unitedbeverages.et</span>
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-6 border-t border-border/40">
                  <span className="text-[11px] text-gold font-semibold">
                    Custom Tap Towers &amp; Signage Provided
                  </span>
                </div>
              </div>
            </div>

            {/* B2B FAQ */}
            <div className="p-6 md:p-8 rounded-2xl bg-charcoal-mid/60 border border-border space-y-4">
              <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-gold" />
                <span>Frequently Asked Commercial Questions</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-charcoal border border-border/40 space-y-1.5">
                  <h4 className="font-bold text-foreground">
                    What are the minimum order quantities (MOQ)?
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    MOQs vary by SKU: standard returnable glass crates start at 20 crates, cans at
                    15 trays, and draught kegs at 4 to 5 units. Contact your regional rep for mixed
                    pallet configurations.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-charcoal border border-border/40 space-y-1.5">
                  <h4 className="font-bold text-foreground">
                    How does delivery work across regions?
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We operate direct fleet delivery from central regional depots in Addis Ababa,
                    Adama, Hawassa, Bahir Dar, and Mekelle, guaranteeing delivery within 24 to 48
                    hours of proforma confirmation.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-charcoal border border-border/40 space-y-1.5">
                  <h4 className="font-bold text-foreground">
                    Do you provide draught dispensing systems?
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes. Approved hotel, lounge and restaurant partners receive branded draft
                    towers, CO2 gas regulators, flash coolers, and routine line cleaning certified
                    by brewery technicians.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-charcoal border border-border/40 space-y-1.5">
                  <h4 className="font-bold text-foreground">What payment terms are supported?</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We accept Commercial Bank of Ethiopia (CBE), Awash, Dashen transfers, Telebirr
                    Enterprise, and certified cheques. Credit terms (15 to 30 days) are granted
                    subject to formal credit review.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* B2B Footer */}
      <footer className="bg-charcoal border-t border-border/50 py-8 px-4 sm:px-6 text-xs text-muted-foreground mt-auto">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img
              src={optimizeCloudinaryUrl(logoUrl, 80)}
              alt="Anbessa logo"
              className="w-6 h-6 object-contain"
            />
            <p>
              © 2026 United Beverages Share Company — Commercial Trade &amp; Distribution Portal
            </p>
          </div>
          <div className="flex items-center gap-4 text-foreground/80">
            <Link to="/" className="text-gold hover:underline font-semibold">
              Return to Consumer Website
            </Link>
            <span>•</span>
            <button
              onClick={() => setActiveTab("contact")}
              className="hover:text-gold transition-colors"
            >
              Sales Desk
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab("distributor")}
              className="hover:text-gold transition-colors"
            >
              Distributor Application
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
