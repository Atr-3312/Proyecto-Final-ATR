const BASE =
  "w-full resize-none rounded-xl border px-3 py-2 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

export default function CampoAreaTexto({
  id,
  label,
  value,
  onChange,
  requerido = false,
  error,
  placeholder,
  rows = 3,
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

      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`${BASE} ${
          error ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-verde-oscuro"
        }`}
      />

      {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}
