import { UserProfile, ConcernEntry } from "@/types";

const KEYS = {
  PROFILE: "glowup_profile",
  CONCERNS: "glowup_concerns",
  COMPLETED: "glowup_completed",
};

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

export function loadProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEYS.PROFILE);
  return raw ? JSON.parse(raw) : null;
}

export function clearProfile(): void {
  localStorage.removeItem(KEYS.PROFILE);
  localStorage.removeItem(KEYS.CONCERNS);
  localStorage.removeItem(KEYS.COMPLETED);
}

export function saveConcerns(concerns: ConcernEntry[]): void {
  localStorage.setItem(KEYS.CONCERNS, JSON.stringify(concerns));
}

export function loadConcerns(): ConcernEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEYS.CONCERNS);
  return raw ? JSON.parse(raw) : [];
}

export function addConcern(entry: ConcernEntry): void {
  const existing = loadConcerns();
  saveConcerns([entry, ...existing]);
}

export function saveCompleted(
  date: string,
  productIds: string[]
): void {
  const raw = localStorage.getItem(KEYS.COMPLETED);
  const map: Record<string, string[]> = raw ? JSON.parse(raw) : {};
  map[date] = productIds;
  localStorage.setItem(KEYS.COMPLETED, JSON.stringify(map));
}

export function loadCompleted(date: string): string[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEYS.COMPLETED);
  const map: Record<string, string[]> = raw ? JSON.parse(raw) : {};
  return map[date] ?? [];
}

export function toggleCompleted(date: string, productId: string): string[] {
  const current = loadCompleted(date);
  const next = current.includes(productId)
    ? current.filter((id) => id !== productId)
    : [...current, productId];
  saveCompleted(date, next);
  return next;
}
