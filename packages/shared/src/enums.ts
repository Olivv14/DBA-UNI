export const REPAIR_STATUSES = [
  "RECEIVED",
  "DIAGNOSING",
  "WAITING_PARTS",
  "REPAIRING",
  "TESTING",
  "READY",
  "DELIVERED",
] as const;

export const REPAIR_STATUS_LABELS: Record<string, string> = {
  RECEIVED: "Received",
  DIAGNOSING: "Diagnosis",
  WAITING_PARTS: "Parts",
  REPAIRING: "Repairing",
  TESTING: "QA",
  READY: "Ready",
  DELIVERED: "Delivered",
};

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/inventory", label: "Inventory", icon: "inventory_2" },
  { href: "/sales", label: "Sales", icon: "point_of_sale" },
  { href: "/repairs", label: "Repairs", icon: "build" },
  { href: "/suppliers", label: "Suppliers", icon: "group" },
  { href: "/employees", label: "Employees", icon: "badge" },
  { href: "/financials", label: "Financials", icon: "account_balance" },
] as const;
