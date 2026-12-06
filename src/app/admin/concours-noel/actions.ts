"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isSuperAdmin } from "@/lib/admin-access";
import { sendContestWinnerMail } from "@/lib/christmas-contest";
import { normalizeChristmasVoucherCode } from "@/lib/christmas-voucher-email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function sendContestVoucher(formData: FormData) {
  if (!await isSuperAdmin()) throw new Error("Accès refusé.");
  const id = formData.get("id");
  if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))
    throw new Error("Identifiant invalide.");

  const db = createSupabaseAdminClient();
  const { data: entry, error: entryError } = await db.from("christmas_contest_2026_entries")
    .select("id,first_name,last_name,email,prize_slot,voucher_code,voucher_sent_at,redeemed_at").eq("id", id).single();
  const voucherCode = normalizeChristmasVoucherCode(entry?.voucher_code);
  if (entryError || !entry || entry.prize_slot === null || !voucherCode || entry.voucher_sent_at || entry.redeemed_at)
    throw new Error("Envoi du bon indisponible.");
  const { data: prize, error: prizeError } = await db.from("christmas_contest_2026_prizes")
    .select("label").eq("slot", entry.prize_slot).single();
  if (prizeError || !prize) throw new Error("Lot introuvable.");

  try {
    await sendContestWinnerMail({ firstName: entry.first_name, lastName: entry.last_name, email: entry.email }, prize.label, voucherCode);
    const { error } = await db.from("christmas_contest_2026_entries")
      .update({ confirmation_sent_at: new Date().toISOString(), voucher_sent_at: new Date().toISOString() })
      .eq("id", id).is("voucher_sent_at", null);
    if (error) throw error;
  } catch {
    redirect("/admin/concours-noel?error=mail");
  }
  revalidatePath("/admin/concours-noel");
}

export async function redeemContestVoucher(formData: FormData) {
  if (!await isSuperAdmin()) throw new Error("Accès refusé.");
  const code = normalizeChristmasVoucherCode(formData.get("code"));
  if (!code) redirect("/admin/concours-noel?voucher=invalid");
  if (Date.now() >= Date.parse("2028-01-01T00:00:00+01:00")) redirect("/admin/concours-noel?voucher=expired");

  const db = createSupabaseAdminClient();
  const { data, error } = await db.from("christmas_contest_2026_entries")
    .update({ redeemed_at: new Date().toISOString() })
    .eq("voucher_code", code).not("prize_slot", "is", null).is("redeemed_at", null)
    .select("id");
  if (error) redirect("/admin/concours-noel?voucher=error");
  if (data?.length === 1) {
    revalidatePath("/admin/concours-noel");
    redirect("/admin/concours-noel?voucher=redeemed");
  }

  const { data: existing, error: lookupError } = await db.from("christmas_contest_2026_entries")
    .select("redeemed_at").eq("voucher_code", code).maybeSingle();
  if (lookupError) redirect("/admin/concours-noel?voucher=error");
  redirect(`/admin/concours-noel?voucher=${existing?.redeemed_at ? "used" : "invalid"}`);
}
