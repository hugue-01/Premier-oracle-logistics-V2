import "server-only";
import { demoProvider } from "./demo";
import type { Shipment, TrackingProvider } from "./types";

export * from "./types";
export { parseIds, MAX_IDS } from "./ids";

export const demoEnabled = () => process.env.NODE_ENV !== "production" || process.env.TRACKING_DEMO === "1";

/** No backend yet: every lookup is "not found" in production unless demo mode is on. */
const noBackend: TrackingProvider = { find: async () => null };

function provider(): TrackingProvider {
  // PLACEHOLDER: plug the real tracking source in here (e.g. a database or the TMS API).
  return demoEnabled() ? demoProvider : noBackend;
}

export async function lookup(ids: string[]): Promise<{ id: string; shipment: Shipment | null }[]> {
  const p = provider();
  return Promise.all(ids.map(async (id) => ({ id, shipment: await p.find(id) })));
}
