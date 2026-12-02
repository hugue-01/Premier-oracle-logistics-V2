import { ClipboardCheck, Plane, Ship, Truck, Warehouse, type LucideProps } from "lucide-react";

const icons = { Ship, Plane, Truck, Warehouse, ClipboardCheck };

export function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Ship;
  return <Icon strokeWidth={1.75} {...props} />;
}
