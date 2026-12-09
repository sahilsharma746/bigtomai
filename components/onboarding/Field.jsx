import { Label } from "@/components/ui";

// Label + input slot + error line, used by the Company and Team steps.
export default function Field({ label, hint, required, err, children, className = "" }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <Label hint={hint} required={required}>
        {label}
      </Label>
      <div className="mt-1.5">{children}</div>
      {err && <p className="mt-1 text-[13px] text-err">{err}</p>}
    </div>
  );
}
