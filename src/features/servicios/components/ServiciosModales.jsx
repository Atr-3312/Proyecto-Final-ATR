import { ModalEliminar, ModalVer } from '../../../shared/components'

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
  const details = selectedServicio
    ? [
        {
          label: 'Nombre del servicio',
          value: selectedServicio.nombre,
          valueClassName: 'font-semibold',
        },
        {
          label: 'Descripción del procedimiento',
          value: selectedServicio.descripcion || 'Sin descripción registrada',
          fullWidth: true,
        },
        {
          label: 'Protocolo de pasos del técnico',
          value: renderList(
            selectedServicio.pasosProtocolo ?? [],
            'Sin protocolo registrado',
            'numbered',
          ),
          fullWidth: true,
          valueClassName: 'leading-6',
        },
        {
          label: 'Herramientas recomendadas',
          value: renderList(
            selectedServicio.herramientasRecomendadas ?? [],
            'Sin herramientas registradas',
            'bulleted',
          ),
          fullWidth: true,
          valueClassName: 'leading-6',
        },
        { label: 'Tipo de mantenimiento', value: selectedServicio.tipo },
        {
          label: 'Disponibilidad',
          value: selectedServicio.disponibilidad ?? 'Disponible',
        },
        { label: 'Tarifa base', value: formatCurrency(selectedServicio.precioBase) },
        { label: 'Tiempo de mano de obra', value: formatDuration(selectedServicio) },
      ]
    : []

  return (
    <>
      <ModalVer
        isOpen={modalMode === 'view' && Boolean(selectedServicio)}
        onClose={onClose}
        title="Detalles del servicio"
        details={details}
      />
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
