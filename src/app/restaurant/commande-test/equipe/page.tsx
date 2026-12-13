import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoStaff } from "@/components/restaurant-order-demo/staff";

export const metadata: Metadata = { title: "Commandes restaurant — équipe (démonstration)", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function DemoStaffPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <DemoStaff />;
}
