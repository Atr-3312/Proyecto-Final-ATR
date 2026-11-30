import React from 'react'
import { FiAlertTriangle, FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi'
import { calculateBusinessDaysSince, isReclamacionAbierta } from '../services/garantiasService'
import GarantiasPaginacion from './GarantiasPaginacion'

const statusStyles = {
  Recibida: { dot: 'bg-blue-500', pill: 'bg-blue-50 text-blue-700' },
  'En Revisión Técnica': { dot: 'bg-amber-500', pill: 'bg-amber-100 text-amber-800' },
  'Aprobada (Procedente)': { dot: 'bg-emerald-500', pill: 'bg-emerald-50 text-emerald-800' },
  'Rechazada (No procedente)': { dot: 'bg-rose-500', pill: 'bg-rose-50 text-rose-700' },
  Anulada: { dot: 'bg-slate-500', pill: 'bg-slate-100 text-slate-700' },
  Cerrada: { dot: 'bg-slate-700', pill: 'bg-slate-100 text-slate-800' },
}

const formatDate = (dateValue) => {
  const date = new Date(`${dateValue}T12:00:00`)
  const day = new Intl.DateTimeFormat('es-CO', { day: '2-digit' }).format(date)
  const month = new Intl.DateTimeFormat('es-CO', { month: 'short' }).format(date)
  const year = new Intl.DateTimeFormat('es-CO', { year: 'numeric' }).format(date)
  return `${day} ${month.charAt(0).toLocaleUpperCase('es')}${month.slice(1)} ${year}`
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
  onPageChange,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] text-left text-sm">
          <thead className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
            <tr>
              <th scope="col" className="w-[14%] px-5 py-3.5">ID caso</th>
              <th scope="col" className="w-[18%] px-5 py-3.5">Cliente / sitio</th>
              <th scope="col" className="w-[16%] px-5 py-3.5 text-center">Fecha</th>
              <th scope="col" className="w-[11%] px-5 py-3.5 text-center">Categoría</th>
              <th scope="col" className="w-[20%] px-5 py-3.5 text-center">Estado</th>
              <th scope="col" className="w-[7%] px-5 py-3.5 text-center">Días</th>
              <th scope="col" className="w-[14%] px-5 py-3.5 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reclamaciones.map((reclamacion) => {
              const isOpen = isReclamacionAbierta(reclamacion)
              const days = isOpen ? calculateBusinessDaysSince(reclamacion.fecha) : null
              const isOverdue = isOpen && days > 3
              const statusStyle = statusStyles[reclamacion.estado] || statusStyles.Recibida
              const dayStyle = days === null ? null : getDayStatus(days)

              return (
                <tr
                  key={reclamacion.id}
                  className="bg-white transition-colors hover:bg-slate-50/70"
                >
                  <td className="border-l-4 border-transparent px-5 py-5">
                    <button
                      type="button"
                      onClick={() => onView(reclamacion)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-extrabold text-[#356c39] focus:outline-none focus:underline"
                      aria-label={`Ver reclamación ${reclamacion.idCaso}`}
                    >
                      {reclamacion.idCaso}
                      {isOverdue && <FiAlertTriangle className="h-3 w-3 text-amber-500" aria-hidden="true" />}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onView(reclamacion)}
                        className="min-w-0 truncate text-left text-xs font-bold text-slate-800 underline-offset-4 hover:text-[#356c39] hover:underline focus:outline-none focus:underline"
                        aria-label={`Ver información del cliente ${reclamacion.cliente}`}
                      >
                        {reclamacion.cliente}
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">{reclamacion.sitio}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-center text-xs text-slate-500">{formatDate(reclamacion.fecha)}</td>
                  <td className="px-5 py-4 text-center text-xs text-slate-500">{reclamacion.categoria}</td>
                  <td className="px-5 py-4 text-center">
                    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium leading-4 ${statusStyle.pill}`}>
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusStyle.dot}`} aria-hidden="true" />
                      {reclamacion.estado}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    {days === null ? (
                      <span className="text-slate-300">—</span>
                    ) : (
                      <span className={`inline-flex min-w-10 items-center justify-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold ${dayStyle.pill}`}>
                        <span className={`h-2 w-2 rounded-full ${dayStyle.dot}`} aria-hidden="true" />
                        {days}d
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(reclamacion)}
                        aria-label={`Ver garantía ${reclamacion.idCaso}`}
                        title="Ver detalle"
                        className="rounded-xl bg-green-50 p-2 text-green-800 transition-colors hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-700"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(reclamacion)}
                        aria-label={`Editar garantía ${reclamacion.idCaso}`}
                        title="Editar"
                        className="rounded-xl bg-green-50 p-2 text-green-800 transition-colors hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-700"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(reclamacion)}
                        aria-label={`Eliminar garantía ${reclamacion.idCaso}`}
                        title="Eliminar o anular"
                        className="rounded-xl bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600"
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
                <td colSpan="7" className="px-6 py-16 text-center text-sm text-slate-500">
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
        onPageChange={onPageChange}
      />
    </>
  )
}
