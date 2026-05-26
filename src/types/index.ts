export type SkinType = "oily" | "dry" | "combination" | "normal" | "sensitive";

export type Concern =
  | "acne"
  | "hyperpigmentation"
  | "anti_aging"
  | "redness"
  | "dryness";

export type AgeGroup = "teen" | "young_adult" | "adult" | "mature";

export type TimeOfDay = "am" | "pm" | "both";

export type RoutineStep =
  | "cleanse"
  | "tone"
  | "treat"
  | "moisturize"
  | "protect";

export type ProductTier = "budget" | "premium";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  step: RoutineStep;
  tier: ProductTier;
  skinTypes: SkinType[];
  concerns: Concern[];
  ageGroups: AgeGroup[];
  timeOfDay: TimeOfDay;
  frequency: string;
  amount: string;
  applicationTip: string;
  imageUrl: string;
  price: string;
  isPremium?: boolean;
  affiliateUrl?: string;
  tags?: string[];
}

export interface UserProfile {
  name: string;
  birthdate: string;
  age: number;
  ageGroup: AgeGroup;
  skinTypes: SkinType[];
  concerns: Concern[];
  isPremium: boolean;
}

export interface RoutineProduct extends Product {
  completed?: boolean;
}

export interface ConcernEntry {
  id: string;
  concern: Concern | string;
  notes: string;
  severity: 1 | 2 | 3;
  createdAt: string;
}
