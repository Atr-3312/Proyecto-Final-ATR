// Chequeo Sí/No de los formularios de mantenimiento.
// Seleccionado: tono suave (más claro que el verde oscuro, algo más oscuro que el hover).
export default function CampoBooleanoForm({ id, label, value, onChange }) {
  const opciones = [
    {
      texto: "Sí",
      valor: true,
      seleccionado: "bg-verde-oscuro/20 text-verde-oscuro ring-1 ring-inset ring-verde-oscuro/25",
      hover: "text-slate-600 hover:bg-verde-claro hover:text-verde-oscuro",
    },
    {
      texto: "No",
      valor: false,
      seleccionado: "bg-rose-100 text-rose-700 ring-1 ring-inset ring-rose-200",
      hover: "text-slate-600 hover:bg-rose-50 hover:text-rose-600",
    },
  ];

  return (
    <div>
      <p id={`${id}-label`} className="mb-1 text-[11px] font-bold text-slate-700">
        {label}
      </p>

      <div
        role="group"
        aria-labelledby={`${id}-label`}
        className="flex w-full rounded-xl border border-slate-200 bg-white p-1"
      >
        {opciones.map(({ texto, valor, seleccionado, hover }) => (
          <button
            key={texto}
            type="button"
            onClick={() => onChange(valor)}
            aria-pressed={value === valor}
            className={`flex-1 rounded-lg px-3 py-1.5 text-center text-xs font-bold transition-colors ${
              value === valor ? seleccionado : hover
            }`}
          >
            {texto}
          </button>
        ))}
      </div>
    </div>
  );
}
