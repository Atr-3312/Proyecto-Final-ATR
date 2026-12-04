import React from 'react'
import { FiAlertTriangle, FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi'
import { calculateBusinessDaysSince, isReclamacionAbierta } from '../services/garantiasService'
import EstadoGarantiaSelect from './EstadoGarantiaSelect'
import GarantiasPaginacion from './GarantiasPaginacion'

const formatDate = (dateValue) => {
  const [year, month, day] = String(dateValue ?? '').split('-')
  if (!year || !month || !day) return String(dateValue ?? '')
  return `${day}/${month}/${year}`
}

const getDayStatus = (days) => {
  if (days > 3) return { dot: 'bg-rose-500', pill: 'bg-rose-50 text-rose-700' }
  if (days === 3) return { dot: 'bg-amber-500', pill: 'bg-amber-50 text-amber-800' }
  return { dot: 'bg-emerald-500', pill: 'bg-emerald-50 text-emerald-800' }
}

export default function GarantiasTabla({
  reclamaciones,
  totalCount,
  page,
  pageCount,
  pageSize,
  pageSizes,
  onPageChange,
  onPageSizeChange,
  onStatusChange,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-sm">
          <colgroup>
            <col className="w-[12%]" />
            <col className="w-[15%]" />
            <col className="w-[11%]" />
            <col className="w-[11%]" />
            <col className="w-[26%]" />
            <col className="w-[7%]" />
            <col className="w-[18%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-2 py-2">ID caso</th>
              <th scope="col" className="px-2 py-2">Cliente / sitio</th>
              <th scope="col" className="px-2 py-2 text-center">Fecha</th>
              <th scope="col" className="px-2 py-2 text-center">Categoría</th>
              <th scope="col" className="px-2 py-2 text-center">Estado</th>
              <th scope="col" className="px-2 py-2 text-center">Días</th>
              <th scope="col" className="px-2 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reclamaciones.map((reclamacion) => {
              const isOpen = isReclamacionAbierta(reclamacion)
              const days = isOpen ? calculateBusinessDaysSince(reclamacion.fecha) : null
              const isOverdue = isOpen && days > 3
              const dayStyle = days === null ? null : getDayStatus(days)

              return (
                <tr
                  key={reclamacion.id}
                  className="bg-white transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-2 py-2">
                    <button
                      type="button"
                      onClick={() => onView(reclamacion)}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-slate-700 focus:outline-none focus:underline"
                      title={reclamacion.idCaso}
                      aria-label={`Ver reclamación ${reclamacion.idCaso}`}
                    >
                      {reclamacion.idCaso}
                      {isOverdue && <FiAlertTriangle className="h-3 w-3 text-amber-500" aria-hidden="true" />}
                    </button>
                  </td>
                  <td className="px-2 py-2">
                    <button
                      type="button"
                      onClick={() => onView(reclamacion)}
                      className="block w-full truncate text-left text-slate-700 underline-offset-4 hover:text-verde-oscuro hover:underline focus:outline-none focus:underline"
                      title={`${reclamacion.cliente} · ${reclamacion.sitio}`}
                      aria-label={`Ver información del cliente ${reclamacion.cliente}`}
                    >
                      {reclamacion.cliente}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-center text-xs text-slate-600">{formatDate(reclamacion.fecha)}</td>
                  <td className="truncate px-2 py-2 text-center text-xs text-slate-600" title={reclamacion.categoria}>{reclamacion.categoria}</td>
                  <td className="px-2 py-2 text-center">
                    <EstadoGarantiaSelect
                      value={reclamacion.estado}
                      onChange={(estado) => onStatusChange(reclamacion, estado)}
                      ariaLabel={`Cambiar estado de ${reclamacion.idCaso}`}
                      className="max-w-full"
                    />
                  </td>
                  <td className="px-2 py-2 text-center">
                    {days === null ? (
                      <span className="text-slate-300">—</span>
                    ) : (
                      <span className={`inline-flex min-w-10 items-center justify-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${dayStyle.pill}`}>
                        <span className={`h-2 w-2 rounded-full ${dayStyle.dot}`} aria-hidden="true" />
                        {days}d
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(reclamacion)}
                        aria-label={`Ver garantía ${reclamacion.idCaso}`}
                        title="Ver detalle"
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(reclamacion)}
                        aria-label={`Editar garantía ${reclamacion.idCaso}`}
                        title="Editar"
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(reclamacion)}
                        aria-label={`Eliminar garantía ${reclamacion.idCaso}`}
                        title="Eliminar o anular"
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                      >
                        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {!reclamaciones.length && (
              <tr>
                <td colSpan="7" className="px-2 py-10 text-center text-sm text-slate-500">
                  No hay reclamaciones que coincidan con los filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <GarantiasPaginacion
        totalCount={totalCount}
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        pageSizes={pageSizes}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </>
  )
}
