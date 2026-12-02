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
  benefits: string[];
  faqs: Faq[];
  /** Which tariff rows to show, by item id */
  tariffItems?: string[];
  ratesTab?: string;
};

export const SERVICE_PAGES: Record<ServiceSlug, ServicePage> = {
  "freight-forwarding": {
    metaDescription:
      "Freight forwarding from China, the Gulf, India, Turkey and Europe to Kigali: carrier booking, consolidation, documents and delivery.",
    lead: "You buy from a supplier abroad; we organise everything between their warehouse and yours. One booking covers the carrier, the paperwork, the border and the last kilometre.",
    included: [
      { title: "Carrier booking", body: "We compare sea, air and road options and book space on the one that fits your deadline and budget." },
      { title: "Supplier coordination", body: "We agree pick-up dates and packing with your supplier, in English or with our partners in China." },
      { title: "Consolidation", body: "Buying from several suppliers? We gather their goods into one container and one set of documents." },
      { title: "Shipping documents", body: "We check the invoice, packing list and bill of lading before departure, so errors don't surface at customs." },
      { title: "Cargo insurance", body: "On request, we arrange marine cargo insurance for the full journey." },
      { title: "Milestone updates", body: "You get an update when the cargo departs, arrives at port, crosses the border and clears customs." },
    ],
    steps: [
      { name: "Quote", detail: "Tell us the supplier, goods and deadline." },
      { name: "Booking", detail: "We book space and confirm the pick-up date." },
      { name: "Departure", detail: "Cargo leaves origin with checked documents." },
      { name: "Arrival", detail: "Port handling at Dar es Salaam or Mombasa." },
      { name: "Kigali", detail: "Border, customs and delivery to your door." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading or air waybill", "Certificate of origin, where it reduces duty", "Permits for regulated goods"],
    benefits: [
      "One contact from supplier to door",
      "Fewer suppliers' shipments to clear separately",
      "Documents checked before they cause delays",
      "A route chosen for your deadline, not ours",
    ],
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
    lead: "Most of Rwanda's imports arrive by sea through Dar es Salaam or Mombasa and finish the journey by road. When time matters more than cost, air cargo lands directly at Kigali International.",
    included: [
      { title: "Full containers (FCL)", body: "20' and 40' high cube containers from the main ports in Asia, the Gulf, India, Turkey and Europe." },
      { title: "Shared containers (LCL)", body: "For smaller loads, pay only for the space you use, by volume or weight." },
      { title: "Air cargo", body: "From major hubs to Kigali International (KGL), charged on actual or volume weight." },
      { title: "Port handling", body: "We manage discharge, port charges and transit documents at Dar es Salaam and Mombasa." },
      { title: "Onward trucking", body: "Containers and shared cargo trucked to Kigali on the Central or Northern corridor." },
      { title: "Special cargo", body: "Out-of-gauge, heavy or temperature-sensitive cargo, quoted case by case." },
    ],
    steps: [
      { name: "Choose the mode", detail: "Sea for cost, air for speed. We help you weigh it up." },
      { name: "Book space", detail: "We confirm the vessel or flight and cut-off dates." },
      { name: "In transit", detail: "We track the vessel or flight and keep you updated." },
      { name: "Arrival", detail: "Port or airport handling and transit documents." },
      { name: "Delivery", detail: "Customs clearance and delivery in Rwanda." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading (sea) or air waybill (air)", "Dangerous goods declaration, if applicable"],
    benefits: [
      "Published indicative rates for every lane",
      "Transit times shown before you book",
      "Shared containers for loads from 1 CBM",
      "Air freight priced on actual or volume weight, whichever is greater",
    ],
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
    lead: "Every sea shipment to Rwanda finishes by road. We truck containers and loose cargo from the coast, run regional routes to neighbouring countries and deliver to your door anywhere in Rwanda.",
    included: [
      { title: "Port to Kigali", body: "Containers and loose cargo from Dar es Salaam via Rusumo, or Mombasa via Malaba and Gatuna." },
      { title: "Regional runs", body: "Kigali to Goma, Kampala and Bujumbura, and transit cargo through Rwanda." },
      { title: "Full or shared trucks", body: "Book a whole 20' or 40' truck, or pay per CBM on a shared truck." },
      { title: "Door-to-door delivery", body: "Delivery to your warehouse, shop or site, in Kigali or up-country." },
      { title: "Off-loading help", body: "Labour to off-load at your premises when you need it." },
      { title: "Border paperwork", body: "Transit documents and border formalities handled with the clearance." },
    ],
    steps: [
      { name: "Book", detail: "Tell us the pick-up point, cargo and date." },
      { name: "Load", detail: "The truck collects at port, depot or warehouse." },
      { name: "Border", detail: "We handle transit documents at the crossing." },
      { name: "Deliver", detail: "Delivered and signed for at your address." },
    ],
    benefits: [
      "Both coastal corridors covered",
      "Full trucks or shared space",
      "Delivery outside Kigali",
      "Clearance and trucking from one team",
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
    lead: "Store goods under customs bond and pay duties only when you release them, or keep stock locally and let us deliver to your customers as orders come in.",
    included: [
      { title: "Bonded storage", body: "Goods entered under a warehousing declaration (WH7) wait in bond with duties deferred." },
      { title: "Partial releases", body: "Release part of a consignment at a time with a partial declaration, paying duties only on what leaves." },
      { title: "Receiving and inspection", body: "We count and check goods on arrival and report damage or shortages." },
      { title: "Stock records", body: "Regular stock reports so you know what is in the warehouse." },
      { title: "Pick, pack and deliver", body: "We prepare orders and deliver to your customers across Rwanda." },
      { title: "Transit storage", body: "Short-term storage for cargo moving on to neighbouring countries." },
    ],
    steps: [
      { name: "Arrive", detail: "Cargo is received and entered under WH7 or locally." },
      { name: "Store", detail: "Goods are counted, recorded and stored." },
      { name: "Release", detail: "You ask for a release; we lodge the declaration." },
      { name: "Deliver", detail: "We deliver to you or your customers." },
    ],
    benefits: [
      "Pay duties when you sell, not when goods land",
      "Release stock in parts",
      "One team for storage, clearance and delivery",
      "Fees from the published RWAFFA tariff",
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
    lead: "We prepare and lodge your declaration, agree the tariff classification and value with customs, and get your goods released. Our fees are the published RWAFFA 2026 tariff, so you can check them before you book.",
    included: [
      { title: "Declarations", body: "Import (IM4), transit (T1), warehousing (WH7), temporary import (IM5), export and re-export." },
      { title: "Tariff classification", body: "We classify your goods correctly so the right duty rate applies." },
      { title: "Valuation", body: "We prepare the customs value from your invoice, freight and insurance costs." },
      { title: "Permits and exemptions", body: "We help with permits for regulated goods and the exemption procedure where it applies." },
      { title: "Duty estimate", body: "Before your goods arrive, we estimate the duties and taxes you will pay the RRA." },
      { title: "Release and handover", body: "Once duties are paid, we collect the release and hand over the goods or deliver them." },
    ],
    steps: [
      { name: "Documents", detail: "You send the invoice, packing list and bill of lading." },
      { name: "Classification", detail: "We classify the goods and estimate duties." },
      { name: "Declaration", detail: "We lodge the declaration with customs." },
      { name: "Payment", detail: "You pay duties and taxes to the RRA." },
      { name: "Release", detail: "Goods are released and delivered." },
    ],
    documents: ["Commercial invoice", "Packing list", "Bill of lading or air waybill", "Certificate of origin, for EAC or COMESA preferences", "Import permit or certificate for regulated goods"],
    benefits: [
      "Agent fees fixed by the RWAFFA tariff",
      "Duties estimated before arrival",
      "Correct classification first time",
      "Clearance and delivery from one team",
    ],
    faqs: [
      { q: "How much does clearing cost?", a: "Our agent fee depends on your cargo's category and declaration type, from the RWAFFA 2026 tariff, plus 18% VAT. Use the fee checker or the estimator for your exact case." },
      { q: "Are duties included in your fee?", a: "No. Duties and taxes are paid to the Rwanda Revenue Authority. We estimate them for you before your goods arrive." },
      { q: "How long does clearance take?", a: "Usually one to two working days once documents are complete and duties are paid. Inspections or missing permits can add time." },
    ],
    tariffItems: ["a-basic-goods", "b-im4-wh7-t1", "b-export-vehicle-im5", "b-transit", "c-groupage-bulk"],
    ratesTab: "customs",
  },
};
