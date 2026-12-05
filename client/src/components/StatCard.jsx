export default function StatCard({ icon: Icon, label, value, from, to }) {
  return (
    <div
      className="flex items-center gap-4 rounded-card p-5 text-white shadow-card"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <div className="text-sm opacity-90">{label}</div>
        <div className="text-3xl font-bold">{value}</div>
      </div>
    </div>
  );
}