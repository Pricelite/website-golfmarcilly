import assert from "node:assert/strict";
import test from "node:test";

import { christmasWinnersCsv } from "./christmas-winners-csv";

test("exports the complete winner details as an Excel-friendly CSV", () => {
  const csv = christmasWinnersCsv([{
    played_at: "2026-12-24T11:00:00Z",
    first_name: "Élodie",
    last_name: 'Du"pont',
    prize_slot: 1,
    phone: "0612345678",
    email: "elodie@example.fr",
    voucher_code: "ABCD1234EF56",
    voucher_sent_at: null,
    redeemed_at: "2026-12-27T14:30:00Z",
  }], new Map([[1, "Cours de golf"]]));

  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"Date du gain";"Prénom";"Nom";"Lot"/);
  assert.match(csv, /"24\/12\/2026 12:00";"Élodie";"Du""pont";"Cours de golf"/);
  assert.match(csv, /"ABCD1234EF56";"";"27\/12\/2026 15:30"\r\n$/);
});

test("neutralizes spreadsheet formulas in winner data and prize labels", () => {
  const csv = christmasWinnersCsv([{
    played_at: "2026-12-24T11:00:00Z",
    first_name: "=SUM(1,2)",
    last_name: "@danger",
    prize_slot: 1,
    phone: "+33123456789",
    email: "person@example.fr",
    voucher_code: null,
    voucher_sent_at: null,
    redeemed_at: null,
  }], new Map([[1, "-danger"]]));

  assert.match(csv, /"'=SUM\(1,2\)";"'@danger";"'-danger";"'\+33123456789"/);
});
