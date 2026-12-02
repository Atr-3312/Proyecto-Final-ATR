import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { Notificacion } from '../../../shared/components'
import DashboardHeader from '../../dashboard/components/DashboardHeader'
import useServicios from '../hooks/useServicios'
import ServiciosFiltros from './ServiciosFiltros'
import ServiciosTabla from './ServiciosTabla'
import ServicioFormulario from './ServicioFormulario'
import ServiciosModales from './ServiciosModales'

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
    ? (servicios.currentPage - 1) * servicios.serviciosPerPage + 1
    : 0
  const lastResult = Math.min(servicios.currentPage * servicios.serviciosPerPage, totalFiltered)
  const firstPageInWindow = Math.max(
    1,
    Math.min(servicios.currentPage - 2, servicios.pageCount - 4),
  )
  const lastPageInWindow = Math.min(servicios.pageCount, firstPageInWindow + 4)
  const visiblePages = Array.from(
    { length: lastPageInWindow - firstPageInWindow + 1 },
    (_, index) => firstPageInWindow + index,
  )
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
    <div className="servicios-page">
      <DashboardHeader />
      <main className="servicios-page-content">
        <div className="servicios-page-heading">
          <div>
            <h1>
              Gestión de Servicios
            </h1>
            <p>
              Registra los mantenimientos que ofreces, con su precio base y tiempo estimado.
            </p>
          </div>
          <button
            type="button"
            onClick={openNewService}
            className="servicios-new-button inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#0f5d3a] px-4 font-semibold text-white transition-colors hover:bg-[#0b4a2e] focus:outline-none focus:ring-2 focus:ring-[#0f5d3a] focus:ring-offset-2"
          >
            <FiPlus aria-hidden="true" />
            Nuevo servicio
          </button>
        </div>

        {servicios.error && (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {servicios.error}
          </p>
        )}

        <section aria-label="Servicios registrados" className="servicios-results-card">
          <ServiciosFiltros
            search={servicios.search}
            tipoFilter={servicios.tipoFilter}
            resultCount={servicios.filteredServices.length}
            hasFilters={Boolean(servicios.search.trim() || servicios.tipoFilter)}
            onSearchChange={servicios.setSearch}
            onTypeChange={servicios.setTipoFilter}
            onClearFilters={servicios.clearFilters}
          />
          {servicios.isLoading ? (
            <p role="status" className="px-5 py-10 text-center text-sm text-[#4d5f56]">
              Cargando servicios...
            </p>
          ) : (
            <ServiciosTabla
              servicios={servicios.paginatedServices}
              search={servicios.search}
              onView={viewServicio}
              onEdit={editServicio}
              onDelete={requestDeleteServicio}
            />
          )}
          <footer className="servicios-results-footer">
            <span>
              {totalFiltered > 0
                ? `Mostrando ${firstResult}-${lastResult} de ${totalFiltered} servicios`
                : 'Mostrando 0 servicios'}
            </span>
            {servicios.pageCount > 1 && (
              <nav className="servicios-pagination" aria-label="Paginación de servicios">
                <button
                  type="button"
                  onClick={() => servicios.setCurrentPage(servicios.currentPage - 1)}
                  disabled={servicios.currentPage === 1}
                >
                  Anterior
                </button>
                {firstPageInWindow > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Ir a la página 1"
                      onClick={() => servicios.setCurrentPage(1)}
                    >
                      1
                    </button>
                    {firstPageInWindow > 2 && <span aria-hidden="true">…</span>}
                  </>
                )}
                {visiblePages.map((page) => (
                  <button
                    key={page}
                    type="button"
                    aria-label={`Ir a la página ${page}`}
                    aria-current={page === servicios.currentPage ? 'page' : undefined}
                    onClick={() => servicios.setCurrentPage(page)}
                    className={page === servicios.currentPage ? 'is-current' : ''}
                  >
                    {page}
                  </button>
                ))}
                {lastPageInWindow < servicios.pageCount && (
                  <>
                    {lastPageInWindow < servicios.pageCount - 1 && (
                      <span aria-hidden="true">…</span>
                    )}
                    <button
                      type="button"
                      aria-label={`Ir a la página ${servicios.pageCount}`}
                      onClick={() => servicios.setCurrentPage(servicios.pageCount)}
                    >
                      {servicios.pageCount}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => servicios.setCurrentPage(servicios.currentPage + 1)}
                  disabled={servicios.currentPage === servicios.pageCount}
                >
                  Siguiente
                </button>
              </nav>
            )}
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
