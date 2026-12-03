import type { ServiceSlug } from "@/lib/site";
import type { Faq } from "@/components/home/faq";

/**
 * Long-form content for /services/[slug].
 * PLACEHOLDER copy: describes standard practice; Premier Oracle should review before launch.
 */
export type ServicePage = {
  metaDescription: string;
  lead: string;
  included: { title: string; body: string }[];
  steps: { name: string; detail: string }[];
  documents?: string[];
  faqs: Faq[];
  /** Which tariff rows to show, by item id */
  tariffItems?: string[];
  ratesTab?: string;
};

export const SERVICE_PAGES: Record<ServiceSlug, ServicePage> = {
  "freight-forwarding": {
    metaDescription:
      "Freight forwarding from China, the Gulf, India, Turkey and Europe to Kigali: carrier booking, consolidation, documents and delivery.",
    lead: "One booking covers the carrier, the paperwork, the border and the last kilometre.",
    included: [
      { title: "Carrier booking", body: "Sea, air or road, booked to fit your deadline." },
      { title: "Supplier coordination", body: "Pick-up dates and packing agreed with your supplier." },
      { title: "Consolidation", body: "Several suppliers, one container, one set of documents." },
      { title: "Shipping documents", body: "Checked before departure, not at customs." },
      { title: "Cargo insurance", body: "Marine cargo cover for the full journey, on request." },
      { title: "Milestone updates", body: "Departure, port, border and customs." },
    ],
    steps: [
      { name: "Quote", detail: "Tell us the supplier, goods and deadline." },
      { name: "Booking", detail: "We book space and confirm the pick-up date." },
      { name: "Departure", detail: "Cargo leaves origin with checked documents." },
      { name: "Arrival", detail: "Port handling at Dar es Salaam or Mombasa." },
      { name: "Kigali", detail: "Border, customs and delivery to your door." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading or air waybill", "Certificate of origin, where it reduces duty", "Permits for regulated goods"],
    faqs: [
      { q: "Can you collect from my supplier in China?", a: "Yes. We arrange pick-up from the supplier's factory or warehouse and deliver to the port or airport of loading." },
      { q: "What is consolidation?", a: "When you buy from several suppliers, we collect their goods into one container. You pay one freight bill and clear one set of documents in Kigali." },
      { q: "Do you handle Incoterms like FOB and EXW?", a: "Yes. Tell us the terms on your purchase order and we'll cover the parts of the journey you are responsible for." },
    ],
    ratesTab: "sea-fcl",
  },
  "air-sea-logistics": {
    metaDescription:
      "Sea freight in full and shared containers via Dar es Salaam and Mombasa, and air cargo to Kigali International. Published indicative rates.",
    lead: "Sea through Dar es Salaam or Mombasa for cost. Air straight to Kigali for speed.",
    included: [
      { title: "Full containers (FCL)", body: "20' and 40' HQ from Asia, the Gulf, India and Europe." },
      { title: "Shared containers (LCL)", body: "Pay only for the space you use." },
      { title: "Air cargo", body: "Major hubs to Kigali (KGL)." },
      { title: "Port handling", body: "Discharge, port charges and transit documents." },
      { title: "Onward trucking", body: "To Kigali on either corridor." },
      { title: "Special cargo", body: "Out-of-gauge, heavy or chilled, quoted case by case." },
    ],
    steps: [
      { name: "Choose the mode", detail: "Sea for cost, air for speed. We help you weigh it up." },
      { name: "Book space", detail: "We confirm the vessel or flight and cut-off dates." },
      { name: "In transit", detail: "We track the vessel or flight and keep you updated." },
      { name: "Arrival", detail: "Port or airport handling and transit documents." },
      { name: "Delivery", detail: "Customs clearance and delivery in Rwanda." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading (sea) or air waybill (air)", "Dangerous goods declaration, if applicable"],
    faqs: [
      { q: "When is air freight worth it?", a: "For urgent, valuable or light goods. Air is several times dearer per kilo, but arrives in days rather than weeks and saves on storage and interest." },
      { q: "What is a CBM?", a: "A cubic metre: length × width × height of your packages in metres. Shared containers are priced per CBM, with 1 tonne counted as 1 CBM." },
      { q: "Which port is better, Dar es Salaam or Mombasa?", a: "It depends on your port of loading, the shipping line and current congestion. Dar es Salaam is closer to Kigali by road; Mombasa often has more sailings. We'll recommend one with your quote." },
    ],
    ratesTab: "sea-lcl",
  },
  "ground-transport": {
    metaDescription:
      "Trucking from Dar es Salaam and Mombasa to Kigali, regional runs to Goma, Kampala and Bujumbura, and door-to-door delivery across Rwanda.",
    lead: "Trucks from the coast, regional runs, and delivery anywhere in Rwanda.",
    included: [
      { title: "Port to Kigali", body: "From Dar es Salaam via Rusumo, or Mombasa via Gatuna." },
      { title: "Regional runs", body: "Goma, Kampala, Bujumbura and transit through Rwanda." },
      { title: "Full or shared trucks", body: "A whole truck, or pay per CBM." },
      { title: "Door-to-door delivery", body: "Warehouse, shop or site, in Kigali or up-country." },
      { title: "Off-loading help", body: "Labour at your premises when you need it." },
      { title: "Border paperwork", body: "Transit documents handled with the clearance." },
    ],
    steps: [
      { name: "Book", detail: "Tell us the pick-up point, cargo and date." },
      { name: "Load", detail: "The truck collects at port, depot or warehouse." },
      { name: "Border", detail: "We handle transit documents at the crossing." },
      { name: "Deliver", detail: "Delivered and signed for at your address." },
    ],
    faqs: [
      { q: "How long does trucking from Dar es Salaam take?", a: "Usually three to five days to Kigali, depending on the border and road conditions." },
      { q: "Can you deliver to a construction site?", a: "Yes. Tell us the location and access conditions, and whether you need off-loading help." },
      { q: "Do you move cargo to the DRC?", a: "Yes, we run regional trucks to Goma via Gisenyi and handle transit documents through Rwanda." },
    ],
    tariffItems: ["a-offload-kigali", "a-offload-outside", "a-handover-road"],
    ratesTab: "road",
  },
  "warehousing-distribution": {
    metaDescription:
      "Bonded and local warehousing in Rwanda with partial releases and distribution, so you pay duties only when you sell.",
    lead: "Store under bond and pay duties only when you release your goods.",
    included: [
      { title: "Bonded storage", body: "Duties deferred under WH7." },
      { title: "Partial releases", body: "Release what you need, pay duty on that only." },
      { title: "Receiving and inspection", body: "Counted and checked on arrival." },
      { title: "Stock records", body: "Regular reports on what is in store." },
      { title: "Pick, pack and deliver", body: "Orders prepared and delivered across Rwanda." },
      { title: "Transit storage", body: "Short stays for cargo moving on." },
    ],
    steps: [
      { name: "Arrive", detail: "Cargo is received and entered under WH7 or locally." },
      { name: "Store", detail: "Goods are counted, recorded and stored." },
      { name: "Release", detail: "You ask for a release; we lodge the declaration." },
      { name: "Deliver", detail: "We deliver to you or your customers." },
    ],
    faqs: [
      { q: "What is a bonded warehouse?", a: "A warehouse approved by customs where imported goods can be stored before duties are paid. Duties fall due when goods are released for use in Rwanda." },
      { q: "Can I release only part of my goods?", a: "Yes. A partial declaration releases the quantity you need; the rest stays in bond." },
      { q: "How are storage charges calculated?", a: "Storage is priced by space and time. Tell us the volume and how long you expect to store, and we'll quote it." },
    ],
    tariffItems: ["b-im4-wh7-t1", "c-partial-simplified"],
    ratesTab: "customs",
  },
  "customs-clearing": {
    metaDescription:
      "Customs clearing in Rwanda at the published RWAFFA 2026 agent fees: IM4, T1, WH7, IM5 and export declarations, classification and release.",
    lead: "Declaration, classification and release, at published RWAFFA 2026 fees.",
    included: [
      { title: "Declarations", body: "IM4, T1, WH7, IM5, export and re-export." },
      { title: "Tariff classification", body: "The right code, so the right duty applies." },
      { title: "Valuation", body: "Customs value from invoice, freight and insurance." },
      { title: "Permits and exemptions", body: "Permits for regulated goods, exemptions where they apply." },
      { title: "Duty estimate", body: "Duties and taxes estimated before arrival." },
      { title: "Release and handover", body: "Release collected, goods handed over or delivered." },
    ],
    steps: [
      { name: "Documents", detail: "You send the invoice, packing list and bill of lading." },
      { name: "Classification", detail: "We classify the goods and estimate duties." },
      { name: "Declaration", detail: "We lodge the declaration with customs." },
      { name: "Payment", detail: "You pay duties and taxes to the RRA." },
      { name: "Release", detail: "Goods are released and delivered." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading or air waybill", "Certificate of origin, for EAC or COMESA preferences", "Import permit or certificate for regulated goods"],
    faqs: [
      { q: "How much does clearing cost?", a: "Our agent fee depends on your cargo's category and declaration type, from the RWAFFA 2026 tariff, plus 18% VAT. Use the fee checker or the estimator for your exact case." },
      { q: "Are duties included in your fee?", a: "No. Duties and taxes are paid to the Rwanda Revenue Authority. We estimate them for you before your goods arrive." },
      { q: "How long does clearance take?", a: "Usually one to two working days once documents are complete and duties are paid. Inspections or missing permits can add time." },
    ],
    tariffItems: ["a-basic-goods", "b-im4-wh7-t1", "b-export-vehicle-im5", "b-transit", "c-groupage-bulk"],
    ratesTab: "customs",
  },
};
