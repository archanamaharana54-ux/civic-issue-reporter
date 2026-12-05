import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function FormInput({ icon: Icon, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      )}
      <input
        {...props}
        type={isPassword && show ? "text" : type}
        className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-11 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label="Toggle password visibility"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      )}
    </div>
  );
}