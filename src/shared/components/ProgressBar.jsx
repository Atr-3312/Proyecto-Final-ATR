const BAR_TONES = {
  verde: "bg-verde-oscuro",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
};

const HINT_TONES = {
  verde: "text-slate-700",
  amber: "text-amber-600",
  rose: "text-rose-600",
};

// Barra de progreso accesible (vida útil, avance de mantenimiento, pasos).
export default function ProgressBar({ label, value = 0, tone = "verde", hint }) {
  const clamped = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <p className="text-xs font-semibold text-slate-700">{label}</p>
        {hint && (
          <p className={`text-[11px] font-bold ${HINT_TONES[tone] ?? HINT_TONES.verde}`}>{hint}</p>
        )}
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-inset ring-slate-200"
        role="progressbar"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${BAR_TONES[tone] ?? BAR_TONES.verde}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
