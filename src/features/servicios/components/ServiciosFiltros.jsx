import { FiSearch } from 'react-icons/fi'
import { getMaintenanceTypes } from '../services/serviciosService'

export default function ServiciosFiltros({
  search,
  tipoFilter,
  resultCount,
  hasFilters,
  onSearchChange,
  onTypeChange,
  onClearFilters,
}) {
  const filters = ['Todos', ...getMaintenanceTypes()]

  return (
    <div className="servicios-filters">
      <div className="servicios-filters-heading">
        <h2>Buscar servicios</h2>
        <div className="servicios-result-summary" aria-live="polite">
          <span>{resultCount} {resultCount === 1 ? 'resultado' : 'resultados'}</span>
          {hasFilters && (
            <>
              <span aria-hidden="true">·</span>
              <button type="button" onClick={onClearFilters}>Limpiar filtros</button>
            </>
          )}
        </div>
      </div>
      <label className="servicios-search-field">
        <span className="sr-only">Buscar por nombre de servicio</span>
        <FiSearch aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar por nombre de servicio…"
          aria-label="Buscar por nombre de servicio"
          className={search ? 'is-searching' : ''}
        />
      </label>
      <div className="servicios-type-filters">
        <span>Tipo de mantenimiento</span>
        {filters.map((filter) => {
          const selected = (filter === 'Todos' && !tipoFilter) || filter === tipoFilter
          return (
            <button
              key={filter}
              type="button"
              onClick={() => onTypeChange(filter === 'Todos' ? '' : filter)}
              aria-pressed={selected}
              className={`servicios-type-filter ${selected ? 'is-selected' : ''} ${
                selected
                  ? 'bg-[#0f5d3a] text-white'
                  : 'border-slate-200 bg-white text-[#1c2a24]'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>
    </div>
  )
}
