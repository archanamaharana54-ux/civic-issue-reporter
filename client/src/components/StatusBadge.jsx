import { STATUS_META } from "../utils/issueUi";

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || {
    label: status,
    cls: "bg-slate-100 text-slate-600",
  };
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${meta.cls}`}>
      {meta.label}
    </span>
  );
}