export default function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.count), 0);
  // Y-axis ka upar wala number: kam se kam 4, hamesha even, bar 100% tak na jaye
  const top = Math.max(4, Math.ceil((max + 1) / 2) * 2);
  const ticks = [top, top / 2, 0];

  return (
    <div className="flex gap-3">
      <div className="flex h-48 flex-col justify-between text-xs text-slate-400">
        {ticks.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>

      <div className="flex-1">
        <div className="relative h-48 border-b border-l border-slate-200">
          <div className="absolute inset-x-0 top-0 border-t border-dashed border-slate-100" />
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-100" />

          <div className="absolute inset-0 flex items-end justify-around px-2">
            {data.map((d) => (
              <div
                key={d.key}
                className="flex h-full w-8 flex-col items-center justify-end"
              >
                {d.count > 0 && (
                  <span className="mb-1 text-xs font-semibold text-navy-900">
                    {d.count}
                  </span>
                )}
                <div
                  className="w-full rounded-t-md"
                  style={{
                    height: `${(d.count / top) * 100}%`,
                    minHeight: d.count > 0 ? 4 : 0,
                    background: "linear-gradient(180deg, #14b8c6, #0e8f8f)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex justify-around px-2 text-xs text-slate-500">
          {data.map((d) => (
            <span key={d.key} className="w-8 text-center">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}