export type ChristmasWinnerCsvRow = {
  played_at: string;
  first_name: string;
  last_name: string;
  prize_slot: number;
  phone: string;
  email: string;
  voucher_code: string | null;
  voucher_sent_at: string | null;
  redeemed_at: string | null;
};

const parisDate = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Europe/Paris",
});

function csvCell(value: string): string {
  // Spreadsheet programs may evaluate formulas even when a CSV field is quoted.
  const safe = /^\s*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

function csvDate(value: string | null): string {
  return value ? parisDate.format(new Date(value)) : "";
}

export function christmasWinnersCsv(rows: ChristmasWinnerCsvRow[], prizes: Map<number, string>): string {
  const header = ["Date du gain", "Prénom", "Nom", "Lot", "Téléphone", "Adresse e-mail", "Code du bon", "Bon envoyé le", "Lot retiré le"];
  const lines = rows.map(row => [
    csvDate(row.played_at),
    row.first_name,
    row.last_name,
    prizes.get(row.prize_slot) ?? "Lot inconnu",
    row.phone,
    row.email,
    row.voucher_code ?? "",
    csvDate(row.voucher_sent_at),
    csvDate(row.redeemed_at),
  ].map(csvCell).join(";"));
  return `\uFEFF${[header.map(csvCell).join(";"), ...lines].join("\r\n")}\r\n`;
}
