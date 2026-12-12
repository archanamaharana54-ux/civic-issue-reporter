import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyIssues } from "../api/issues";
import IssueImage from "../components/IssueImage";
import StatusBadge from "../components/StatusBadge";
import { CATEGORY_LABEL, TABS, formatDate } from "../utils/issueUi";

export default function MyComplaints() {
  const [issues, setIssues] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("all");

  useEffect(() => {
    let cancelled = false;

    getMyIssues()
      .then((data) => {
        if (!cancelled) setIssues(data.issues);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load your complaints. Please try again.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 px-4 py-3 text-danger-500">{error}</div>
    );
  }
  if (!issues) {
    return <div className="text-slate-600">Loading...</div>;
  }

  const activeTab = TABS.find((t) => t.key === tab);
  const visible = issues.filter(activeTab.match);

  return (
    <div className="rounded-card bg-white p-6 shadow-card">
      <h1 className="text-xl font-bold text-navy-900">My Complaints</h1>

      <div className="mt-5 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const count = issues.filter(t.match).length;
          const active = t.key === tab;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                active
                  ? "border-brand-500 bg-blue-50 text-brand-500"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t.label} ({count})
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="py-12 text-center text-slate-500">
          <p>No complaints here yet.</p>
          <Link
            to="/report"
            className="mt-4 inline-block rounded-lg bg-brand-500 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
          >
            Report an Issue
          </Link>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {visible.map((issue) => (
            <li key={issue._id}>
              <Link
                to={`/complaints/${issue._id}`}
                className="flex items-center gap-4 rounded-lg px-2 py-4 hover:bg-slate-50"
              >
                <IssueImage
                  src={issue.imageUrl}
                  alt={issue.title}
                  className="h-14 w-16 shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold text-navy-900">
                    {CATEGORY_LABEL[issue.category] || issue.category}
                  </div>
                  <div className="truncate text-sm text-slate-500">
                    {issue.ward || issue.address || issue.reportId}
                  </div>
                </div>
                <div className="hidden text-sm text-slate-500 sm:block">
                  {formatDate(issue.createdAt)}
                </div>
                <StatusBadge status={issue.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}