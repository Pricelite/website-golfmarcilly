export const demoTables = ["TEST-1", "TEST-2", "TEST-3"] as const;

export const demoProducts = [
  { id: "boisson", label: "Boisson fictive" },
  { id: "plat", label: "Plat fictif" },
  { id: "dessert", label: "Dessert fictif" },
] as const;

export type DemoTable = (typeof demoTables)[number];
export type DemoProductId = (typeof demoProducts)[number]["id"];
export type DemoOrderStatus = "nouvelle" | "en_preparation" | "terminee";
export type DemoOrderItem = { productId: DemoProductId; quantity: number };

export function isDemoTable(value: unknown): value is DemoTable {
  return typeof value === "string" && demoTables.some(table => table === value);
}

export function isDemoProductId(value: unknown): value is DemoProductId {
  return typeof value === "string" && demoProducts.some(product => product.id === value);
}

export function isDemoOrderStatus(value: unknown): value is DemoOrderStatus {
  return value === "nouvelle" || value === "en_preparation" || value === "terminee";
}

export function parseDemoItems(value: unknown): DemoOrderItem[] | null {
  if (!Array.isArray(value) || value.length < 1 || value.length > demoProducts.length) return null;
  const seen = new Set<string>();
  const items: DemoOrderItem[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const { productId, quantity } = item as Record<string, unknown>;
    if (!isDemoProductId(productId) || typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 5 || seen.has(productId)) return null;
    seen.add(productId);
    items.push({ productId, quantity });
  }
  return items;
}
