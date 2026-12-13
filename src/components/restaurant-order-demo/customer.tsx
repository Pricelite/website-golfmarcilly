"use client";

import { useRef, useState } from "react";
import { demoProducts, type DemoProductId, type DemoTable } from "@/lib/restaurant-order-demo/catalog";

type Quantities = Record<DemoProductId, number>;
const emptyQuantities: Quantities = { boisson: 0, plat: 0, dessert: 0 };

export function DemoCustomer({ table }: { table: DemoTable }) {
  const [quantities, setQuantities] = useState<Quantities>(emptyQuantities);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const attempt = useRef<{ fingerprint: string; requestId: string } | null>(null);
  const totalItems = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);

  function changeQuantity(productId: DemoProductId, delta: number) {
    setQuantities(previous => ({ ...previous, [productId]: Math.max(0, Math.min(5, previous[productId] + delta)) }));
    setMessage("");
    setError("");
    attempt.current = null;
  }

  async function submitOrder() {
    const items = demoProducts.flatMap(product => quantities[product.id] > 0 ? [{ productId: product.id, quantity: quantities[product.id] }] : []);
    if (items.length === 0 || sending) return;
    const fingerprint = JSON.stringify({ table, items });
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, requestId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}` };
    }
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/restaurant-order-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, items, requestId: attempt.current.requestId }),
      });
      const data: { error?: string; order?: { id: string } } = await response.json();
      if (!response.ok || !data.order) throw new Error(data.error || "La commande de test n’a pas pu être envoyée.");
      setQuantities(emptyQuantities);
      attempt.current = null;
      setMessage(`Commande de test reçue pour la table ${table}. Référence : ${data.order.id.slice(0, 8)}.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "La commande de test n’a pas pu être envoyée.");
    } finally {
      setSending(false);
    }
  }

  return <section aria-labelledby="demo-menu-title" className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
    <p className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-950">DÉMONSTRATION — aucune vente réelle</p>
    <h1 id="demo-menu-title" className="mt-5 font-serif text-4xl text-emerald-950">Commander à la table {table}</h1>
    <p className="mt-3 text-emerald-900/80">Choisissez des articles fictifs pour vérifier le parcours sur votre téléphone.</p>
    <div className="mt-8 space-y-4">
      {demoProducts.map(product => <div key={product.id} className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-950/15 bg-white p-4 shadow-sm">
        <div><h2 className="font-semibold text-emerald-950">{product.label}</h2><p className="text-sm text-emerald-900/65">Article fictif, sans prix ni paiement</p></div>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" aria-label={`Retirer un ${product.label}`} disabled={quantities[product.id] === 0 || sending} onClick={() => changeQuantity(product.id, -1)} className="flex size-11 items-center justify-center rounded-full border border-emerald-700 text-xl text-emerald-950 disabled:opacity-40">−</button>
          <span className="w-5 text-center font-semibold tabular-nums" aria-live="polite">{quantities[product.id]}</span>
          <button type="button" aria-label={`Ajouter un ${product.label}`} disabled={quantities[product.id] === 5 || sending} onClick={() => changeQuantity(product.id, 1)} className="flex size-11 items-center justify-center rounded-full bg-emerald-900 text-xl text-white disabled:opacity-40">+</button>
        </div>
      </div>)}
    </div>
    <div className="mt-8 rounded-2xl bg-emerald-950 p-5 text-white">
      <p className="font-semibold">{totalItems} article{totalItems > 1 ? "s" : ""} dans la commande de test</p>
      <button type="button" disabled={totalItems === 0 || sending} onClick={submitOrder} className="mt-4 min-h-12 w-full rounded-xl bg-[#dbe9b4] px-5 py-3 font-bold text-emerald-950 disabled:opacity-50">{sending ? "Envoi en cours…" : "Envoyer la commande de test"}</button>
    </div>
    {message && <p role="status" className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950">{message}</p>}
    {error && <p role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900">{error}</p>}
    <p className="mt-6 text-sm text-emerald-900/70">Cette page ne communique pas avec NetGolf. Les commandes de test disparaissent au redémarrage du serveur local.</p>
  </section>;
}
