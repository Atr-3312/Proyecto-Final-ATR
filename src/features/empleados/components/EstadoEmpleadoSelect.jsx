import { ESTADOS_EMPLEADO } from "../services/empleadosService";

const TONOS = {
  activo: "border-verde-oscuro/30 bg-verde-claro text-verde-oscuro",
  inactivo: "border-rose-200 bg-rose-50 text-rose-700",
};

// Selector compacto para cambiar el estado de un empleado desde el listado.
export default function EstadoEmpleadoSelect({
  value,
  onChange,
  estados = ESTADOS_EMPLEADO,
  ariaLabel = "Cambiar estado del empleado",
  className = "",
}) {
  const tono =
    TONOS[String(value ?? "").toLocaleLowerCase("es")] ??
    "border-slate-200 bg-slate-100 text-slate-600";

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
