const noticeStart = Date.parse("2026-12-24T00:00:00+01:00");
const restaurantReopens = Date.parse("2027-01-06T12:00:00+01:00");

export function isRestaurantHolidayNoticeVisible(now: number): boolean {
  return now >= noticeStart && now < restaurantReopens;
}
