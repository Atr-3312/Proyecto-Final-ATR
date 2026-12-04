import { availabilityStatuses } from '../services/serviciosService'

const TONOS = {
  Disponible: 'border-verde-oscuro/30 bg-verde-claro text-verde-oscuro',
  'No disponible': 'border-rose-200 bg-rose-50 text-rose-700',
}

export default function EstadoServicioSelect({
  value,
  onChange,
  estados = availabilityStatuses,
  ariaLabel = 'Cambiar disponibilidad del servicio',
  className = '',
}) {
  const tono = TONOS[value] ?? 'border-slate-200 bg-slate-100 text-slate-600'

  return (
    <select
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`w-auto max-w-full cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${tono} ${className}`}
    >
      {estados.map((estado) => (
        <option key={estado} value={estado} className="bg-white text-slate-800">
          {estado}
        </option>
      ))}
    </select>
  )
}
