export const STATUS_META = {
  reported: { label: "Pending", cls: "bg-orange-100 text-orange-700", dot: "bg-warning-500" },
  assigned: { label: "Assigned", cls: "bg-indigo-100 text-indigo-700", dot: "bg-indigo-500" },
  in_progress: { label: "In Progress", cls: "bg-blue-100 text-blue-700", dot: "bg-brand-500" },
  resolved: { label: "Resolved", cls: "bg-green-100 text-green-700", dot: "bg-success-500" },
};

export const PRIORITY_CLS = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-slate-100 text-slate-600",
};

export const CATEGORY_LABEL = {
  pothole: "Pothole",
  streetlight: "Streetlight",
  garbage: "Garbage",
};

export const TABS = [
  { key: "all", label: "All", match: () => true },
  {
    key: "pending",
    label: "Pending",
    match: (i) => i.status === "reported" || i.status === "assigned",
  },
  { key: "progress", label: "In Progress", match: (i) => i.status === "in_progress" },
  { key: "resolved", label: "Resolved", match: (i) => i.status === "resolved" },
];

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const formatDateTime = (d) =>
  new Date(d).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });