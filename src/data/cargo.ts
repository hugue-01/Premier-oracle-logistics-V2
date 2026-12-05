import { fee } from "@/data/key-fees";

/** Kinds of cargo customers bring, with the clearing fee where one is fixed. */
export const CARGO = [
  { name: "Food, drink and fertilizer", note: `Clearing from ${fee("a-basic-goods")}` },
  { name: "Construction materials", note: "Cement, metals and bitumen at the same low fee" },
  { name: "Vehicles and motorcycles", note: `Motorcycles from ${fee("e-moto-container")} each` },
  { name: "Horticulture and flower exports", note: "Air cargo with reduced clearing fees" },
  { name: "Retail, electronics and general goods", note: "Full and shared containers from Asia and the Gulf" },
  { name: "NGOs and project cargo", note: "Temporary imports, abnormal and special cargo" },
];
