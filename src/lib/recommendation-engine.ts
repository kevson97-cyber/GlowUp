import { Product, SkinType, Concern, AgeGroup, ProductTier } from "@/types";
import { PRODUCTS } from "./products-seed";

export function getAgeGroup(age: number): AgeGroup {
  if (age < 18) return "teen";
  if (age < 25) return "young_adult";
  if (age < 35) return "adult";
  return "mature";
}

function scoreProduct(product: Product, skinTypes: SkinType[], concerns: Concern[]): number {
  let s = 0;
  if (skinTypes.some((st) => product.skinTypes.includes(st))) s += 10;
  for (const c of concerns) {
    if (product.concerns.includes(c)) s += 8;
  }
  return s;
}

const STEP_ORDER: Record<string, number> = {
  cleanse: 1, tone: 2, treat: 3, moisturize: 4, protect: 5,
};

const TREAT_EXTRA_KEY = "treat_extra";

function buildHalf(
  tiered: Product[],
  timeFilter: "am" | "pm",
  skinTypes: SkinType[],
  concerns: Concern[],
  ageGroup: AgeGroup,
  tier: ProductTier
): Product[] {
  const byStep = new Map<string, Product>();
  const scoreCache = new Map<string, number>();
  const getScore = (p: Product) => {
    if (!scoreCache.has(p.id)) scoreCache.set(p.id, scoreProduct(p, skinTypes, concerns));
    return scoreCache.get(p.id)!;
  };

  for (const p of tiered) {
    if (p.timeOfDay !== timeFilter && p.timeOfDay !== "both") continue;
    const existing = byStep.get(p.step);
    if (!existing || getScore(p) > getScore(existing)) byStep.set(p.step, p);
  }

  const fallback = (
    step: string,
    extraFilter: (p: Product) => boolean = () => true
  ) => {
    if (byStep.has(step)) return;
    const found =
      tiered.find((p) => p.step === step && p.ageGroups.includes(ageGroup) && extraFilter(p)) ??
      PRODUCTS.find((p) => p.step === step && p.tier === tier);
    if (found) byStep.set(step, found);
  };

  fallback("cleanse");
  fallback("moisturize", (p) => p.timeOfDay === timeFilter || p.timeOfDay === "both");
  if (timeFilter === "am") {
    fallback("protect", (p) => skinTypes.some((st) => p.skinTypes.includes(st)));
  }

  // Add 1 extra treatment serum if concerns warrant and there's room
  if (byStep.size < 6) {
    const existingIds = new Set(Array.from(byStep.values()).map((v) => v.id));
    const extra = tiered
      .filter((p) => p.step === "treat" && (p.timeOfDay === timeFilter || p.timeOfDay === "both") && !existingIds.has(p.id))
      .sort((a, b) => getScore(b) - getScore(a))[0];
    if (extra) byStep.set(TREAT_EXTRA_KEY, extra);
  }

  return Array.from(byStep.values()).sort(
    (a, b) => (STEP_ORDER[a.step] ?? 9) - (STEP_ORDER[b.step] ?? 9)
  );
}

export function buildRoutine(
  age: number,
  skinTypes: SkinType[],
  concerns: Concern[]
): { am: { budget: Product[]; premium: Product[] }; pm: { budget: Product[]; premium: Product[] } } {
  const ageGroup = getAgeGroup(age);
  const eligible = PRODUCTS.filter(
    (p) => skinTypes.some((st) => p.skinTypes.includes(st)) && p.ageGroups.includes(ageGroup)
  );

  // Split by tier once — avoids re-filtering inside buildHalf four times
  const byTier: Record<ProductTier, Product[]> = {
    budget: eligible.filter((p) => p.tier === "budget"),
    premium: eligible.filter((p) => p.tier === "premium"),
  };

  return {
    am: {
      budget: buildHalf(byTier.budget, "am", skinTypes, concerns, ageGroup, "budget"),
      premium: buildHalf(byTier.premium, "am", skinTypes, concerns, ageGroup, "premium"),
    },
    pm: {
      budget: buildHalf(byTier.budget, "pm", skinTypes, concerns, ageGroup, "budget"),
      premium: buildHalf(byTier.premium, "pm", skinTypes, concerns, ageGroup, "premium"),
    },
  };
}

export function getRoutineDiff(
  oldProducts: Product[],
  newProducts: Product[]
): { added: Product[]; removed: Product[] } {
  const oldIds = new Set(oldProducts.map((p) => p.id));
  const newIds = new Set(newProducts.map((p) => p.id));
  return {
    added: newProducts.filter((p) => !oldIds.has(p.id)),
    removed: oldProducts.filter((p) => !newIds.has(p.id)),
  };
}
