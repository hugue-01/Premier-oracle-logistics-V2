const rwf = new Intl.NumberFormat("en-RW", { maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usdWhole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function money(amount: number, currency: "RWF" | "USD", opts: { whole?: boolean } = {}) {
  if (currency === "RWF") return `${rwf.format(amount)} RWF`;
  return `USD ${(opts.whole || Number.isInteger(amount) ? usdWhole : usd).format(amount)}`;
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
