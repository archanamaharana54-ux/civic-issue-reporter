import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getIssue } from "../api/issues";
import IssueImage from "../components/IssueImage";
import StatusBadge from "../components/StatusBadge";
import {
  CATEGORY_LABEL,
  PRIORITY_CLS,
  STATUS_META,
  formatDateTime,
} from "../utils/issueUi";

function Row({ label, children }) {
  return (
    <div className="flex gap-3 text-sm">
      <div className="w-32 shrink-0 text-slate-500">{label}</div>
      <div className="font-medium text-navy-900">{children}</div>
    </div>
  );
}

export default function ComplaintDetails() {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getIssue(id)
      .then((data) => {
        if (!cancelled) setIssue(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err.response?.data?.message || "Could not load this complaint."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const back = (
    <Link
      to="/complaints"
      className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:underline"
    >
      <ArrowLeft className="h-4 w-4" /> Back
    </Link>
  );

  if (error) {
    return (
      <div>
        {back}
        <div className="rounded-lg bg-red-50 px-4 py-3 text-danger-500">{error}</div>
      </div>
    );
  }
  if (!issue) {
    return <div className="text-slate-600">Loading...</div>;
  }

  const coords = issue.location?.coordinates;
  const place = [issue.address, issue.ward].filter(Boolean).join(", ");

  return (
    <div>
      {back}
      <div className="grid gap-6 rounded-card bg-white p-6 shadow-card lg:grid-cols-2">
        <IssueImage
          key={issue.imageUrl}
          src={issue.imageUrl}
          alt={issue.title}
          className="h-72 w-full rounded-xl lg:h-full lg:min-h-80"
        />

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-navy-900">
              {CATEGORY_LABEL[issue.category] || issue.category}
            </h1>
            <StatusBadge status={issue.status} />
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                PRIORITY_CLS[issue.priority] || ""
              }`}
            >
              {issue.priority} priority
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            <Row label="Report ID">#{issue.reportId}</Row>
            <Row label="Location">{place || "Not provided"}</Row>
            {coords && (
              <Row label="Coordinates">
                {coords[1].toFixed(4)}, {coords[0].toFixed(4)}
              </Row>
            )}
            <Row label="Reported On">{formatDateTime(issue.createdAt)}</Row>
            <Row label="Reports">
              {issue.reportCount} {issue.reportCount === 1 ? "citizen" : "citizens"}
            </Row>
            {issue.assignedTo?.name && (
              <Row label="Assigned to">{issue.assignedTo.name}</Row>
            )}
            {issue.dueAt && issue.status !== "resolved" && (
              <Row label="Expected by">{formatDateTime(issue.dueAt)}</Row>
            )}
            {issue.description && <Row label="Details">{issue.description}</Row>}
          </div>

          <h2 className="mt-8 font-semibold text-navy-900">Timeline</h2>
          <ol className="mt-4 space-y-5 border-l-2 border-slate-200 pl-6">
            {issue.statusHistory.map((h, i) => (
              <li key={i} className="relative">
                <span
                  className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${
                    STATUS_META[h.status]?.dot || "bg-slate-400"
                  }`}
                />
                <div className="flex items-start justify-between gap-4 text-sm">
                  <span className="font-medium text-navy-900">
                    {h.note || STATUS_META[h.status]?.label || h.status}
                  </span>
                  <span className="shrink-0 text-slate-500">
                    {formatDateTime(h.changedAt)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
