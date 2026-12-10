import { Check } from "lucide-react";

export default function Stepper({ steps, current }) {
  return (
    <ol className="flex items-start justify-between">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="relative flex flex-1 flex-col items-center">
            {i > 0 && (
              <div
                className={`absolute right-1/2 top-4 h-0.5 w-full ${
                  i <= current ? "bg-brand-500" : "bg-slate-200"
                }`}
              />
            )}
            <div
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                done
                  ? "bg-brand-500 text-white"
                  : active
                  ? "bg-brand-500 text-white ring-4 ring-brand-500/20"
                  : "bg-slate-200 text-slate-500"
              }`}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={`mt-2 text-xs sm:text-sm ${
                active ? "font-semibold text-navy-900" : "text-slate-500"
              }`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}