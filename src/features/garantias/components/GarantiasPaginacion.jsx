import React from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const SELECT_CLASS =
  'rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20'

export default function GarantiasPaginacion({
  totalCount,
  page,
  pageCount,
  pageSize,
  pageSizes = [],
  onPageChange,
  onPageSizeChange,
}) {
  const firstResult = totalCount ? (page - 1) * pageSize + 1 : 0
  const lastResult = Math.min(page * pageSize, totalCount)

  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
      <p className="text-slate-500" aria-live="polite">
        Mostrando {firstResult}–{lastResult} de {totalCount} resultados
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <div className="hidden items-center gap-2 text-[10px] text-slate-500 lg:flex" aria-label="Leyenda de días hábiles">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />En plazo</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />3 días</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />Vencida</span>
        </div>

        <label className="flex items-center gap-1 text-slate-500">
          Filas
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(event.target.value)}
            aria-label="Registros por página"
            className={SELECT_CLASS}
          >
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <nav className="flex items-center gap-0.5" aria-label="Paginación de garantías">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Página anterior"
            className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft size={14} aria-hidden="true" />
          </button>

          <span className="px-1.5 text-[11px] font-medium text-slate-600">
            Página {page} de {pageCount}
          </span>

          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= pageCount}
            aria-label="Página siguiente"
            className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronRight size={14} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  )
}
