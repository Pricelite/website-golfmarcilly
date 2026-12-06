import assert from "node:assert/strict";
import test from "node:test";

import { buildChristmasVoucherEmail, formatChristmasVoucherCode, normalizeChristmasVoucherCode } from "./christmas-voucher-email";

test("le code saisi à l’accueil accepte les tirets et espaces, puis rejette les valeurs invalides", () => {
  assert.equal(normalizeChristmasVoucherCode(" a1b2-c3d4-e5f6 "), "A1B2C3D4E5F6");
  assert.equal(normalizeChristmasVoucherCode("a1b2 c3d4 e5f6"), "A1B2C3D4E5F6");
  assert.equal(normalizeChristmasVoucherCode("A1B2-C3D4-E5F"), null);
  assert.equal(normalizeChristmasVoucherCode("A1B2-C3D4-E5G6"), null);
  assert.equal(formatChristmasVoucherCode("A1B2C3D4E5F6"), "A1B2-C3D4-E5F6");
});

test("le bon comporte le même code dans les deux versions sans injecter de HTML du formulaire", () => {
  const mail = buildChristmasVoucherEmail({
    firstName: "Camille <script>",
    lastName: "Martin",
    prize: "Un parcours découverte & cadeau",
    voucherCode: "A1B2C3D4E5F6",
  });
  assert.match(mail.text, /A1B2-C3D4-E5F6/);
  assert.match(mail.html, /A1B2-C3D4-E5F6/);
  assert.match(mail.html, /Camille &lt;script&gt;/);
  assert.match(mail.html, /découverte &amp; cadeau/);
  assert.doesNotMatch(mail.html, /<script>/);
  assert.match(mail.text, /utilisable une seule fois/);
});
