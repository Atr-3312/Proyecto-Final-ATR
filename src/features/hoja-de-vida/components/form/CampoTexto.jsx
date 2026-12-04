const BASE =
  "w-full rounded-xl border px-3 py-2 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

// Quita las flechas de incremento/decremento de los inputs numéricos.
const NUMERO =
  "[appearance:textfield] [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

export default function CampoTexto({
  id,
  label,
  value,
  onChange,
  requerido = false,
  error,
  placeholder,
  sufijo,
  type = "text",
  disabled = false,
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

      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={`${BASE} ${type === "number" ? NUMERO : ""} ${sufijo ? "pr-9" : ""} ${
            error ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-verde-oscuro"
          } disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500`}
        />
        {sufijo && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
            {sufijo}
          </span>
        )}
      </div>

      {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}
