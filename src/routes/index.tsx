import { createFileRoute, Link } from "@tanstack/react-router";
import { createPortal } from "react-dom";
const bottle =
  "https://res.cloudinary.com/z2zsqkap/image/upload/v1785294250/anbessa_logo_A_o4loi0.png";
import celebrate from "@/assets/celebrate.jpg";
import crowd from "@/assets/crowd.jpg";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  MessageCircle,
  Send,
  Mail,
  Facebook,
  Instagram,
  ExternalLink,
  Code,
  Building2,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
} from "lucide-react";

function optimizeCloudinaryUrl(url: string, width = 600) {
  if (!url || !url.includes("cloudinary.com")) return url;
  if (url.includes("/upload/f_auto,")) {
    return url;
  }
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}

const logoUrl =
  "https://res.cloudinary.com/z2zsqkap/image/upload/v1785294250/anbessa_logo_A_o4loi0.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anbessa Beer | Crafted with Courage" },
      {
        name: "description",
        content:
          "Anbessa Beer — a beer brand born in Ethiopia, inspired by the spirit of the lion. Crafted with courage, ambition, and pride by United Beverages.",
      },
      { property: "og:title", content: "Anbessa Beer | Crafted with Courage" },
      {
        property: "og:description",
        content:
          "Anbessa Beer — a beer brand born in Ethiopia, inspired by the spirit of the lion. Crafted with courage, ambition, and pride by United Beverages.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://res.cloudinary.com/z2zsqkap/image/upload/v1785297934/og_anbessa_image_mnwf7x.png",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Anbessa Beer | Crafted with Courage" },
      {
        name: "twitter:description",
        content:
          "Anbessa Beer — a beer brand born in Ethiopia, inspired by the spirit of the lion. Crafted with courage, ambition, and pride by United Beverages.",
      },
      {
        name: "twitter:image",
        content:
          "https://res.cloudinary.com/z2zsqkap/image/upload/v1785297934/og_anbessa_image_mnwf7x.png",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://res.cloudinary.com" },
      { rel: "dns-prefetch", href: "https://res.cloudinary.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      {
        rel: "preload",
        as: "image",
        href: optimizeCloudinaryUrl(bottle, 600),
      },
      {
        rel: "preload",
        as: "image",
        href: optimizeCloudinaryUrl(logoUrl, 120),
      },
    ],
  }),
  component: Page,
});

const gold = "#e5c04c";

function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "Story", href: "#story" },
    { name: "Brewery", href: "#brewery" },
    { name: "Products", href: "#products" },
    { name: "Moments", href: "#moments" },
    { name: "Timeline", href: "#timeline" },
    { name: "Join Pride", href: "#pride" },
    { name: "Developer", href: "#developer" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/85 backdrop-blur-md border-b border-border/40 transition-all">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
        >
          <img
            src={optimizeCloudinaryUrl(logoUrl, 120)}
            alt="Anbessa logo"
            width={28}
            height={28}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-7 h-7 object-contain"
          />
          <span>Anbessa</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm tracking-wide text-foreground/80 font-medium">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hover:text-gold transition-colors py-1 relative group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/business"
            className="inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold border border-gold/40 text-gold hover:bg-gold hover:text-charcoal transition-all"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">B2B Portal</span>
          </Link>

          <a
            href="#pride"
            className="hidden sm:inline-block rounded-full px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
            style={{ background: gold, color: "#1a1a1a" }}
          >
            Join Pride
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-foreground hover:text-gold hover:bg-charcoal-mid transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <span className="text-xl font-bold">✕</span>
            ) : (
              <span className="text-xl font-bold">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-charcoal border-b border-border/50 px-6 py-4 flex flex-col gap-3 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <Link
            to="/business"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-gold font-semibold border-b border-border/20"
          >
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>B2B &amp; Distributor Portal</span>
            </div>
            <span className="text-xs bg-gold/15 text-gold px-2 py-0.5 rounded border border-gold/30">
              Wholesale
            </span>
          </Link>
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium py-2 text-foreground/90 hover:text-gold border-b border-border/20 flex items-center justify-between"
            >
              {item.name}
              <span className="text-gold opacity-0 -translate-x-2 transition-all">→</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative hero-radial overflow-hidden pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6 text-center relative">
        <p className="text-xs tracking-[0.4em] text-gold-gradient uppercase mb-6">
          Anbessa Beer · Crafted with Courage
        </p>
        <h1 className="font-display font-black leading-[0.95] text-5xl md:text-7xl lg:text-8xl">
          <span className="block text-foreground">THE SPIRIT</span>
          <span className="block text-gold-gradient italic">OF ANBESSA</span>
        </h1>
        <div className="relative mt-8 flex justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-[420px] h-[420px] rounded-full blur-3xl opacity-70"
              style={{
                background: "radial-gradient(circle, rgba(229,192,76,0.35), transparent 60%)",
              }}
            />
          </div>
          <img
            src={optimizeCloudinaryUrl(bottle, 600)}
            alt="Anbessa premium bottle"
            width={280}
            height={520}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="relative z-10 drop-shadow-2xl max-w-full w-auto h-auto max-h-[320px] sm:max-h-[400px] md:max-h-[480px] object-contain mx-auto"
          />
          <div className="hidden md:block absolute left-8 top-1/3 text-right">
            <p className="text-[10px] tracking-widest text-gold-gradient">01</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-[120px]">
              Born in
              <br />
              Ethiopia
            </p>
          </div>
          <div className="hidden md:block absolute right-8 top-1/2 text-left">
            <p className="text-[10px] tracking-widest text-gold-gradient">02</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-[120px]">
              Spirit of
              <br />
              the Lion
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-xl mx-auto text-muted-foreground text-sm leading-relaxed">
          A beer brand born in Ethiopia and inspired by the strength and spirit of the lion.
        </p>
        <div className="mt-8 flex flex-col md:flex-row justify-center gap-8 text-sm">
          <div>
            <span className="text-gold-gradient font-display text-3xl">5%</span>
            <p className="text-muted-foreground mt-1">ABV · Victorious Spirit</p>
          </div>
          <div className="hidden md:block w-px bg-border" />
          <div>
            <span className="text-gold-gradient font-display text-3xl">2019</span>
            <p className="text-muted-foreground mt-1">Introduced in Ethiopia</p>
          </div>
        </div>
        <a
          href="mailto:Sales.info@ubethiopia.com"
          className="mt-8 inline-block rounded-full px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          style={{ background: gold, color: "#1a1a1a" }}
        >
          Discover Anbessa
        </a>
      </div>
    </section>
  );
}

function Blueprint() {
  return (
    <section className="hero-radial pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="rounded-lg border border-border/60 bg-black/30 backdrop-blur p-8 md:p-10">
          <p className="text-xs tracking-[0.4em] text-gold-gradient uppercase text-center mb-3">
            Crafted with Courage
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-8">
            The Spirit Behind <span className="text-gold-gradient italic">Anbessa</span>
          </h2>
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <div className="flex gap-4">
              <span className="text-gold-gradient mt-1">◆</span>
              <div>
                <p className="text-foreground font-semibold mb-1">Born in Ethiopia</p>
                <p>
                  Anbessa Beer was introduced to the Ethiopian market in May 2019 by United
                  Beverages Share Company — a brand shaped by the identity, ambition, and pride of
                  the country it calls home.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-gold-gradient mt-1">◆</span>
              <div>
                <p className="text-foreground font-semibold mb-1">Inspired by the Lion</p>
                <p>
                  The lion — Anbessa — is a symbol of courage, pride, and forward movement. Every
                  bottle carries that spirit, made for those who dream boldly and lead with heart.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const storyBottle =
  "https://res.cloudinary.com/z2zsqkap/image/upload/v1785291479/%E1%8A%A3%E1%8A%95%E1%89%A0%E1%88%B3_2_slzkwu.png";

function Legend() {
  return (
    <section id="story" className="green-radial py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center items-center">
          <img
            src={optimizeCloudinaryUrl(storyBottle, 800)}
            alt="Anbessa bottle"
            loading="lazy"
            decoding="async"
            width={400}
            height={600}
            className="drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)] max-w-full w-auto h-auto max-h-[300px] sm:max-h-[360px] md:max-h-[420px] object-contain"
          />
        </div>
        <div>
          <p className="text-xs tracking-[0.4em] text-gold-gradient uppercase mb-4">
            The Story of Anbessa
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            A Beer with a <span className="italic">Lion's Spirit</span>
          </h2>
          <div className="w-16 h-px bg-gold mb-6" />
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
            <span className="text-gold-gradient font-display float-left text-6xl leading-none mr-3 mt-1">
              A
            </span>
            nbessa Beer was introduced to the Ethiopian market in May 2019 by United Beverages Share
            Company. Launched under the message "Crafted with Courage," the brand is built around
            the lion — a symbol of pride, ambition, aspiration, and the confidence to move forward.
            Anbessa is a beer for people who dream boldly and believe in what comes next.
          </p>
        </div>
      </div>
    </section>
  );
}

function Alchemy() {
  const items = [
    {
      label: "01",
      title: "Made in Modjo",
      text: "Anbessa is produced by United Beverages Share Company, which operates a major brewing facility in Modjo, Ethiopia — one of the country's significant investments in modern brewing.",
    },
    {
      label: "02",
      title: "Brewing Capacity",
      text: "The Modjo facility was reported at launch with approximately 1.6 million hectolitres of brewing capacity, built to support Ethiopia's growing beer market.",
    },
    {
      label: "03",
      title: "Packaging Capacity",
      text: "Reported packaging capacity of approximately 800,000 hectolitres supports consistent quality and reach across the country.",
    },
  ];
  return (
    <section id="brewery" className="green-radial pt-4 pb-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs tracking-[0.4em] text-gold-gradient uppercase mb-4">
          The Brewery
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-center">
          Modern Brewing in <span className="italic text-gold-gradient">Ethiopia</span>
        </h2>
        <div className="mx-auto w-16 h-px bg-gold my-6" />
        <p className="text-center max-w-2xl mx-auto text-muted-foreground text-sm leading-relaxed mb-16">
          Anbessa is brewed by United Beverages Share Company at its facility in Modjo, Ethiopia — a
          modern operation designed to bring the spirit of Anbessa to life at scale.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((it) => (
            <div
              key={it.title}
              className="text-center bg-charcoal-mid/60 p-8 rounded-xl ring-1 ring-border/50 hover:ring-gold/40 transition-all duration-300"
            >
              <p className="text-gold-gradient font-display text-2xl mb-2">{it.label}</p>
              <h3 className="font-display text-2xl text-foreground">{it.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed mt-4 max-w-[260px] mx-auto">
                {it.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [tab, setTab] = useState("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const products = [
    {
      id: 1,
      code: "A1",
      title: "Anbessa Victorious Spirit Bottle",
      category: "Bottles",
      badge: "SIGNATURE",
      abv: "5.0% ABV",
      text: "The signature Anbessa expression — a beer that carries the brand's spirit of courage, pride, and ambition.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292721/A1_g1ytjp.webp",
    },
    {
      id: 2,
      code: "A2",
      title: "Anbessa Draft Can Edition",
      category: "Cans",
      badge: "POPULAR",
      abv: "5.0% ABV",
      text: "Fresh and crisp Anbessa lager in convenient, sleek draft cans.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785293115/A2_cfjhyt.jpg",
    },
    {
      id: 3,
      code: "A3",
      title: "Anbessa Special Draught Pour",
      category: "Draught",
      badge: "FRESH BREW",
      abv: "5.0% ABV",
      text: "Smooth draught pour showcasing rich golden notes and a clean, crisp head.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292737/A3_droqjf.webp",
    },
    {
      id: 4,
      code: "A4",
      title: "Anbessa 7% Strong Beer",
      category: "Specialty",
      badge: "STRONGER",
      abv: "7.0% ABV",
      text: "A stronger Anbessa offering at 7% ABV — bold in character, made for moments that call for something more.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292751/A4_iy21di.jpg",
    },
    {
      id: 5,
      code: "A5",
      title: "Anbessa Celebration Edition",
      category: "Packs",
      badge: "LIMITED",
      abv: "5.0% ABV",
      text: "Special celebration pack packaged for group gatherings and memorable toasts.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292768/A5_zptine.jpg",
    },
    {
      id: 6,
      code: "A6",
      title: "Anbessa Gold Label Premium",
      category: "Bottles",
      badge: "PREMIUM",
      abv: "5.0% ABV",
      text: "Gold label bottle symbolizing ultimate pride, ambition, and Ethiopian heritage.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785293044/A6_zqiuqk.jpg",
    },
    {
      id: 7,
      code: "A7",
      title: "Anbessa Craft Draft Glass",
      category: "Draught",
      badge: "CLASSIC",
      abv: "5.0% ABV",
      text: "Chilled draught glass serving golden liquid perfection with balanced aroma.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292800/A7_rjmoon.jpg",
    },
    {
      id: 8,
      code: "A8",
      title: "Anbessa Lion Emblem Can",
      category: "Cans",
      badge: "SPECIAL",
      abv: "5.0% ABV",
      text: "Iconic lion emblem design representing the courageous spirit of moving forward.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292812/A8_lndr8m.jpg",
    },
    {
      id: 9,
      code: "A9",
      title: "Anbessa Amber Reserve",
      category: "Specialty",
      badge: "RESERVE",
      abv: "5.5% ABV",
      text: "Rich malt aroma with smooth balanced hops for discerning beer lovers.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292853/A9_dktafi.jpg",
    },
    {
      id: 10,
      code: "A10",
      title: "Anbessa Heritage Glass Bottle",
      category: "Bottles",
      badge: "HERITAGE",
      abv: "5.0% ABV",
      text: "Embossed green glass bottle rooted in Ethiopian brewing excellence.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292864/A10_y4bfg2.jpg",
    },
    {
      id: 11,
      code: "A11",
      title: "Anbessa Chill Pack",
      category: "Packs",
      badge: "MULTIPACK",
      abv: "5.0% ABV",
      text: "Convenient multipack designed to keep the spirit alive at any gathering.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292876/A11_eevvqg.jpg",
    },
    {
      id: 12,
      code: "A12",
      title: "Anbessa Export Edition",
      category: "Specialty",
      badge: "EXPORT",
      abv: "5.2% ABV",
      text: "Brewed to international quality standards for beer enthusiasts worldwide.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785292891/A12_m6ywhr.jpg",
    },
    {
      id: 13,
      code: "A13",
      title: "Anbessa Collector's Showcase",
      category: "Bottles",
      badge: "COLLECTOR",
      abv: "5.0% ABV",
      text: "Collector's edition showcase highlighting courage, ambition, and national pride.",
      img: "https://res.cloudinary.com/z2zsqkap/image/upload/v1785293187/A13_cqfgs8.jpg",
    },
  ];

  const categories = ["All", "Bottles", "Cans", "Draught", "Specialty", "Packs"];

  const filteredProducts = tab === "All" ? products : products.filter((p) => p.category === tab);

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const openLightbox = (index: number, e?: React.MouseEvent<HTMLElement>) => {
    if (e) {
      triggerElementRef.current = e.currentTarget;
    }
    setImageLoading(true);
    setImageError(false);
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    setImageLoading(true);
    setImageError(false);
    if (triggerElementRef.current) {
      triggerElementRef.current.focus();
    }
  };

  const prevImage = () => {
    if (selectedImageIndex === null) return;
    setImageLoading(true);
    setImageError(false);
    setSelectedImageIndex(
      (selectedImageIndex - 1 + filteredProducts.length) % filteredProducts.length,
    );
  };

  const nextImage = () => {
    if (selectedImageIndex === null) return;
    setImageLoading(true);
    setImageError(false);
    setSelectedImageIndex((selectedImageIndex + 1) % filteredProducts.length);
  };

  // Keyboard navigation & Escape key support
  useEffect(() => {
    if (selectedImageIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setImageLoading(true);
        setImageError(false);
        setSelectedImageIndex((prev) =>
          prev !== null ? (prev - 1 + filteredProducts.length) % filteredProducts.length : null,
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setImageLoading(true);
        setImageError(false);
        setSelectedImageIndex((prev) =>
          prev !== null ? (prev + 1) % filteredProducts.length : null,
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, filteredProducts.length]);

  // Clean body scroll lock with scrollbar offset prevention
  useEffect(() => {
    if (selectedImageIndex !== null) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      document.body.style.overflow = "hidden";

      // Focus close button for accessibility
      const timer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 50);

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [selectedImageIndex]);

  return (
    <section id="products" className="bg-charcoal py-24 relative scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs tracking-[0.4em] text-gold-gradient uppercase mb-2">
          Anbessa Portfolio
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-center">Our Beer Showcase</h2>
        <div className="mx-auto w-16 h-px bg-gold my-6" />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-xs md:text-sm mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setTab(c)}
              className={`px-4 py-2 rounded-full border transition-all duration-200 ${
                tab === c
                  ? "bg-gold text-charcoal border-gold font-semibold shadow-md"
                  : "border-border/60 text-muted-foreground hover:text-foreground hover:border-gold/50 bg-charcoal-mid/40"
              }`}
            >
              {c}
              {c === "All"
                ? ` (${products.length})`
                : ` (${products.filter((p) => p.category === c).length})`}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p, index) => (
            <article
              key={p.id}
              tabIndex={0}
              role="button"
              aria-label={`Enlarge ${p.title}`}
              onClick={(e) => openLightbox(index, e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightbox(index);
                }
              }}
              className="group rounded-xl overflow-hidden bg-charcoal-mid ring-1 ring-border/50 hover:ring-gold/60 transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative aspect-4/5 bg-black/40 overflow-hidden flex items-center justify-center p-4">
                <img
                  src={optimizeCloudinaryUrl(p.img, 450)}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={400}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
                />
                <span
                  className="absolute top-3 left-3 text-[10px] tracking-widest px-2.5 py-1 rounded border bg-black/60 backdrop-blur-xs font-semibold"
                  style={{ borderColor: gold, color: gold }}
                >
                  {p.badge}
                </span>
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-gold/95 text-charcoal text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <span>Click to Enlarge</span>
                    <span>🔍</span>
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1 text-center">
                <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground mb-1">
                  <span className="text-gold-gradient font-semibold tracking-wider">{p.code}</span>
                  <span className="bg-green-deep/80 px-2 py-0.5 rounded text-[10px] border border-border/40">
                    {p.category}
                  </span>
                </div>
                <h3 className="font-display text-lg text-foreground group-hover:text-gold transition-colors">
                  {p.title}
                </h3>
                <p className="text-gold-gradient text-[11px] font-semibold tracking-widest mt-1">
                  {p.abv}
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed mt-3 flex-1">
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        {/* B2B / Wholesale Commercial Callout */}
        <div className="mt-16 rounded-2xl bg-charcoal-mid/60 border border-gold/40 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                Wholesale &amp; Regional Distribution
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
                Commercial Buyer, Hotel or Distributor?
              </h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-xl">
                Access wholesale ordering, draught keg installations, case calculations, and
                regional territory distribution partnerships.
              </p>
            </div>
          </div>
          <Link
            to="/business"
            className="whitespace-nowrap px-6 py-3 rounded-full text-xs font-bold shadow-md hover:opacity-90 transition-opacity flex items-center gap-2 shrink-0"
            style={{ background: gold, color: "#1a1a1a" }}
          >
            <span>Enter B2B Portal</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Viewport-Centered, Portal-Mounted Image Lightbox Modal */}
      {mounted &&
        selectedImageIndex !== null &&
        filteredProducts[selectedImageIndex] &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged beer product showcase"
            className="fixed inset-0 z-[99999] w-screen h-screen h-[100dvh] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden animate-in fade-in duration-150"
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-lg sm:max-w-xl max-h-[82dvh] sm:max-h-[82vh] bg-charcoal-mid rounded-2xl border border-gold/40 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Compact Modal Header */}
              <div className="shrink-0 px-4 sm:px-5 py-2.5 bg-charcoal border-b border-border/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-xs font-bold text-gold uppercase tracking-wider shrink-0">
                    {filteredProducts[selectedImageIndex].code}
                  </span>
                  <span className="text-muted-foreground text-xs shrink-0">•</span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-foreground truncate">
                    {filteredProducts[selectedImageIndex].title}
                  </h3>
                  <span
                    className="hidden sm:inline-block text-[10px] tracking-wider px-2 py-0.5 rounded border font-semibold shrink-0"
                    style={{ borderColor: gold, color: gold }}
                  >
                    {filteredProducts[selectedImageIndex].badge}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {selectedImageIndex + 1} / {filteredProducts.length}
                  </span>
                  <button
                    ref={closeBtnRef}
                    onClick={closeLightbox}
                    className="w-8 h-8 rounded-full bg-charcoal-mid border border-border/80 hover:border-gold hover:text-gold text-foreground transition-all flex items-center justify-center cursor-pointer focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label="Close enlarged image"
                    title="Close (Esc)"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Flexible, Viewport-Adapted Centered Image Area */}
              <div className="flex-1 min-h-0 relative flex items-center justify-center p-3 sm:p-4 bg-black/60 overflow-hidden">
                {/* Subtle Loading Spinner */}
                {imageLoading && !imageError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gold bg-black/40 z-0">
                    <Loader2 className="w-7 h-7 animate-spin text-gold" />
                    <span className="text-[11px] text-muted-foreground">Loading preview...</span>
                  </div>
                )}

                {/* Error State Fallback */}
                {imageError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground p-4 text-center z-10 bg-black/60">
                    <AlertCircle className="w-8 h-8 text-amber-400" />
                    <p className="text-xs font-semibold text-foreground">Unable to load image.</p>
                    <p className="text-[11px]">Please check your network connection.</p>
                  </div>
                ) : (
                  <img
                    src={optimizeCloudinaryUrl(filteredProducts[selectedImageIndex].img, 900)}
                    alt={filteredProducts[selectedImageIndex].title}
                    loading="eager"
                    decoding="sync"
                    onLoad={() => setImageLoading(false)}
                    onError={() => {
                      setImageLoading(false);
                      setImageError(true);
                    }}
                    className={`max-w-full max-h-[56vh] max-h-[56dvh] w-auto h-auto object-contain drop-shadow-2xl transition-opacity duration-300 ${
                      imageLoading ? "opacity-0" : "opacity-100"
                    }`}
                  />
                )}

                {/* Prev / Next Carousel Navigation Arrows */}
                {filteredProducts.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-charcoal/80 hover:bg-gold hover:text-charcoal border border-border hover:border-gold flex items-center justify-center text-foreground transition-all z-10 cursor-pointer shadow-lg focus-visible:ring-2 focus-visible:ring-gold"
                      aria-label="Previous beer image"
                      title="Previous (Left Arrow)"
                    >
                      <ChevronLeft className="w-4 sm:w-5 h-4 sm:h-5" />
                    </button>

                    <button
                      onClick={nextImage}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-charcoal/80 hover:bg-gold hover:text-charcoal border border-border hover:border-gold flex items-center justify-center text-foreground transition-all z-10 cursor-pointer shadow-lg focus-visible:ring-2 focus-visible:ring-gold"
                      aria-label="Next beer image"
                      title="Next (Right Arrow)"
                    >
                      <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Slim Product Information Footer */}
              <div className="shrink-0 px-4 sm:px-5 py-2 bg-charcoal border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="text-gold font-semibold">
                    {filteredProducts[selectedImageIndex].abv}
                  </span>
                  <span>•</span>
                  <span className="truncate max-w-[200px] sm:max-w-none">
                    {filteredProducts[selectedImageIndex].category}
                  </span>
                </div>
                <span className="hidden sm:inline text-[11px] text-muted-foreground/80 font-medium">
                  Press Esc or click outside to close
                </span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

function ExperienceAnbessa() {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <section id="experience" className="bg-charcoal py-24 relative overflow-hidden scroll-mt-20">
      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] text-gold-gradient uppercase mb-4">
            Experience Anbessa
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            The <span className="italic text-gold-gradient">Spirit</span> in Motion
          </h2>
          <div className="mx-auto w-16 h-px bg-gold my-6" />
          <p className="max-w-2xl mx-auto text-muted-foreground text-sm leading-relaxed">
            Discover the spirit, energy and taste behind Anbessa Beer.
          </p>
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden ring-1 ring-border/50 shadow-2xl bg-black aspect-video group mx-auto">
          {!isPlaying ? (
            <div 
              className="absolute inset-0 cursor-pointer flex items-center justify-center group"
              onClick={() => setIsPlaying(true)}
            >
              <img 
                src="https://img.youtube.com/vi/aL_S36bv_lA/maxresdefault.jpg" 
                alt="Play Anbessa Beer Advertisement"
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                loading="lazy"
                onError={(e) => {
                   // fallback if maxresdefault doesn't exist
                   (e.target as HTMLImageElement).src = "https://img.youtube.com/vi/aL_S36bv_lA/hqdefault.jpg";
                }}
              />
              <div className="z-10 w-20 h-20 bg-charcoal-mid/80 border border-gold/50 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-gold/90 transition-all duration-300">
                <svg className="w-8 h-8 text-white group-hover:text-charcoal ml-1 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          ) : (
            <iframe
              className="w-full h-full border-0 absolute inset-0"
              src="https://www.youtube.com/embed/aL_S36bv_lA?autoplay=1&rel=0"
              title="Anbessa Beer Advertisement"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          )}
        </div>
      </div>
    </section>
  );
}

function Moments() {
  return (
    <section id="moments" className="green-radial py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs tracking-[0.4em] text-gold-gradient uppercase mb-4">
          The Anbessa Spirit
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-center">Moments Worth Sharing</h2>
        <div className="mx-auto w-16 h-px bg-gold my-6" />
        <p className="text-center max-w-2xl mx-auto text-muted-foreground text-sm leading-relaxed mb-14">
          Every bottle represents a spirit of courage, ambition, and forward movement — for the
          people who dream boldly, pursue their goals, and move forward with confidence.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative rounded-lg overflow-hidden h-80">
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/z2zsqkap/image/upload/v1785299050/A16_rptc5i.jpg",
                700,
              )}
              alt="Celebrate together"
              loading="lazy"
              decoding="async"
              width={700}
              height={900}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <p className="text-[10px] tracking-widest text-gold-gradient">MOMENT 01</p>
              <h3 className="font-display text-xl mt-1">Celebrate Together</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Life is made of moments worth sharing.
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-green-deep ring-1 ring-border/60 p-8 flex flex-col items-center justify-center text-center h-80">
            <span className="text-gold-gradient text-3xl">◆</span>
            <h3 className="font-display text-xl mt-3">Crafted with Courage</h3>
            <p className="text-muted-foreground text-xs leading-relaxed mt-3">
              A beer built around the spirit of the lion — bold, confident, and unafraid of what
              comes next.
            </p>
            <a
              href="#products"
              className="mt-5 text-[11px] tracking-widest text-gold-gradient border-b border-gold pb-1"
            >
              EXPLORE THE RANGE
            </a>
          </div>
          <div className="relative rounded-lg overflow-hidden h-80">
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/z2zsqkap/image/upload/v1785299038/A15_ogwkzt.jpg",
                700,
              )}
              alt="Release your spirit"
              loading="lazy"
              decoding="async"
              width={700}
              height={900}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <p className="text-[10px] tracking-widest text-gold-gradient">MOMENT 02</p>
              <h3 className="font-display text-xl mt-1">Release Your Spirit</h3>
              <p className="text-xs text-muted-foreground mt-1">
                The courage to dream. The ambition to move forward.
              </p>
              <a
                href="#pride"
                className="mt-3 inline-block rounded-full px-4 py-1.5 text-xs font-medium"
                style={{ background: gold, color: "#1a1a1a" }}
              >
                Join Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const events = [
    {
      year: "2019",
      title: "Anbessa Arrives",
      text: 'United Beverages introduced Anbessa Beer to the Ethiopian market in May 2019, launching a brand built around the spirit of the lion and the message "Crafted with Courage."',
    },
    {
      year: "2020s",
      title: "Growing the Portfolio",
      text: "United Beverages continued developing its presence in Ethiopia's competitive beer and beverage market.",
    },
    {
      year: "Today",
      title: "Moving Forward",
      text: "Anbessa continues to represent courage, ambition, pride, and the spirit of moving forward.",
    },
  ];
  return (
    <section id="timeline" className="bg-charcoal py-24 scroll-mt-20">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-center text-xs tracking-[0.4em] text-gold-gradient uppercase mb-4">
          Our Timeline
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-center">
          The Journey of <span className="italic text-gold-gradient">Anbessa</span>
        </h2>
        <div className="mx-auto w-16 h-px bg-gold my-6" />
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
          <div className="space-y-14">
            {events.map((e, i) => (
              <div
                key={e.year}
                className={`grid grid-cols-9 items-center gap-4 ${i % 2 ? "" : ""}`}
              >
                <div className={`col-span-4 ${i % 2 ? "col-start-6 text-left" : "text-right"}`}>
                  {i % 2 === 0 && (
                    <>
                      <p className="text-gold-gradient font-display text-2xl">{e.year}</p>
                      <h3 className="font-display text-xl mt-1">{e.title}</h3>
                      <p className="text-muted-foreground text-xs mt-2 leading-relaxed">{e.text}</p>
                    </>
                  )}
                </div>
                <div className="col-span-1 flex justify-center">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: gold, boxShadow: "0 0 0 4px rgba(229,192,76,0.15)" }}
                  />
                </div>
                <div className="col-span-4">
                  {i % 2 === 1 && (
                    <>
                      <p className="text-gold-gradient font-display text-2xl">{e.year}</p>
                      <h3 className="font-display text-xl mt-1">{e.title}</h3>
                      <p className="text-muted-foreground text-xs mt-2 leading-relaxed">{e.text}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Unleash() {
  return (
    <section className="green-radial py-24">
      <div className="mx-auto max-w-4xl px-6 text-center relative">
        <p className="text-xs tracking-[0.4em] text-gold-gradient uppercase mb-6">
          Crafted with Courage
        </p>
        <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
          <span className="block">THE SPIRIT</span>
          <span className="block text-gold-gradient italic">OF ANBESSA</span>
        </h2>
        <div className="relative my-10 flex justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-[380px] h-[380px] rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(229,192,76,0.30), transparent 60%)",
              }}
            />
          </div>
          <img
            src={optimizeCloudinaryUrl(logoUrl, 400)}
            alt="Anbessa logo"
            loading="lazy"
            decoding="async"
            width={380}
            height={380}
            className="relative z-10 max-w-full w-auto h-auto max-h-[280px] sm:max-h-[340px] md:max-h-[380px] object-contain mx-auto"
          />
        </div>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Anbessa is more than a name. It is a symbol of courage, a symbol of ambition, a symbol of
          moving forward. For the dreamers. For the future seekers. For those who dare to lead.
        </p>
        <a
          href="mailto:Sales.info@ubethiopia.com"
          className="mt-6 inline-block rounded-full px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          style={{ background: gold, color: "#1a1a1a" }}
        >
          Discover Anbessa
        </a>
      </div>
    </section>
  );
}

function Awards() {
  const items = ["Courage", "Pride", "Ambition", "Forward"];
  return (
    <section className="bg-charcoal py-12">
      <div className="mx-auto max-w-5xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((it) => (
          <div key={it} className="text-center">
            <div className="mx-auto w-12 h-12 rounded-sm flex items-center justify-center bg-green-deep ring-1 ring-border">
              <span style={{ color: gold }}>◆</span>
            </div>
            <p className="text-xs text-muted-foreground tracking-widest mt-3 uppercase">{it}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function JoinPride() {
  return (
    <section id="pride" className="bg-green-deep py-20 scroll-mt-20">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl text-gold-gradient">Join the Pride</h2>
        <p className="text-muted-foreground text-sm mt-4">
          For the dreamers, the future seekers, and those who dare to lead. Stay close to Anbessa
          and the spirit of moving forward.
        </p>
        <a
          href="mailto:Sales.info@ubethiopia.com"
          className="mt-6 inline-block rounded-full px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          style={{ background: gold, color: "#1a1a1a" }}
        >
          Discover Anbessa
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-4 gap-10">
        <div>
          <p className="flex items-center gap-2 font-display font-bold text-lg">
            <span style={{ color: gold }}>◆</span> Anbessa Beer
          </p>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            Crafted with Courage. A beer brand born in Ethiopia and inspired by the spirit of the
            lion — celebrating courage, ambition, pride, and the people moving forward.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-widest text-foreground uppercase mb-3">Explore</p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>
              <a href="#story" className="hover:text-gold transition-colors">
                Our Story
              </a>
            </li>
            <li>
              <a href="#brewery" className="hover:text-gold transition-colors">
                The Brewery
              </a>
            </li>
            <li>
              <a href="#moments" className="hover:text-gold transition-colors">
                Moments
              </a>
            </li>
            <li>
              <a href="#timeline" className="hover:text-gold transition-colors">
                Timeline
              </a>
            </li>
            <li>
              <a
                href="#developer"
                className="hover:text-gold transition-colors text-gold/90 font-medium"
              >
                Contact Developer
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-widest text-foreground uppercase mb-3">Products</p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>
              <a href="#products" className="hover:text-gold transition-colors">
                Anbessa Showcase
              </a>
            </li>
            <li>
              <a href="#pride" className="hover:text-gold transition-colors">
                Join the Pride
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-widest text-foreground uppercase mb-3">Stay Connected</p>
          <p className="text-xs text-muted-foreground">Follow the spirit of Anbessa.</p>
          <form className="mt-3 flex bg-charcoal-mid ring-1 ring-border rounded overflow-hidden">
            <input
              placeholder="Email"
              className="bg-transparent px-3 py-2 text-xs flex-1 outline-none"
            />
            <button
              className="px-3 text-xs font-semibold"
              style={{ background: gold, color: "#1a1a1a" }}
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Developer & Contact Section */}
      <div
        id="developer"
        className="mx-auto max-w-6xl px-6 mt-16 pt-12 border-t border-border/40 scroll-mt-24"
      >
        <div className="bg-charcoal-mid/70 border border-gold/30 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider mb-3">
                <Code className="w-3.5 h-3.5" /> Web Development Team
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-foreground font-bold">
                Contact Developer
              </h3>
              <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">
                Developed by{" "}
                <a
                  href="https://mihreteab-portfolio.horizonweb.workers.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-semibold underline underline-offset-4 hover:text-white transition-colors"
                >
                  Mihreteab
                </a>{" "}
                &amp; <span className="text-foreground font-semibold">Hundaol</span> from{" "}
                <a
                  href="https://horizonweb.horizonweb.workers.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-semibold underline underline-offset-4 hover:text-white transition-colors"
                >
                  Horizon Web Development
                </a>
                .
              </p>
            </div>

            <a
              href="https://horizonweb.horizonweb.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:scale-105 shrink-0 shadow-lg"
              style={{ background: gold, color: "#1a1a1a" }}
            >
              <span>Horizon Web</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border/30">
            {/* Phone */}
            <a
              href="tel:+251713861428"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Phone
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  +251713861428
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/251940214828"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  WhatsApp
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  0940214828
                </p>
              </div>
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/Horizon_web"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Send className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Telegram
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  @Horizon_web
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="https://mail.google.com/mail/u/0/?fs=1&to=w.mihreteabmelese@gmail.com&tf=cm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Email
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  w.mihreteabmelese@gmail.com
                </p>
              </div>
            </a>

            {/* Facebook */}
            <a
              href="https://web.facebook.com/profile.php?id=61591783391481"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Facebook className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Facebook
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  Horizon Web Development
                </p>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/horizonwebdevelopment/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-charcoal/80 border border-border/50 hover:border-gold/50 hover:bg-charcoal transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Instagram
                </p>
                <p className="text-xs text-foreground font-semibold truncate group-hover:text-gold transition-colors">
                  @horizonwebdevelopment
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 mt-12 pt-6 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <p>© 2026 United Beverages Share Company. Drink Responsibly.</p>
          <span>•</span>
          <Link to="/business" className="text-gold hover:underline font-semibold">
            B2B &amp; Wholesale Portal
          </Link>
        </div>
        <p className="text-muted-foreground/80">
          Developed by{" "}
          <a
            href="https://mihreteab-portfolio.horizonweb.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            Mihreteab
          </a>{" "}
          &amp; Hundaol at{" "}
          <a
            href="https://horizonweb.horizonweb.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            Horizon Web Development
          </a>
        </p>
      </div>
    </footer>
  );
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top of home page"
      className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-full bg-charcoal-mid/95 text-gold border border-gold/60 shadow-2xl backdrop-blur-md hover:bg-gold hover:text-charcoal transition-all duration-300 flex items-center gap-2 text-xs font-semibold group hover:scale-105"
    >
      <span className="text-base group-hover:-translate-y-0.5 transition-transform font-bold">
        ↑
      </span>
      <span>Home</span>
    </button>
  );
}

function AgeGate() {
  const [isVerified, setIsVerified] = useState<boolean | null>(null);
  const [rejected, setRejected] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem("anbessa_age_verified");
    if (verified === "true") {
      setIsVerified(true);
    } else {
      setIsVerified(false);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleYes = () => {
    localStorage.setItem("anbessa_age_verified", "true");
    setIsVerified(true);
    document.body.style.overflow = "auto";
  };

  const handleNo = () => {
    setRejected(true);
  };

  if (isVerified === null || isVerified === true) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 backdrop-blur-md p-4 animate-in fade-in duration-500">
      <div className="relative bg-charcoal-mid ring-1 ring-gold/40 rounded-2xl p-8 md:p-12 max-w-lg w-full shadow-2xl text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <img
          src={optimizeCloudinaryUrl(logoUrl, 120)}
          alt="Anbessa logo"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="w-16 h-16 object-contain mx-auto mb-6"
        />

        {!rejected ? (
          <>
            <h2 className="font-display text-3xl md:text-4xl text-foreground font-bold mb-4">
              Are You 21 or Older?
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Anbessa Beer is intended for adults of legal drinking age. Please confirm that you are
              21 years of age or older before entering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleYes}
                className="rounded-full px-8 py-3 text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 shadow-lg shadow-gold/20"
                style={{ background: gold, color: "#1a1a1a" }}
              >
                Yes, I'm 21+
              </button>
              <button
                onClick={handleNo}
                className="rounded-full px-8 py-3 text-sm font-semibold border border-border/60 hover:border-gold/50 hover:bg-charcoal-mid/80 text-foreground transition-all whitespace-nowrap shrink-0"
              >
                I'm Under 21
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl md:text-3xl text-foreground font-bold mb-4">
              Access Denied
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Sorry, you must be 21 or older to enter this website. Please enjoy responsibly and
              visit us when you are of legal drinking age.
            </p>
            <button
              onClick={() => (window.location.href = "https://google.com")}
              className="rounded-full px-8 py-3 text-sm font-semibold border border-border/60 hover:border-gold/50 hover:bg-charcoal-mid/80 text-foreground transition-all whitespace-nowrap shrink-0"
            >
              Exit Website
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Page() {
  useEffect(() => {
    // Predictive Intersection Observer (Pre-render upcoming sections before scrolling to them)
    let observer: IntersectionObserver | null = null;
    if (typeof window !== "undefined" && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const section = entry.target as HTMLElement;
              const imgs = section.querySelectorAll("img[loading='lazy']");
              imgs.forEach((img) => {
                const imgEl = img as HTMLImageElement;
                imgEl.setAttribute("loading", "eager");
                if ("decode" in imgEl) {
                  imgEl.decode().catch(() => {});
                }
              });
              if (observer) observer.unobserve(section);
            }
          });
        },
        { rootMargin: "1200px 0px 1200px 0px" },
      );

      const sections = document.querySelectorAll("section");
      sections.forEach((sec) => observer?.observe(sec));
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Nav />
      <Hero />
      <Blueprint />
      <Legend />
      <Alchemy />
      <Portfolio />
      <ExperienceAnbessa />
      <Moments />
      <Timeline />
      <Unleash />
      <Awards />
      <JoinPride />
      <Footer />
      <ScrollToTopButton />
    </main>
  );
}
