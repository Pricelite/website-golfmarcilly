"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isSuperAdmin } from "@/lib/admin-access";
import { sendContestWinnerMail } from "@/lib/christmas-contest";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function resendContestConfirmation(formData: FormData) {
  if (!await isSuperAdmin()) throw new Error("Accès refusé.");
  const id = formData.get("id");
  if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))
    throw new Error("Identifiant invalide.");

  const db = createSupabaseAdminClient();
  const { data: entry, error: entryError } = await db.from("christmas_contest_2026_entries")
    .select("id,first_name,last_name,email,prize_slot,confirmation_sent_at").eq("id", id).single();
  if (entryError || !entry || entry.prize_slot === null || entry.confirmation_sent_at) throw new Error("Confirmation indisponible.");
  const { data: prize, error: prizeError } = await db.from("christmas_contest_2026_prizes")
    .select("label").eq("slot", entry.prize_slot).single();
  if (prizeError || !prize) throw new Error("Lot introuvable.");

  try {
    await sendContestWinnerMail({ firstName: entry.first_name, lastName: entry.last_name, email: entry.email }, prize.label);
    const { error } = await db.from("christmas_contest_2026_entries")
      .update({ confirmation_sent_at: new Date().toISOString() }).eq("id", id).is("confirmation_sent_at", null);
    if (error) throw error;
  } catch {
    redirect("/admin/concours-noel?error=mail");
  }
  revalidatePath("/admin/concours-noel");
}
