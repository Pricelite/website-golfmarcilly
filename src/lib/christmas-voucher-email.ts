export function normalizeChristmasVoucherCode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim().replaceAll(/[\s-]/g, "").toUpperCase();
  return /^[0-9A-F]{12}$/.test(code) ? code : null;
}

export function formatChristmasVoucherCode(code: string): string {
  return `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}`;
}

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export function buildChristmasVoucherEmail(input: {
  firstName: string;
  lastName: string;
  prize: string;
  voucherCode: string;
}) {
  const fullName = `${input.firstName} ${input.lastName}`;
  const code = formatChristmasVoucherCode(input.voucherCode);
  const subject = "Votre bon cadeau du concours de Noël du Golf de Marcilly";
  const text = [
    `Bonjour ${input.firstName},`,
    "",
    "Félicitations ! Vous avez gagné un cadeau au Golf de Marcilly.",
    `Votre lot : ${input.prize}.`,
    `Bon nominatif : ${fullName}.`,
    `Code unique : ${code}.`,
    "",
    "Présentez ce courriel et votre code à l’accueil du Golf de Marcilly.",
    "Le bon est utilisable une seule fois et valable jusqu’au 31 décembre 2027.",
    "",
    "À bientôt au Golf de Marcilly !",
  ].join("\n");
  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#f5f2e9;font-family:Arial,Helvetica,sans-serif;color:#173f35">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Votre bon cadeau et votre code unique pour retirer votre lot au Golf de Marcilly.</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:620px;margin:0 auto;border-collapse:separate;border-spacing:0;background:#ffffff;border:1px solid #e1e9df;border-radius:20px;overflow:hidden">
    <tr><td style="padding:34px 36px;background:#073c32;color:#ffffff">
      <p style="margin:0;color:#dceab7;font-size:13px;font-weight:700;letter-spacing:3px">GOLF DE MARCILLY</p>
      <p style="margin:8px 0 32px;font-family:Georgia,serif;font-size:17px">Orléans · Loiret</p>
      <p style="margin:0 0 10px;color:#dceab7;font-size:12px;font-weight:700;letter-spacing:3px">CONCOURS DE NOËL 2026</p>
      <h1 style="margin:0;font-family:Georgia,serif;font-size:32px;font-weight:400;line-height:1.2">Votre cadeau vous attend !</h1>
    </td></tr>
    <tr><td style="padding:34px 36px 38px">
      <p style="margin:0 0 18px;font-size:16px">Bonjour ${escapeHtml(input.firstName)},</p>
      <p style="margin:0 0 28px;color:#3d564d;font-size:16px;line-height:1.6">Félicitations ! Vous avez gagné un cadeau au Golf de Marcilly.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-radius:16px;background:#e9f4ed"><tr><td style="padding:26px 24px">
        <p style="margin:0 0 14px;color:#286a50;font-size:12px;font-weight:700;letter-spacing:2px">VOTRE LOT</p>
        <p style="margin:0 0 14px;color:#063b30;font-family:Georgia,serif;font-size:29px;line-height:1.25">${escapeHtml(input.prize)}</p>
        <p style="margin:0;color:#47685a;font-size:14px">Bon nominatif : ${escapeHtml(fullName)}</p>
      </td></tr></table>
      <p style="margin:34px 0 12px;font-size:12px;font-weight:700;letter-spacing:2px">CODE UNIQUE À PRÉSENTER À L’ACCUEIL</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border:1px solid #d5ded2;border-radius:12px;background:#f7f4e9"><tr><td style="padding:22px 18px;color:#073c32;font-size:25px;font-weight:700;letter-spacing:3px;word-break:break-word">${code}</td></tr></table>
      <p style="margin:30px 0 10px;font-size:15px;font-weight:700">Valable jusqu’au 31 décembre 2027</p>
      <p style="margin:0;color:#3d564d;font-size:15px;line-height:1.7">Présentez ce courriel et votre code à l’accueil du golf.<br>Le bon est utilisable une seule fois.</p>
      <p style="margin:28px 0 0;padding-top:24px;border-top:1px solid #dce5da;color:#073c32;font-family:Georgia,serif;font-size:20px">À bientôt au Golf de Marcilly !</p>
    </td></tr>
  </table>
</body></html>`;
  return { subject, text, html };
}
