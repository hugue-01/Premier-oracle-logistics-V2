export type TrackingMode = "sea" | "air" | "road";

export type Milestone = {
  key: string;
  name: string;
  location?: string;
  /** ISO date-time when it happened, or the expected date when `expected` is true */
  at?: string;
  expected?: boolean;
};

export type TrackingEvent = { at: string; text: string; location?: string };

export type Shipment = {
  id: string;
  billOfLading?: string;
  mode: TrackingMode;
  origin: string;
  destination: string;
  cargo: string;
  /** Milestones in route order */
  milestones: Milestone[];
  /** Index of the latest milestone reached */
  current: number;
  eta?: string;
  updatedAt: string;
  events: TrackingEvent[];
  /** True for sample data shown when demo tracking is enabled */
  demo?: boolean;
};

/** Swap this for a real backend (database, TMS or spreadsheet) without touching the UI. */
export interface TrackingProvider {
  find(id: string): Promise<Shipment | null>;
}
