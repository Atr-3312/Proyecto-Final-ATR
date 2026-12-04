// Barra de pestañas de la ficha del equipo. Se ajusta en varias filas
// para no crear scroll horizontal dentro del modal.
export default function TabsPartesComponent({ partes, indice, onChange, ariaLabel }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap gap-0.5 border-b border-slate-200 pb-1"
    >
      {partes.map(({ key, label, icon: Icono }, posicion) => {
        const activa = posicion === indice;

        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activa}
            onClick={() => onChange(posicion)}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-bold transition-colors ${
              activa
                ? "bg-verde-oscuro text-white"
                : "text-slate-600 hover:bg-verde-claro hover:text-verde-oscuro"
            }`}
          >
            <Icono size={14} aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
