const BASE =
  "w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

export default function CampoSeleccion({
  id,
  label,
  value,
  onChange,
  opciones = [],
  requerido = false,
  error,
  placeholder = "Selecciona una opción",
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 flex items-center gap-1 text-[11px] font-bold text-slate-700">
        {label}
        {requerido && (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={`${BASE} ${
          error ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-verde-oscuro"
        }`}
      >
        <option value="">{placeholder}</option>
        {opciones.map(({ value: valorOpcion, label: etiqueta }) => (
          <option key={valorOpcion} value={valorOpcion}>
            {etiqueta}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}
