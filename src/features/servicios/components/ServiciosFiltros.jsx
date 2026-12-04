import { FiSearch } from 'react-icons/fi'

import { PiBroomLight } from 'react-icons/pi'
import {
  availabilityStatuses,
  maintenanceTypes,
} from '../services/serviciosService'

const SELECT_CLASS =
  'h-10 max-w-[180px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20'

import { getMaintenanceTypes } from '../services/serviciosService'


export default function ServiciosFiltros({
  search,
  tipoFilter,
  disponibilidadFilter,
  onSearchChange,
  onTypeChange,
  onDisponibilidadChange,
  onClearFilters,
}) {


  const filters = ['Todos', ...getMaintenanceTypes()]


  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center">
      <label className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
        <span className="sr-only">Buscar por nombre de servicio</span>
        <FiSearch
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar por nombre de servicio..."
          aria-label="Buscar por nombre de servicio"
          className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-verde-oscuro"
        />
      </label>

      <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
        <select
          value={tipoFilter}
          onChange={(event) => onTypeChange(event.target.value)}
          aria-label="Filtrar por tipo de mantenimiento"
          className={SELECT_CLASS}
        >
          <option value="">Tipo: Todos</option>
          {maintenanceTypes.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>

        <select
          value={disponibilidadFilter}
          onChange={(event) => onDisponibilidadChange(event.target.value)}
          aria-label="Filtrar por disponibilidad"
          className={SELECT_CLASS}
        >
          <option value="">Disponibilidad: Todas</option>
          {availabilityStatuses.map((estado) => (
            <option key={estado} value={estado}>
              {estado}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={onClearFilters}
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
