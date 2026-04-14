export const SUGGESTED_STACKS = ["Python", "Web", "Дизайн"];

export function normalizeStack(value) {
  return String(value).trim().toLowerCase();
}

/** Уникальные теги фильтра/селекта: пресеты + стеки из задач. */
export function buildFilterTags(tasks) {
  const seen = new Set(SUGGESTED_STACKS.map(normalizeStack));
  const ordered = [...SUGGESTED_STACKS];
  const extras = new Map();
  for (const t of tasks) {
    const raw = (t.stack || "").trim();
    if (!raw) continue;
    const k = normalizeStack(raw);
    if (!seen.has(k)) {
      if (!extras.has(k)) extras.set(k, raw);
    }
  }
  const sortedExtras = Array.from(extras.values()).sort((a, b) =>
    a.localeCompare(b, "ru", { sensitivity: "base" }),
  );
  return [...ordered, ...sortedExtras];
}

export function newId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function stackSelectValue(stack, filterTags) {
  if (!String(stack).trim()) return "";
  const norm = normalizeStack(stack);
  return filterTags.find((t) => normalizeStack(t) === norm) ?? "";
}
