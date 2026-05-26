"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/products-seed";
import { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Search, X, Clock, Droplets, ShoppingBag } from "lucide-react";
import { clsx } from "clsx";

const FILTER_CATEGORIES = [
  { label: "All", value: "" },
  { label: "Cleanser", value: "Cleanser" },
  { label: "Serum", value: "Serum" },
  { label: "Moisturizer", value: "Moisturizer" },
  { label: "SPF", value: "SPF" },
  { label: "Toner", value: "Toner" },
  { label: "Treatment", value: "Treatment" },
];

function getShopUrl(product: Product): string {
  if (product.affiliateUrl) return product.affiliateUrl;
  return `https://www.sephora.com/search?keyword=${encodeURIComponent(product.brand + " " + product.name)}`;
}

function getShopLabel(url: string): string {
  if (url.includes("ulta.com")) return "Shop on Ulta";
  if (url.includes("target.com")) return "Shop on Target";
  if (url.includes("amazon.com")) return "Shop on Amazon";
  if (url.includes("skinceuticals.com")) return "Shop on SkinCeuticals";
  if (url.includes("eltamd.com")) return "Shop on EltaMD";
  return "Shop on Sephora";
}

function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const shopUrl = getShopUrl(product);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        className="absolute inset-0 bg-[#1A1A2E]/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        className="relative bg-white rounded-3xl p-6 w-full max-w-md max-h-[85vh] overflow-y-auto"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFE4EC] flex items-center justify-center text-[#FF3D7F] hover:bg-pink-200 transition"
        >
          <X size={16} />
        </button>

        <div
          className="w-full h-56 rounded-2xl mb-5 bg-gradient-to-br from-pink-100 to-orange-100"
          style={{
            backgroundImage: `url(${product.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <p className="text-xs font-bold text-[#FF3D7F] uppercase tracking-wider">
          {product.brand}
        </p>
        <h2 className="text-2xl font-heading font-bold text-[#1A1A2E] mt-1 mb-3">
          {product.name}
        </h2>

        <div className="flex flex-wrap gap-2 mb-5">
          <Badge variant="pink">{product.category}</Badge>
          {product.isPremium && <Badge variant="gold">✨ Premium Pick</Badge>}
          <Badge variant="coral">{product.price}</Badge>
        </div>

        <div className="space-y-3 mb-5">
          <div className="flex items-start gap-3 bg-[#FFF0F5] rounded-xl p-3">
            <Clock size={16} className="text-[#FF3D7F] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">How often</p>
              <p className="text-sm font-medium text-[#1A1A2E]">{product.frequency}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-[#FFF0F5] rounded-xl p-3">
            <Droplets size={16} className="text-[#FF7043] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">How much</p>
              <p className="text-sm font-medium text-[#1A1A2E]">{product.amount}</p>
            </div>
          </div>
        </div>

        <div className="bg-[#FFE4EC] rounded-2xl p-4 mb-5">
          <p className="text-sm font-bold text-[#1A1A2E] mb-1">💡 Application Tip</p>
          <p className="text-sm text-gray-600">{product.applicationTip}</p>
        </div>

        <div className="mb-5">
          <p className="text-xs font-bold text-gray-400 uppercase mb-2">
            Good for
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.skinTypes.map((s) => (
              <Badge key={s} variant="muted" className="capitalize">
                {s}
              </Badge>
            ))}
            {product.concerns.map((c) => (
              <Badge key={c} variant="pink" className="capitalize">
                {c.replace("_", " ")}
              </Badge>
            ))}
          </div>
        </div>

        <a
          href={shopUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[#FF3D7F] text-white font-bold py-4 rounded-full hover:bg-[#e6005c] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-pink-200 text-base"
        >
          <ShoppingBag size={18} />
          {getShopLabel(shopUrl)} →
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      !categoryFilter ||
      p.category.toLowerCase().includes(categoryFilter.toLowerCase());
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-[#1A1A2E]">
          Product Catalog
        </h1>
        <p className="text-gray-500 mt-1">
          {PRODUCTS.length} curated picks — all shoppable on Sephora
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search products or brands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-[#f9c6d8] text-[#1A1A2E] placeholder-gray-300 text-base focus:border-[#FF3D7F] outline-none"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF3D7F]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {FILTER_CATEGORIES.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setCategoryFilter(value)}
            className={clsx(
              "flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all",
              categoryFilter === value
                ? "bg-[#FF3D7F] border-[#FF3D7F] text-white"
                : "border-[#f9c6d8] text-gray-600 bg-white hover:border-[#FF3D7F] hover:text-[#FF3D7F]"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Pinterest masonry grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl font-heading font-bold text-[#1A1A2E]">
            No products found
          </p>
          <p className="text-gray-500 mt-2">Try a different search or filter</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="masonry-item cursor-pointer group"
              onClick={() => setSelected(product)}
            >
              <div className={clsx(
                "glass-card p-4 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-200 transition-all duration-200",
                product.tier === "premium" && "border-t-2 border-t-[#FFB347]"
              )}>
                <div
                  className="w-full rounded-xl mb-3 bg-gradient-to-br from-pink-100 to-orange-100"
                  style={{
                    height: idx % 3 === 0 ? "160px" : idx % 3 === 1 ? "120px" : "140px",
                    backgroundImage: `url(${product.imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <p className="text-xs font-bold text-[#FF3D7F] uppercase tracking-wider truncate">
                  {product.brand}
                </p>
                <p className="text-sm font-bold text-[#1A1A2E] leading-tight mt-0.5">
                  {product.name}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="pink" className="text-xs">
                    {product.category}
                  </Badge>
                  <span className="text-sm font-bold text-[#FF7043]">
                    {product.price}
                  </span>
                </div>
                {/* Shop badge — visible on hover */}
                <div className="mt-2.5 overflow-hidden max-h-0 group-hover:max-h-10 transition-all duration-200">
                  <span className="shop-badge">
                    <ShoppingBag size={11} />
                    Shop on Sephora
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Product modal */}
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
