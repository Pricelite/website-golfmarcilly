import assert from "node:assert/strict";
import test from "node:test";

import { isRestaurantHolidayNoticeVisible } from "./holiday-notice";

test("holiday restaurant notice stays visible until reopening at noon in Paris", () => {
  const firstDay = Date.parse("2026-12-24T00:00:00+01:00");
  const reopening = Date.parse("2027-01-06T12:00:00+01:00");

  assert.equal(isRestaurantHolidayNoticeVisible(firstDay - 1), false);
  assert.equal(isRestaurantHolidayNoticeVisible(firstDay), true);
  assert.equal(isRestaurantHolidayNoticeVisible(Date.parse("2026-12-24T15:00:00+01:00")), true);
  assert.equal(isRestaurantHolidayNoticeVisible(reopening - 1), true);
  assert.equal(isRestaurantHolidayNoticeVisible(reopening), false);
});
