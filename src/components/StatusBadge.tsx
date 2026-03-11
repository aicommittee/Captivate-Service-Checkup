import type { SystemStatus } from "@/lib/mock-data";

const CONFIG: Record<SystemStatus, { label: string; bg: string; text: string; icon: string }> = {
  pass: { label: "PASS", bg: "bg-cap-green", text: "text-white", icon: "check" },
  caution: { label: "CAUTION", bg: "bg-gold", text: "text-navy", icon: "alert" },
  fail: { label: "FAIL", bg: "bg-cap-red", text: "text-white", icon: "x" },
};

export function StatusBadge({ status, compact = false }: { status: SystemStatus; compact?: boolean }) {
  const c = CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1 ${c.bg} ${c.text} font-semibold rounded ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
      }`}
    >
      {c.label}
    </span>
  );
}

export function StatusDot({ status }: { status: SystemStatus }) {
  const colors: Record<SystemStatus, string> = {
    pass: "bg-cap-green",
    caution: "bg-gold",
    fail: "bg-cap-red",
  };
  return <span className={`inline-block w-2.5 h-2.5 rounded-full ${colors[status]}`} />;
}
