import React from 'react'
import { FiSearch } from 'react-icons/fi'
import { PiBroomLight } from 'react-icons/pi'
import {
  CATEGORIAS_GARANTIA,
  ESTADOS_GARANTIA,
} from '../services/garantiasService'

const statusOptions = ['Todos', ...ESTADOS_GARANTIA]
const categoryOptions = ['Todas', ...CATEGORIAS_GARANTIA]
const dateOptions = [
  { value: '30days', label: 'Últimos 30 días' },
  { value: '90days', label: 'Últimos 90 días' },
  { value: 'year', label: 'Este año' },
  { value: 'all', label: 'Todas las fechas' },
]

export default function GarantiasFiltros({
  filters,
  onSearchChange,
  onStatusChange,
  onCategoryChange,
  onDateRangeChange,
  onClear,
}) {
  const selectClassName =
    'h-10 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20'

  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center">
      <label className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
        <span className="sr-only">Buscar por código de ticket, cliente o serie del equipo</span>
        <FiSearch
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro"
          aria-hidden="true"
        />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Código, cliente o serie del equipo..."
          className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-verde-oscuro"
        />
      </label>

      <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
        <label className="relative w-full sm:w-[170px]">
          <span className="sr-only">Filtrar por estado</span>
          <select
            value={filters.status}
            onChange={(event) => onStatusChange(event.target.value)}
            aria-label="Filtrar por estado"
            className={`${selectClassName} w-full`}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>{option === 'Todos' ? 'Estado: Todos' : option}</option>
            ))}
          </select>
        </label>
        <label className="relative w-full sm:w-[110px]">
          <span className="sr-only">Filtrar por categoría</span>
          <select
            value={filters.category}
            onChange={(event) => onCategoryChange(event.target.value)}
            aria-label="Filtrar por categoría"
            className={`${selectClassName} w-full`}
          >
            {categoryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="relative w-full sm:w-[140px]">
          <span className="sr-only">Filtrar por fecha</span>
          <select
            value={filters.dateRange}
            onChange={(event) => onDateRangeChange(event.target.value)}
            aria-label="Filtrar por fecha"
            className={`${selectClassName} w-full`}
          >
            {dateOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onClear}
          aria-label="Limpiar filtros"
          title="Limpiar filtros"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
        >
          <PiBroomLight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
