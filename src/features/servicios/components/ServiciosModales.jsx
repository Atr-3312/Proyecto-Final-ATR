import { FiTool } from 'react-icons/fi'
import {
  CampoDato,
  ModalEliminar,
  ModalVer,
  StatusBadge,
} from '../../../shared/components'

function renderList(items, emptyMessage, listStyle) {
  if (items.length === 0) return emptyMessage

  const List = listStyle === 'numbered' ? 'ol' : 'ul'
  const listClassName = listStyle === 'numbered'
    ? 'list-decimal'
    : 'list-disc'

  return (
    <List className={`${listClassName} space-y-1 pl-5`}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </List>
  )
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

export default function ServiciosModales({
  modalMode,
  selectedServicio,
  onClose,
  onDelete,
}) {
  return (
    <>
      <ModalVer
        isOpen={modalMode === 'view' && Boolean(selectedServicio)}
        onClose={onClose}
        title="Ficha del servicio"
      >
        {selectedServicio && (
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-white">
                <FiTool aria-hidden="true" className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-slate-900">
                    {selectedServicio.nombre}
                  </p>
                  <StatusBadge
                    status={selectedServicio.disponibilidad ?? 'Disponible'}
                    dot
                  />
                </div>
                <p className="font-mono text-xs text-slate-500">
                  {selectedServicio.id}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {selectedServicio.tipo}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoDato label="Tarifa base">
                {formatCurrency(selectedServicio.precioBase)}
              </CampoDato>
              <CampoDato label="Tiempo de mano de obra">
                {formatDuration(selectedServicio)}
              </CampoDato>
              <CampoDato label="Tipo de mantenimiento">
                {selectedServicio.tipo}
              </CampoDato>
              <CampoDato label="Disponibilidad">
                <StatusBadge
                  status={selectedServicio.disponibilidad ?? 'Disponible'}
                  dot
                />
              </CampoDato>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-[10px] font-bold tracking-wider text-slate-400">
                Descripción del procedimiento
              </p>
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {selectedServicio.descripcion || 'Sin descripción registrada'}
              </p>
            </div>

            <div className="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  Protocolo de pasos
                </p>
                <div className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
                  {renderList(
                    selectedServicio.pasosProtocolo ?? [],
                    'Sin protocolo registrado',
                    'numbered',
                  )}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  Herramientas recomendadas
                </p>
                <div className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
                  {renderList(
                    selectedServicio.herramientasRecomendadas ?? [],
                    'Sin herramientas registradas',
                    'bulleted',
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalVer>
      <ModalEliminar
        isOpen={modalMode === 'delete' && Boolean(selectedServicio)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar servicio?"
      >
        {selectedServicio && (
          <p className="text-sm leading-6 text-slate-600">
            Se eliminará el servicio{' '}
            <strong className="text-slate-800">{selectedServicio.nombre}</strong>.
            Esta acción no se puede deshacer.
          </p>
        )}
      </ModalEliminar>
    </>
  )
}
