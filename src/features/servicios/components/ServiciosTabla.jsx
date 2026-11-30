import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi'
import { maintenanceTypeColors } from '../services/serviciosService'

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
      <mark className="rounded-sm bg-[#fff0b3] text-inherit">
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
}) {
  return (
    <div className="servicios-table-scroll">
      {servicios.length > 0 ? (
        <div
          className="servicios-data-table"
          role="table"
          aria-label="Servicios encontrados"
          aria-rowcount={servicios.length + 1}
          aria-colcount={6}
        >
          <div className="servicios-table-head" role="rowgroup">
            <div className="servicios-table-row" role="row" aria-rowindex={1}>
              <div role="columnheader">Servicio</div>
              <div role="columnheader">Categoría</div>
              <div role="columnheader">Tarifa estimada</div>
              <div role="columnheader">Disponibilidad</div>
              <div role="columnheader">Tiempo</div>
              <div role="columnheader">Acciones</div>
            </div>
          </div>
          <div className="servicios-table-body" role="rowgroup">
            {servicios.map((servicio) => (
              <div className="servicios-table-row" key={servicio.id} role="row">
                <div className="servicios-name-cell" role="cell">
                  {highlightMatch(servicio.nombre, search)}
                </div>
                <div role="cell">
                  <span className={`servicios-type-badge ${maintenanceTypeColors[servicio.tipo]}`}>
                    {servicio.tipo}
                  </span>
                </div>
                <div className="whitespace-nowrap" role="cell">{formatCurrency(servicio.precioBase)}</div>
                <div role="cell">
                  <span
                    className={`servicios-availability-badge ${
                      servicio.disponibilidad === 'Disponible'
                        ? 'servicios-availability-badge--available'
                        : 'servicios-availability-badge--unavailable'
                    }`}
                  >
                    {servicio.disponibilidad}
                  </span>
                </div>
                <div className="whitespace-nowrap" role="cell">{formatDuration(servicio)}</div>
                <div className="servicios-action-cell" role="cell">
                  <div className="servicios-action-buttons">
                    <button
                      type="button"
                      className="servicios-action-button servicios-action-button--view"
                      onClick={() => onView(servicio)}
                      aria-label={`Ver ${servicio.nombre}`}
                      title={`Ver ${servicio.nombre}`}
                    >
                      <FiEye aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="servicios-action-button servicios-action-button--edit"
                      onClick={() => onEdit(servicio)}
                      aria-label={`Editar ${servicio.nombre}`}
                      title={`Editar ${servicio.nombre}`}
                    >
                      <FiEdit2 aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="servicios-action-button servicios-action-button--delete"
                      onClick={() => onDelete(servicio)}
                      aria-label={`Eliminar ${servicio.nombre}`}
                      title={`Eliminar ${servicio.nombre}`}
                    >
                      <FiTrash2 aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="servicios-empty-state" role="status">
          No se encontraron servicios
        </div>
      )}
    </div>
  )
}
