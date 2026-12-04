import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { BotonCrear, Notificacion } from '../../../shared/components'
import DashboardHeader from '../../dashboard/components/DashboardHeader'
import useServicios from '../hooks/useServicios'
import ServiciosFiltros from './ServiciosFiltros'
import ServiciosTabla from './ServiciosTabla'
import ServicioFormulario from './ServicioFormulario'
import ServiciosModales from './ServiciosModales'

const SELECT_CLASS =
  'rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20'

const emptyDraft = {
  nombre: '',
  descripcion: '',
  pasosProtocolo: '',
  herramientasRecomendadas: '',
  tipo: 'Preventivo',
  disponibilidad: 'Disponible',
  precioBase: '',
  horas: '',
  minutos: '',
}

export default function ServiciosComponent() {
  const servicios = useServicios()
  const totalFiltered = servicios.filteredServices.length
  const firstResult = totalFiltered
    ? (servicios.currentPage - 1) * servicios.pageSize + 1
    : 0
  const lastResult = Math.min(servicios.currentPage * servicios.pageSize, totalFiltered)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [draft, setDraft] = useState(emptyDraft)
  const [editingId, setEditingId] = useState(null)
  const [selectedServicio, setSelectedServicio] = useState(null)
  const [serviceModalMode, setServiceModalMode] = useState(null)

  const closeForm = () => {
    setDraft(emptyDraft)
    setEditingId(null)
    setIsFormOpen(false)
  }

  const openNewService = () => {
    setDraft(emptyDraft)
    setEditingId(null)
    setIsFormOpen(true)
  }

  const updateDraft = (event) => {
    const { name, value } = event.target
    setDraft((current) => ({ ...current, [name]: value }))
  }

  const editServicio = (servicio) => {
    setEditingId(servicio.id)
    setIsFormOpen(true)
    setDraft({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion ?? '',
      pasosProtocolo: (servicio.pasosProtocolo ?? []).join('\n'),
      herramientasRecomendadas: (servicio.herramientasRecomendadas ?? []).join('\n'),
      tipo: servicio.tipo,
      disponibilidad: servicio.disponibilidad ?? 'Disponible',
      precioBase: String(servicio.precioBase),
      horas: String(servicio.horas),
      minutos: String(servicio.minutos),
    })
  }

  const viewServicio = (servicio) => {
    setSelectedServicio(servicio)
    setServiceModalMode('view')
  }

  const requestDeleteServicio = (servicio) => {
    setSelectedServicio(servicio)
    setServiceModalMode('delete')
  }

  const closeServiceModal = () => {
    setSelectedServicio(null)
    setServiceModalMode(null)
  }

  const confirmDeleteServicio = () => {
    if (!selectedServicio) return
    if (servicios.deleteServicio(selectedServicio.id)) closeServiceModal()
  }

  const saveServicio = (event) => {
    event.preventDefault()
    const saved = editingId
      ? servicios.updateServicio(editingId, draft)
      : servicios.createServicio(draft)

    if (saved) closeForm()
  }

  return (
    <div className="min-h-screen flex-1 bg-white">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Gestión de servicios
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Registra los mantenimientos que ofreces, con su precio base y tiempo estimado.
            </p>
          </div>
          <BotonCrear entidad="servicio" onClick={openNewService} />
        </header>

        {servicios.error && (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {servicios.error}
          </p>
        )}

        <section aria-label="Servicios registrados" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ServiciosFiltros
            search={servicios.search}
            tipoFilter={servicios.tipoFilter}
            disponibilidadFilter={servicios.disponibilidadFilter}
            onSearchChange={servicios.setSearch}
            onTypeChange={servicios.setTipoFilter}
            onDisponibilidadChange={servicios.setDisponibilidadFilter}
            onClearFilters={servicios.clearFilters}
          />
          {servicios.isLoading ? (
            <p role="status" className="px-6 py-12 text-center text-sm text-slate-500">
              Cargando servicios...
            </p>
          ) : (
            <ServiciosTabla
              servicios={servicios.paginatedServices}
              search={servicios.search}
              onView={viewServicio}
              onEdit={editServicio}
              onDelete={requestDeleteServicio}
              onAvailabilityChange={servicios.changeServiceAvailability}
            />
          )}
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
            <p className="text-slate-500" aria-live="polite">
              {totalFiltered > 0
                ? `Mostrando ${firstResult}–${lastResult} de ${totalFiltered} servicios`
                : 'Mostrando 0 servicios'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1 text-slate-500">
                Filas
                <select
                  value={servicios.pageSize}
                  onChange={(event) => servicios.setPageSize(event.target.value)}
                  aria-label="Servicios por página"
                  className={SELECT_CLASS}
                >
                  {servicios.pageSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
              <nav className="flex items-center gap-0.5" aria-label="Paginación de servicios">
                <button
                  type="button"
                  onClick={() => servicios.setCurrentPage(servicios.currentPage - 1)}
                  disabled={servicios.currentPage === 1}
                  aria-label="Página anterior"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={14} aria-hidden="true" />
                </button>
                <span className="px-1.5 text-[11px] font-medium text-slate-600">
                  Página {servicios.currentPage} de {servicios.pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => servicios.setCurrentPage(servicios.currentPage + 1)}
                  disabled={servicios.currentPage === servicios.pageCount}
                  aria-label="Página siguiente"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight size={14} aria-hidden="true" />
                </button>
              </nav>
            </div>
          </footer>
        </section>
      </main>
      <ServiciosModales
        modalMode={serviceModalMode}
        selectedServicio={selectedServicio}
        onClose={closeServiceModal}
        onDelete={confirmDeleteServicio}
      />
      <ServicioFormulario
        isOpen={isFormOpen}
        draft={draft}
        isEditing={Boolean(editingId)}
        onChange={updateDraft}
        onSubmit={saveServicio}
        onCancel={closeForm}
      />
      <Notificacion
        message={servicios.notification?.message}
        variant={servicios.notification?.variant}
        onClose={servicios.clearNotification}
      />
    </div>
  )
}
