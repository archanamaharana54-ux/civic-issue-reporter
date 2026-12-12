import { useState } from "react";
import { ImageOff } from "lucide-react";

// Photo na ho ya load na ho to grey placeholder dikhata hai
export default function IssueImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-200 text-slate-400 ${className}`}
      >
        <ImageOff className="h-6 w-6" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}