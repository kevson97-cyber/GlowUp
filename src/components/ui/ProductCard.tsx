"use client";
import { Product } from "@/types";
import { Badge } from "./Badge";
import { Clock, Droplets, ExternalLink, ShoppingBag } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  showDetails?: boolean;
  compact?: boolean;
  onComplete?: () => void;
  completed?: boolean;
}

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

export function ProductCard({
  product,
  showDetails = true,
  compact = false,
  onComplete,
  completed = false,
}: ProductCardProps) {
  const [flipped, setFlipped] = useState(false);
  const shopUrl = getShopUrl(product);

  if (compact) {
    return (
      <div className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-[#f9c6d8]">
        <div
          className="w-14 h-14 rounded-xl flex-shrink-0 bg-gradient-to-br from-pink-100 to-orange-100 flex items-center justify-center text-2xl"
          style={{
            backgroundImage: `url(${product.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-[#FF3D7F] font-semibold truncate">
            {product.brand}
          </p>
          <p className="text-sm font-bold text-[#1A1A2E] truncate">
            {product.name}
          </p>
          <p className="text-xs text-gray-500">{product.frequency}</p>
        </div>
        <a
          href={shopUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-8 h-8 rounded-full bg-[#FFE4EC] flex items-center justify-center text-[#FF3D7F] hover:bg-[#FF3D7F] hover:text-white transition-all flex-shrink-0"
          title={getShopLabel(shopUrl)}
        >
          <ExternalLink size={14} />
        </a>
        {onComplete && (
          <button
            onClick={onComplete}
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
              completed
                ? "bg-[#FF3D7F] border-[#FF3D7F] text-white"
                : "border-pink-200 text-transparent hover:border-[#FF3D7F]"
            }`}
          >
            ✓
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`glass-card p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-200 ${
        completed ? "opacity-70" : ""
      }`}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Product image */}
      <div
        className="w-full h-36 rounded-2xl mb-4 bg-gradient-to-br from-pink-100 to-orange-100"
        style={{
          backgroundImage: `url(${product.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-xs font-bold text-[#FF3D7F] uppercase tracking-wider">
            {product.brand}
          </p>
          <h3 className="text-base font-bold text-[#1A1A2E] leading-tight">
            {product.name}
          </h3>
        </div>
        <span className="text-sm font-bold text-[#FF7043] ml-2 flex-shrink-0">
          {product.price}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge variant="pink">{product.category}</Badge>
        {product.isPremium && <Badge variant="gold">✨ Premium</Badge>}
      </div>

      {showDetails && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock size={14} className="text-[#FF3D7F] flex-shrink-0" />
            <span>{product.frequency}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Droplets size={14} className="text-[#FF7043] flex-shrink-0" />
            <span>{product.amount}</span>
          </div>
          {flipped && (
            <p className="text-sm text-gray-600 bg-[#FFF0F5] rounded-xl p-3 mt-2">
              💡 {product.applicationTip}
            </p>
          )}
          {!flipped && (
            <p className="text-sm text-[#FF3D7F] mt-2 font-bold">
              ✨ Tap for tip
            </p>
          )}
        </div>
      )}

      <a
        href={shopUrl}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-full font-semibold text-sm bg-[#FF3D7F] text-white hover:bg-[#e6005c] transition-all"
      >
        <ShoppingBag size={14} />
        {getShopLabel(shopUrl)}
      </a>

      {onComplete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className={`mt-2 w-full py-2.5 rounded-full font-semibold text-sm transition-all ${
            completed
              ? "bg-[#FF3D7F] text-white"
              : "bg-[#FFE4EC] text-[#FF3D7F] hover:bg-pink-200"
          }`}
        >
          {completed ? "✓ Done!" : "Mark Complete"}
        </button>
      )}
    </div>
  );
}
