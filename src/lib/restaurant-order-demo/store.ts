import "server-only";
import { randomUUID } from "node:crypto";
import type { DemoOrderItem, DemoOrderStatus, DemoTable } from "./catalog";

export type DemoOrder = {
  id: string;
  table: DemoTable;
  items: DemoOrderItem[];
  status: DemoOrderStatus;
  createdAt: string;
};

type DemoStore = {
  orders: DemoOrder[];
  requests: Map<string, { fingerprint: string; orderId: string }>;
};

const lifetimeMs = 2 * 60 * 60 * 1000;
const maximumOrders = 100;
const shared = globalThis as typeof globalThis & { restaurantOrderDemoStore?: DemoStore };

function getStore(): DemoStore {
  shared.restaurantOrderDemoStore ??= { orders: [], requests: new Map() };
  const store = shared.restaurantOrderDemoStore;
  const cutoff = Date.now() - lifetimeMs;
  if (store.orders.some(order => Date.parse(order.createdAt) < cutoff)) {
    store.orders = store.orders.filter(order => Date.parse(order.createdAt) >= cutoff);
    const activeIds = new Set(store.orders.map(order => order.id));
    for (const [requestId, entry] of store.requests) {
      if (!activeIds.has(entry.orderId)) store.requests.delete(requestId);
    }
  }
  return store;
}

export function listDemoOrders(): DemoOrder[] {
  return getStore().orders.map(order => ({ ...order, items: order.items.map(item => ({ ...item })) })).reverse();
}

export function createDemoOrder(requestId: string, table: DemoTable, items: DemoOrderItem[]):
  | { ok: true; order: DemoOrder; duplicate: boolean }
  | { ok: false; reason: "conflict" | "full" } {
  const store = getStore();
  const normalizedItems = [...items].sort((a, b) => a.productId.localeCompare(b.productId));
  const fingerprint = JSON.stringify({ table, items: normalizedItems });
  const existing = store.requests.get(requestId);
  if (existing) {
    if (existing.fingerprint !== fingerprint) return { ok: false, reason: "conflict" };
    const order = store.orders.find(candidate => candidate.id === existing.orderId);
    if (order) return { ok: true, order, duplicate: true };
    store.requests.delete(requestId);
  }
  if (store.orders.length >= maximumOrders) return { ok: false, reason: "full" };
  const order: DemoOrder = {
    id: randomUUID(),
    table,
    items: normalizedItems,
    status: "nouvelle",
    createdAt: new Date().toISOString(),
  };
  store.orders.push(order);
  store.requests.set(requestId, { fingerprint, orderId: order.id });
  return { ok: true, order, duplicate: false };
}

export function advanceDemoOrder(id: string): DemoOrder | null {
  const order = getStore().orders.find(candidate => candidate.id === id);
  if (!order || order.status === "terminee") return null;
  order.status = order.status === "nouvelle" ? "en_preparation" : "terminee";
  return { ...order, items: order.items.map(item => ({ ...item })) };
}
