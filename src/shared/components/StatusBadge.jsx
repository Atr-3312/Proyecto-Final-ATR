const TONES = {
  operativo: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  "en mantenimiento": "bg-amber-50 text-amber-700 ring-amber-200",
  "fuera de servicio": "bg-rose-50 text-rose-700 ring-rose-200",
  completado: "bg-blue-50 text-blue-700 ring-blue-200",
  completada: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  "en ejecución": "bg-blue-50 text-blue-700 ring-blue-200",
  programada: "bg-slate-100 text-slate-600 ring-slate-200",
  reprogramada: "bg-amber-50 text-amber-700 ring-amber-200",
  pendiente: "bg-amber-50 text-amber-700 ring-amber-200",
  cancelado: "bg-slate-100 text-slate-600 ring-slate-200",
  cancelada: "bg-slate-100 text-slate-600 ring-slate-200",
  activo: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  inactivo: "bg-slate-100 text-slate-500 ring-slate-200",
  disponible: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  "no disponible": "bg-rose-50 text-rose-700 ring-rose-200",
  pagada: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  anulada: "bg-rose-50 text-rose-700 ring-rose-200",
};

// Etiqueta de estado reutilizable (equipos, reportes, roles, etc.).
export default function StatusBadge({ status, dot = false, className = "" }) {
  const tone =
    TONES[String(status ?? "").toLocaleLowerCase("es")] ??
    "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${tone} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {status}
    </span>
  );
}
