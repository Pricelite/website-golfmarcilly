import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sendMail } from "@/lib/email/mailer";
import { isNonEmptyWithinLength, isValidEmail, parseTrimmedString } from "@/lib/api/public-form-validation";
import { buildChristmasVoucherEmail, normalizeChristmasVoucherCode } from "@/lib/christmas-voucher-email";

export type ContestInput = {
  attemptId: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  participantKind: "adult" | "teen" | "guardian";
};

type ContestResult = { outcome: "won" | "lost" | "already_played" | "closed"; prize: string | null; confirmationPending?: boolean };

export function parseContestInput(value: Record<string, unknown>): ContestInput | null {
  const attemptId = parseTrimmedString(value.attemptId);
  const firstName = parseTrimmedString(value.firstName);
  const lastName = parseTrimmedString(value.lastName);
  const phone = parseTrimmedString(value.phone);
  const email = parseTrimmedString(value.email).toLowerCase();
  const participantKind = value.participantKind;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(attemptId)
    || !isNonEmptyWithinLength(firstName, 120)
    || !isNonEmptyWithinLength(lastName, 120)
    || !isNonEmptyWithinLength(phone, 30) || !/^[+0-9().\s-]{6,30}$/.test(phone)
    || !isNonEmptyWithinLength(email, 160) || !isValidEmail(email)
    || !["adult", "teen", "guardian"].includes(String(participantKind))
    || value.rulesAccepted !== true) return null;
  return { attemptId, firstName, lastName, phone, email, participantKind: participantKind as ContestInput["participantKind"] };
}

export async function sendContestWinnerMail(input: Pick<ContestInput, "firstName" | "lastName" | "email">, prize: string, voucherCode: string): Promise<void> {
  const mail = buildChristmasVoucherEmail({ firstName: input.firstName, lastName: input.lastName, prize, voucherCode });
  await sendMail({
    to: input.email,
    toName: `${input.firstName} ${input.lastName}`,
    ...mail,
  });
}

export async function playChristmasContest(input: ContestInput): Promise<ContestResult> {
  const db = createSupabaseAdminClient();
  const { data, error } = await db.rpc("play_christmas_contest_2026", {
    p_id: input.attemptId,
    p_first_name: input.firstName,
    p_last_name: input.lastName,
    p_phone: input.phone,
    p_email: input.email,
    p_participant_kind: input.participantKind,
  });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || !["won", "lost", "already_played", "closed"].includes(row.outcome)) throw new Error("Invalid contest result");

  if (row.outcome !== "won") return { outcome: row.outcome, prize: null };
  if (typeof row.prize_label !== "string") throw new Error("Invalid contest prize");
  const { data: entry, error: entryError } = await db.from("christmas_contest_2026_entries")
    .select("voucher_code,voucher_sent_at").eq("id", input.attemptId).single();
  const voucherCode = normalizeChristmasVoucherCode(entry?.voucher_code);
  if (entryError || !voucherCode) throw new Error("Invalid contest voucher");
  if (!row.is_new) return { outcome: "won", prize: row.prize_label, confirmationPending: !entry.voucher_sent_at };

  try {
    await sendContestWinnerMail(input, row.prize_label, voucherCode);
    const { error: updateError } = await db.from("christmas_contest_2026_entries")
      .update({ confirmation_sent_at: new Date().toISOString(), voucher_sent_at: new Date().toISOString() }).eq("id", input.attemptId);
    if (updateError) throw updateError;
    return { outcome: "won", prize: row.prize_label };
  } catch {
    // The award is already committed. Keep it visible to staff for manual follow-up.
    return { outcome: "won", prize: row.prize_label, confirmationPending: true };
  }
}
