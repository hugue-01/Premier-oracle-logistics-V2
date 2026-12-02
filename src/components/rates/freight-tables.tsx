import Link from "next/link";
import { AIR, FREIGHT_META, PORTS, ROAD, SEA_FCL, SEA_LCL, airportLabel, days, portLabel } from "@/data/freight-rates";
import { Table, Td, Th } from "@/components/ui/table";
import { money } from "@/lib/format";

const usd = (n: number | null) => (n === null ? <span className="font-normal text-muted">On request</span> : money(n, "USD"));
const portCell = (code: string) => (
  <>
    <span className="font-semibold text-navy-800">{portLabel(code)}</span>
    <span className="block text-small text-muted">
      {PORTS[code]?.country}, {code}
    </span>
  </>
);

function QuoteLink({ href }: { href: string }) {
  return (
    <Link href={href} className="text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
      Estimate
    </Link>
  );
}

export function SeaFclTable() {
  return (
    <Table caption="Full container sea freight rates">
      <thead>
        <tr>
          <Th>From</Th>
          <Th>To</Th>
          <Th numeric>20&apos; container</Th>
          <Th numeric>40&apos; high cube</Th>
          <Th>At sea</Th>
          <Th>
            <span className="sr-only">Action</span>
          </Th>
        </tr>
      </thead>
      <tbody>
        {SEA_FCL.map((r) => (
          <tr key={r.id}>
            <Td>{portCell(r.pol)}</Td>
            <Td>{portCell(r.pod)}</Td>
            <Td numeric>{usd(r.gp20)}</Td>
            <Td numeric>{usd(r.hq40)}</Td>
            <Td className="tnum whitespace-nowrap text-muted">{days(r.transitDays)}</Td>
            <Td className="text-right">
              <QuoteLink href={`/quote?mode=sea-fcl&lane=${r.id}`} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export function SeaLclTable() {
  return (
    <Table caption="Shared container sea freight rates">
      <thead>
        <tr>
          <Th>From</Th>
          <Th>To</Th>
          <Th numeric>Per CBM</Th>
          <Th numeric>Minimum</Th>
          <Th>At sea</Th>
          <Th>
            <span className="sr-only">Action</span>
          </Th>
        </tr>
      </thead>
      <tbody>
        {SEA_LCL.map((r) => (
          <tr key={r.id}>
            <Td>{portCell(r.pol)}</Td>
            <Td>{portCell(r.pod)}</Td>
            <Td numeric>{money(r.perCbm, "USD")}</Td>
            <Td numeric className="font-normal text-muted">
              {r.minCbm} CBM
            </Td>
            <Td className="tnum whitespace-nowrap text-muted">{days(r.transitDays)}</Td>
            <Td className="text-right">
              <QuoteLink href={`/quote?mode=sea-lcl&lane=${r.id}`} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export function AirTable() {
  return (
    <Table caption="Air freight rates to Kigali">
      <thead>
        <tr>
          <Th>From</Th>
          <Th>To</Th>
          <Th numeric>Per kg</Th>
          <Th numeric>Minimum charge</Th>
          <Th>Transit</Th>
          <Th>
            <span className="sr-only">Action</span>
          </Th>
        </tr>
      </thead>
      <tbody>
        {AIR.map((r) => (
          <tr key={r.id}>
            <Td className="font-semibold text-navy-800">{airportLabel(r.origin)}</Td>
            <Td className="text-navy-800">{airportLabel(r.destination)}</Td>
            <Td numeric>{money(r.perKg, "USD")}</Td>
            <Td numeric className="font-normal text-muted">
              {money(r.minCharge, "USD")}
            </Td>
            <Td className="tnum whitespace-nowrap text-muted">{days(r.transitDays)}</Td>
            <Td className="text-right">
              <QuoteLink href={`/quote?mode=air&lane=${r.id}`} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export function RoadTable() {
  return (
    <Table caption="Road freight rates">
      <thead>
        <tr>
          <Th>Route</Th>
          <Th>Border</Th>
          <Th numeric>20&apos; truck</Th>
          <Th numeric>40&apos; truck</Th>
          <Th numeric>Shared, per CBM</Th>
          <Th>Transit</Th>
          <Th>
            <span className="sr-only">Action</span>
          </Th>
        </tr>
      </thead>
      <tbody>
        {ROAD.map((r) => (
          <tr key={r.id}>
            <Td className="font-semibold text-navy-800">
              {r.from} to {r.to}
            </Td>
            <Td className="text-muted">{r.via}</Td>
            <Td numeric>{usd(r.ft20)}</Td>
            <Td numeric>{usd(r.ft40)}</Td>
            <Td numeric>{usd(r.perCbm)}</Td>
            <Td className="tnum whitespace-nowrap text-muted">{days(r.transitDays)}</Td>
            <Td className="text-right">
              <QuoteLink href={`/quote?mode=road&lane=${r.id}`} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export function FreightFootnote() {
  return <p className="mt-6 max-w-[68ch] text-small leading-relaxed text-muted">{FREIGHT_META.footnote}</p>;
}
