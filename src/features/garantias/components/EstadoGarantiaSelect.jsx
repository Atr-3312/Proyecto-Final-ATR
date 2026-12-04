import { ESTADOS_GARANTIA } from '../services/garantiasService'

const TONOS = {
  Recibida: 'border-blue-200 bg-blue-50 text-blue-700',
  'En Revisión Técnica': 'border-amber-200 bg-amber-50 text-amber-700',
  'Aprobada (Procedente)': 'border-verde-oscuro/30 bg-verde-claro text-verde-oscuro',
  'Rechazada (No procedente)': 'border-rose-200 bg-rose-50 text-rose-700',
  Cerrada: 'border-slate-200 bg-slate-100 text-slate-700',
  Anulada: 'border-slate-200 bg-slate-100 text-slate-600',
}

export default function EstadoGarantiaSelect({
  value,
  onChange,
  estados = ESTADOS_GARANTIA,
  ariaLabel = 'Cambiar estado de la garantía',
  className = '',
}) {
  const opciones = estados.filter((estado) => estado !== 'Anulada')
  const tono = TONOS[value] ?? 'border-slate-200 bg-slate-100 text-slate-600'

  return (
    <select
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`w-auto max-w-full cursor-pointer rounded-full border px-2 py-1 text-[10px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${tono} ${className}`}
    >
      {value === 'Anulada' && (
        <option value="Anulada" disabled>
          Anulada
        </option>
      )}
      {opciones.map((estado) => (
        <option key={estado} value={estado} className="bg-white text-slate-800">
          {estado}
        </option>
      ))}
    </select>
  )
}
