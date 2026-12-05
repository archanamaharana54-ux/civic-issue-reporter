import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, CircleCheck, Clock, Camera, MapPin } from "lucide-react";
import api from "../api/axios";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import { buildLast7Days } from "../utils/week";

export default function CitizenDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    api
      .get("/stats/my")
      .then((res) => {
        if (!cancelled) setStats(res.data);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load your dashboard. Please try again.");
      });

    // Component hat jaye to purana jawab ignore karo
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 px-4 py-3 text-danger-500">{error}</div>
    );
  }
  if (!stats) {
    return <div className="text-slate-600">Loading...</div>;
  }

  const week = buildLast7Days(stats.last7Days);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={FileText} label="Total Reports" value={stats.total} from="#3b8cf0" to="#1e6fe0" />
        <StatCard icon={CircleCheck} label="Resolved" value={stats.resolved} from="#34c26f" to="#22a35a" />
        <StatCard icon={Clock} label="Pending" value={stats.pending} from="#fbb03b" to="#f59a1b" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-card bg-white p-6 shadow-card lg:col-span-2">
          <h2 className="font-semibold text-navy-900">Recent Activity</h2>
          <p className="text-xs text-slate-500">Reports in the last 7 days</p>
          <div className="mt-5">
            <BarChart data={week} />
          </div>
        </section>

        <section className="rounded-card bg-white p-6 shadow-card">
          <h2 className="font-semibold text-navy-900">Quick Actions</h2>
          <div className="mt-5 space-y-3">
            <Link
              to="/report"
              className="flex items-center justify-center gap-2 rounded-lg bg-brand-500 py-3 font-semibold text-white hover:bg-brand-600"
            >
              <Camera className="h-5 w-5" /> Report an Issue
            </Link>
            <Link
              to="/map"
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-3 font-semibold text-navy-900 hover:bg-slate-50"
            >
              <MapPin className="h-5 w-5 text-warning-500" /> View Map
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}