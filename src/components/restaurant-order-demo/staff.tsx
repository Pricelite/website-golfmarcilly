"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { demoProducts, demoTables } from "@/lib/restaurant-order-demo/catalog";
import type { DemoOrder } from "@/lib/restaurant-order-demo/store";

const statusLabels = { nouvelle: "Nouvelle", en_preparation: "En préparation", terminee: "Terminée" } as const;

export function DemoStaff() {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/restaurant-order-demo", { cache: "no-store" });
      if (!response.ok) throw new Error("Les commandes de test ne sont pas accessibles.");
      const data: { orders: DemoOrder[] } = await response.json();
      setOrders(data.orders);
      setError("");
    } catch {
      setError("Impossible de charger les commandes de test. Vérifiez que le serveur local fonctionne.");
    }
  }, []);

  useEffect(() => {
    const initial = window.setTimeout(() => { void refresh(); }, 0);
    const timer = window.setInterval(() => { void refresh(); }, 2_000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, [refresh]);

  async function advance(id: string) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch("/api/restaurant-order-demo", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) {
        const data: { error?: string } = await response.json();
        throw new Error(data.error || "La commande de test n’a pas pu être mise à jour.");
      }
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "La commande de test n’a pas pu être mise à jour.");
    } finally {
      setBusyId(null);
    }
  }

  return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <p className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-950">DÉMONSTRATION — aucune vente réelle</p>
    <h1 className="mt-5 font-serif text-4xl text-emerald-950">Commandes de test du restaurant</h1>
    <p className="mt-3 max-w-3xl text-emerald-900/80">Scannez un QR code avec votre téléphone. La commande apparaîtra ici automatiquement. Les trois tables et les articles sont fictifs.</p>
    <section aria-labelledby="demo-qr-title" className="mt-9">
      <h2 id="demo-qr-title" className="font-serif text-2xl text-emerald-950">QR codes des tables fictives</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {demoTables.map(table => <article key={table} className="rounded-2xl border border-emerald-950/15 bg-white p-5 text-center shadow-sm">
          <h3 className="font-bold text-emerald-950">Table {table}</h3>
          <Image unoptimized src={`/api/restaurant-order-demo/qr?table=${table}`} alt={`QR code de la table fictive ${table}`} width={240} height={240} className="mx-auto mt-3 size-48" />
          <Link className="mt-3 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4" href={`/restaurant/commande-test?table=${table}`}>Ouvrir sans scanner</Link>
        </article>)}
      </div>
      <p className="mt-4 text-sm text-emerald-900/70">Pour scanner avec un téléphone, ouvrez cet écran sur l’ordinateur avec son adresse réseau locale, et connectez le téléphone au même réseau Wi-Fi.</p>
    </section>
    <section aria-labelledby="demo-orders-title" className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="demo-orders-title" className="font-serif text-2xl text-emerald-950">Commandes reçues</h2><button type="button" onClick={() => void refresh()} className="min-h-11 rounded-xl border border-emerald-900 px-4 py-2 font-semibold text-emerald-950">Actualiser</button></div>
      {error && <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900">{error}</p>}
      {orders.length === 0 ? <p className="mt-5 rounded-2xl bg-emerald-50 p-6 text-emerald-950">Aucune commande de test pour le moment.</p> : <div className="mt-5 grid gap-4 md:grid-cols-2">
        {orders.map(order => <article key={order.id} className="rounded-2xl border border-emerald-950/15 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-serif text-xl text-emerald-950">Table {order.table}</h3><p className="text-sm text-emerald-900/60">Référence {order.id.slice(0, 8)} · {new Date(order.createdAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</p></div><span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-950">{statusLabels[order.status]}</span></div>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-emerald-950">{order.items.map(item => <li key={item.productId}>{item.quantity} × {demoProducts.find(product => product.id === item.productId)?.label}</li>)}</ul>
          {order.status !== "terminee" && <button type="button" disabled={busyId === order.id} onClick={() => void advance(order.id)} className="mt-5 min-h-11 rounded-xl bg-emerald-900 px-5 py-2 font-semibold text-white disabled:opacity-50">{busyId === order.id ? "Mise à jour…" : order.status === "nouvelle" ? "Passer en préparation" : "Marquer comme terminée"}</button>}
        </article>)}
      </div>}
    </section>
  </div>;
}
