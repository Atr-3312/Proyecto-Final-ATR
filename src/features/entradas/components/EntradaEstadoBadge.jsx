const TONOS = {
  Recibido: "bg-blue-50 text-blue-700 ring-blue-200",
  "En custodia": "bg-amber-50 text-amber-700 ring-amber-200",
  "En servicio": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  Instalado: "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  Devuelto: "bg-slate-100 text-slate-600 ring-slate-200",
  "En inventario": "bg-verde-claro text-verde-oscuro ring-verde-oscuro/20",
  Anulado: "bg-rose-50 text-rose-700 ring-rose-200",
};

export default function EntradaEstadoBadge({ estado }) {
  const tono = TONOS[estado] ?? "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${tono}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {estado}
    </span>
  );
}
