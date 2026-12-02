import assert from "node:assert/strict";
import test from "node:test";
import { getPublicPricingSections } from "./public-pricing";

for (const [year, instant, grandParcours, membership] of [
  [2026, "2026-12-30T22:59:59.999Z", "59 €", "744 €*"],
  [2027, "2026-12-30T23:00:00.000Z", "49 €", "749 €*"],
] as const) {
  test(`the ${year} public price list shows representative green fees and memberships`, () => {
    const sections = getPublicPricingSections(new Date(instant));
    const byId = (id: string) => sections.find((section) => section.id === id)!;
    assert.deepEqual(byId("grand-parcours").rows.map((row) => row.values), [[grandParcours]]);
    assert.deepEqual(byId("abonnements").rows.map((row) => row.values), [[membership]]);
    assert.equal(byId("abonnements-semaine").rows.length, 1);
    assert.equal(byId("abonnements-temps-plein").rows.length, 1);
    assert.equal(byId("decouverte").rows.length, 2);
    assert.ok(byId("practice").rows.length > 1);
    assert.ok(byId("location").rows.length > 1);
    for (const section of sections) {
      assert.ok(section.rows.every((row) => row.values.length === section.columns.length), section.id);
    }
  });
}

test("the 2027 public price list does not expose the remaining subscription grid", () => {
  const sections = getPublicPricingSections(new Date("2027-01-01T00:00:00Z"));
  const byId = (id: string) => sections.find((section) => section.id === id)!;
  assert.deepEqual(byId("deuxieme-club").rows[0].values, ["750 €"]);
  assert.deepEqual(byId("abonnements-complementaires").rows[0].values, ["750 €"]);
  assert.deepEqual(byId("carnets-green-fees").rows[0].values, ["210 €"]);
  assert.deepEqual(byId("green-fees").rows.map((row) => row.values), [["10 €"], ["10 €"]]);
});
