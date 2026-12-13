import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type RestaurantRequestReport = {
  current: { requests: number; people: number };
  previous: { requests: number; people: number };
  since: string | null;
};

export async function recordRestaurantRequest(fingerprint: string, partySize: number): Promise<void> {
  const { error } = await createSupabaseAdminClient().from("restaurant_request_statistics")
    .upsert({ fingerprint, party_size: partySize }, { onConflict: "fingerprint", ignoreDuplicates: true });
  if (error) throw error;
}

export async function loadRestaurantRequestReport(start: string, end: string): Promise<RestaurantRequestReport> {
  const { data, error } = await createSupabaseAdminClient().rpc("restaurant_request_statistics_report", { start_day: start, end_day: end });
  if (error) throw error;
  return data as RestaurantRequestReport;
}
