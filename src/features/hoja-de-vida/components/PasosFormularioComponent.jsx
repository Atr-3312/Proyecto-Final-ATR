import { FiCheck } from "react-icons/fi";

// Barra de pasos del formulario: progreso, círculos con icono/check y nombre del paso.
export default function PasosFormularioComponent({ pasos, indice, onIr }) {
  const total = pasos.length;
  const progreso = Math.round(((indice + 1) / total) * 100);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Paso {indice + 1} de {total}
        </p>
        <p className="text-xs font-bold text-verde-oscuro">{pasos[indice].label}</p>
      </div>

      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Avance del formulario"
        aria-valuenow={progreso}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`Paso ${indice + 1} de ${total}`}
      >
        <div
          className="h-full rounded-full bg-verde-oscuro transition-[width] duration-300"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <ol className="mt-3 flex items-center gap-1.5">
        {pasos.map((paso, posicion) => {
          const completo = posicion < indice;
          const activo = posicion === indice;
          const Icono = completo ? FiCheck : paso.icon;

          return (
            <li key={paso.key} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onIr(posicion)}
                aria-current={activo ? "step" : undefined}
                aria-label={`Paso ${posicion + 1}: ${paso.label}`}
                title={paso.label}
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  activo
                    ? "border-verde-oscuro bg-verde-oscuro text-white"
                    : completo
                      ? "border-verde-oscuro/20 bg-verde-claro text-verde-oscuro"
                      : "border-slate-200 bg-white text-slate-400 hover:text-slate-600"
                }`}
              >
                <Icono size={14} aria-hidden="true" />
              </button>

              {posicion < total - 1 && (
                <span
                  aria-hidden="true"
                  className={`h-px w-4 shrink-0 ${
                    completo ? "bg-verde-oscuro/40" : "bg-slate-200"
                  }`}
                />
              )}
            </li>
          );
        })}

        <li className="ml-2 hidden min-w-0 truncate text-[10px] font-semibold text-slate-400 sm:block">
          {pasos[indice].label}
        </li>
      </ol>
    </div>
  );
}
