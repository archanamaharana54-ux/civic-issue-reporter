import { Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onMenuClick }) {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-between bg-white/70 px-4 py-3 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-lg p-2 text-navy-900 hover:bg-white lg:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-700">
          Welcome, {firstName} 👋
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
          {initial}
        </div>
      </div>
    </header>
  );
}