import { ESTADOS_ENTRADA } from "../services/entradasService";

const TONOS = {
  Recibido: "border-blue-200 bg-blue-50 text-blue-700",
  "En custodia": "border-amber-200 bg-amber-50 text-amber-700",
  "En servicio": "border-indigo-200 bg-indigo-50 text-indigo-700",
  Instalado: "border-verde-oscuro/30 bg-verde-claro text-verde-oscuro",
  Devuelto: "border-slate-200 bg-slate-100 text-slate-600",
  "En inventario": "border-verde-oscuro/30 bg-verde-claro text-verde-oscuro",
  Anulado: "border-rose-200 bg-rose-50 text-rose-700",
};

// Selector compacto para cambiar el estado de una entrada desde el listado o detalle.
export default function EstadoEntradaSelect({
  value,
  onChange,
  estados = ESTADOS_ENTRADA,
  ariaLabel = "Cambiar estado de la entrada",
  className = "",
}) {
  const tono =
    TONOS[value] ?? "border-slate-200 bg-slate-100 text-slate-600";

  return (
    <select
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`w-auto cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${tono} ${className}`}
    >
      {estados.map((estado) => (
        <option key={estado} value={estado} className="bg-white text-slate-800">
          {estado}
        </option>
      ))}
    </select>
  );
}
