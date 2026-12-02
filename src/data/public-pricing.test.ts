import assert from "node:assert/strict";
import test from "node:test";
import { getPublicCoursePricing, getPublicPricingSections } from "./public-pricing";

for (const [year, instant, subscription, kaleka, grandParcours] of [
  [2026, "2026-12-30T22:59:59.999Z", "384 €", "18 €", "39 €"],
  [2027, "2026-12-30T23:00:00.000Z", "215 €", "15 €", "18 €"],
] as const) {
  test(`the ${year} public prices show the lowest eligible starting price`, () => {
    const now = new Date(instant);
    const sections = getPublicPricingSections(now);
    const byId = (id: string) => sections.find((section) => section.id === id)!;
    assert.deepEqual(byId("green-fees").rows, [{ label: "À partir de", values: ["10 €"] }]);
    assert.deepEqual(byId("abonnements").rows, [{ label: "À partir de", values: [subscription] }]);
    assert.equal(sections.filter((section) => section.id === "green-fees").length, 1);
    assert.equal(sections.filter((section) => section.id === "abonnements").length, 1);
    assert.equal(byId("grand-parcours"), undefined);
    assert.equal(byId("abonnements-semaine"), undefined);
    assert.equal(byId("decouverte").rows.length, 2);
    assert.ok(byId("practice").rows.length > 1);
    assert.ok(byId("location").rows.length > 1);

    const courses = getPublicCoursePricing(now);
    assert.deepEqual(courses["parcours-decouverte-9-trous"]?.rows[0].values, ["10 €"]);
    assert.deepEqual(courses.footgolf?.rows[0].values, ["10 €"]);
    assert.deepEqual(courses["pitch-putt-kaleka-18-trous"]?.rows[0].values, [kaleka]);
    assert.deepEqual(courses["parcours-competitions-18-trous"]?.rows[0].values, [grandParcours]);
  });
}
