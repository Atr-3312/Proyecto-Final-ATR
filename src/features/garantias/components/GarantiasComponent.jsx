import React, { useState } from 'react'
import GarantiaConfirmacionEliminar from './GarantiaConfirmacionEliminar'
import GarantiaDetalle from './GarantiaDetalle'
import GarantiaFormulario from './GarantiaFormulario'
import GarantiasFiltros from './GarantiasFiltros'
import GarantiasHeader from './GarantiasHeader'
import GarantiasTabla from './GarantiasTabla'
import DashboardHeader from '../../dashboard/components/DashboardHeader'
import Notificacion from '../../../shared/components/Notificacion'
import useGarantias from '../hooks/useGarantias'

export default function GarantiasComponent() {
  const {
    reclamaciones,
    filteredReclamaciones,
    visibleReclamaciones,
    filters,
    isLoading,
    error,
    notification,
    page,
    pageCount,
    pageSize,
    pageSizes,
    setPage,
    setPageSize,
    setSearch,
    setStatusFilter,
    setCategoryFilter,
    setDateRange,
    clearFilters,
    createReclamacion,
    updateReclamacion,
    deleteReclamacion,
    anularReclamacion,
    clearNotification,
  } = useGarantias()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingReclamacion, setEditingReclamacion] = useState(null)
  const [viewingReclamacion, setViewingReclamacion] = useState(null)
  const [deletingReclamacion, setDeletingReclamacion] = useState(null)

  const openCreateForm = () => {
    setEditingReclamacion(null)
    setIsFormOpen(true)
  }

  const openEditForm = (reclamacion) => {
    setEditingReclamacion(reclamacion)
    setViewingReclamacion(null)
    setIsFormOpen(true)
  }

  const openDeleteConfirmation = (reclamacion) => {
    setDeletingReclamacion(reclamacion)
    setViewingReclamacion(null)
  }

  const handleSave = (values) => {
    const saved = editingReclamacion
      ? updateReclamacion(editingReclamacion.id, values)
      : createReclamacion(values)

    if (saved) {
      setIsFormOpen(false)
      setEditingReclamacion(null)
    }
  }

  const handleDelete = () => {
    if (deletingReclamacion && deleteReclamacion(deletingReclamacion.id)) {
      setDeletingReclamacion(null)
    }
  }

  const handleAnular = (motivo) => {
    if (deletingReclamacion && anularReclamacion(deletingReclamacion.id, motivo)) {
      setDeletingReclamacion(null)
    }
  }

  return (
    <div className="min-h-screen flex-1 bg-white">
      <DashboardHeader />
      <div className="mx-auto max-w-[1600px] px-4 sm:px-7">
        <main className="space-y-4 pb-4 pt-4 sm:pt-5">
          <GarantiasHeader onCreate={openCreateForm} />

          <section aria-label="Reclamaciones de garantía" className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <GarantiasFiltros
              filters={filters}
              onSearchChange={setSearch}
              onStatusChange={setStatusFilter}
              onCategoryChange={setCategoryFilter}
              onDateRangeChange={setDateRange}
              onClear={clearFilters}
            />
            {error && (
              <p role="alert" className="m-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </p>
            )}
            {isLoading ? (
              <p role="status" className="px-6 py-12 text-center text-sm text-slate-500">
                Cargando reclamaciones...
              </p>
            ) : (
              <GarantiasTabla
                reclamaciones={visibleReclamaciones}
                totalCount={filteredReclamaciones.length}
                page={page}
                pageCount={pageCount}
                pageSize={pageSize}
                pageSizes={pageSizes}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
                onStatusChange={(reclamacion, estado) =>
                  updateReclamacion(reclamacion.id, { ...reclamacion, estado })
                }
                onView={setViewingReclamacion}
                onEdit={openEditForm}
                onDelete={openDeleteConfirmation}
              />
            )}
          </section>
        </main>
      </div>

      <GarantiaFormulario
        isOpen={isFormOpen}
        reclamacion={editingReclamacion}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSave}
      />
      <GarantiaDetalle
        reclamacion={viewingReclamacion}
        onClose={() => setViewingReclamacion(null)}
        onStatusChange={(reclamacion, estado) => {
          const updated = updateReclamacion(reclamacion.id, { ...reclamacion, estado })
          if (updated) setViewingReclamacion((current) => current ? { ...current, estado } : current)
        }}
      />
      <GarantiaConfirmacionEliminar
        reclamacion={deletingReclamacion}
        onClose={() => setDeletingReclamacion(null)}
        onConfirmDelete={handleDelete}
        onConfirmAnular={handleAnular}
      />
      <Notificacion
        message={notification?.message}
        variant={notification?.variant}
        onClose={clearNotification}
      />
    </div>
  )
}
