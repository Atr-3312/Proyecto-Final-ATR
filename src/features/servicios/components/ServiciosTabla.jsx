import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi'
import EstadoServicioSelect from './EstadoServicioSelect'

const TYPE_CLASSES = {
  Preventivo: 'border-verde-oscuro/20 bg-verde-claro text-verde-oscuro',
  Correctivo: 'border-amber-200 bg-amber-50 text-amber-700',
  Instalación: 'border-blue-200 bg-blue-50 text-blue-700',
}

const formatCurrency = (amount) => `$ ${new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
}).format(amount)}`

const formatDuration = ({ horas, minutos }) => {
  const parts = []
  if (horas > 0) parts.push(`${horas} h`)
  if (minutos > 0) parts.push(`${minutos} min`)
  return parts.length ? parts.join(' ') : '0 min'
}

function highlightMatch(name, search) {
  const query = search.trim()
  if (!query) return name

  const start = name.toLocaleLowerCase('es').indexOf(query.toLocaleLowerCase('es'))
  if (start === -1) return name

  const matchEnd = start + query.length
  return (
    <>
      {name.slice(0, start)}
      <mark className="rounded-sm bg-amber-100 text-inherit">
        {name.slice(start, matchEnd)}
      </mark>
      {name.slice(matchEnd)}
    </>
  )
}

export default function ServiciosTabla({
  servicios,
  search = '',
  onView,
  onEdit,
  onDelete,
  onAvailabilityChange,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-sm">
        <colgroup>
          <col className="w-[27%]" />
          <col className="w-[14%]" />
          <col className="w-[13%]" />
          <col className="w-[19%]" />
          <col className="w-[10%]" />
          <col className="w-[17%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
            <th scope="col" className="px-2 py-2">Servicio</th>
            <th scope="col" className="px-2 py-2">Categoría</th>
            <th scope="col" className="px-2 py-2">Tarifa estimada</th>
            <th scope="col" className="px-2 py-2">Disponibilidad</th>
            <th scope="col" className="px-2 py-2">Tiempo</th>
            <th scope="col" className="px-2 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {servicios.length > 0 ? (
            servicios.map((servicio) => (
              <tr key={servicio.id} className="transition-colors hover:bg-verde-claro/40">
                <td className="px-2 py-2">
                  <button
                    type="button"
                    onClick={() => onView(servicio)}
                    className="block w-full truncate text-left text-slate-700"
                    title={servicio.nombre}
                    aria-label={`Ver ${servicio.nombre}`}
                  >
                    {highlightMatch(servicio.nombre, search)}
                  </button>
                </td>
                <td className="px-2 py-2">
                  <span className={`inline-flex max-w-full truncate rounded-full border px-2.5 py-1 text-[11px] font-medium ${TYPE_CLASSES[servicio.tipo] ?? 'border-slate-200 bg-slate-100 text-slate-600'}`}>
                    {servicio.tipo}
                  </span>
                </td>
                <td className="whitespace-nowrap px-2 py-2 text-slate-700">
                  {formatCurrency(servicio.precioBase)}
                </td>
                <td className="px-2 py-2">
                  <EstadoServicioSelect
                    value={servicio.disponibilidad}
                    onChange={(estado) => onAvailabilityChange(servicio, estado)}
                    ariaLabel={`Cambiar disponibilidad de ${servicio.nombre}`}
                    className="max-w-full"
                  />
                </td>
                <td className="whitespace-nowrap px-2 py-2 text-xs text-slate-600">
                  {formatDuration(servicio)}
                </td>
                <td className="px-2 py-2">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => onView(servicio)}
                      className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      aria-label={`Ver ${servicio.nombre}`}
                      title="Ver detalle"
                    >
                      <FiEye aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(servicio)}
                      className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      aria-label={`Editar ${servicio.nombre}`}
                      title="Editar"
                    >
                      <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(servicio)}
                      className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                      aria-label={`Eliminar ${servicio.nombre}`}
                      title="Eliminar"
                    >
                      <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-2 py-10 text-center text-sm text-slate-500">
                No se encontraron servicios.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

