import React from 'react'
import { FiFilter, FiSearch, FiX } from 'react-icons/fi'

const statusOptions = [
  'Todos',
  'Recibida',
  'En Revisión Técnica',
  'Aprobada (Procedente)',
  'Rechazada (No procedente)',
  'Cerrada',
]
const categoryOptions = ['Todas', 'Servicio', 'Repuesto']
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
  const hasFilters = filters.search
    || filters.status !== 'Todos'
    || filters.category !== 'Todas'
    || filters.dateRange !== '30days'
    || filters.overdueOnly

  const selectClassName = 'h-10 w-full appearance-none rounded-full border border-slate-200 bg-white px-4 pr-8 text-sm text-slate-600 shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15'

  return (
    <div className="flex flex-col gap-3 rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
      <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-slate-500">
        <FiFilter aria-hidden="true" />
        Filtros:
      </span>
      <label className="relative min-w-0 flex-1 sm:max-w-[345px]">
        <span className="sr-only">Buscar por código de ticket, cliente o serie del equipo</span>
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-600" aria-hidden="true" />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Código, cliente o serie del equipo..."
          className="h-10 w-full rounded-full border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
        />
      </label>
      <label className="relative sm:w-[205px]">
        <span className="sr-only">Filtrar por estado</span>
        <select value={filters.status} onChange={(event) => onStatusChange(event.target.value)} className={selectClassName}>
          {statusOptions.map((option) => (
            <option key={option} value={option}>{option === 'Todos' ? 'Todos' : option}</option>
          ))}
        </select>
      </label>
      <label className="relative sm:w-[100px]">
        <span className="sr-only">Filtrar por categoría</span>
        <select value={filters.category} onChange={(event) => onCategoryChange(event.target.value)} className={selectClassName}>
          {categoryOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="relative sm:w-[140px]">
        <span className="sr-only">Filtrar por fecha</span>
        <select value={filters.dateRange} onChange={(event) => onDateRangeChange(event.target.value)} className={selectClassName}>
          {dateOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Limpiar filtros"
          title="Limpiar filtros"
          className="flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-full text-slate-500 hover:bg-white hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 sm:self-auto"
        >
          <FiX aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
