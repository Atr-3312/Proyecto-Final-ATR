import { useEffect, useRef } from 'react'
import { FiChevronDown, FiEdit2, FiEye, FiSearch, FiTrash2 } from 'react-icons/fi'
import {
  BotonCrear,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
  StatusBadge,
} from '../../../shared/components'
import useCategoriaServicio from '../hooks/useCategoriaServicio'
import { ESTADOS_CATEGORIA_SERVICIO } from '../services/categoriaServicioService'

const inputClassName =
  'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro'

export default function CategoriaServicioComponent() {
  const categorias = useCategoriaServicio()
  const descriptionRef = useRef(null)

  useEffect(() => {
    if (descriptionRef.current) {
      descriptionRef.current.style.height = 'auto'
      descriptionRef.current.style.height = `${descriptionRef.current.scrollHeight}px`
    }
  }, [categorias.formData.descripcion, categorias.modalMode])

  const firstResult = categorias.filteredCategorias.length === 0
    ? 0
    : (categorias.currentPage - 1) * categorias.categoriasPerPage + 1
  const lastResult = Math.min(
    categorias.currentPage * categorias.categoriasPerPage,
    categorias.filteredCategorias.length,
  )

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Categorías de servicios</h1>
            <p className="mt-1 text-sm text-slate-500">
              Organiza el catálogo según el tipo de mantenimiento y consulta los servicios asociados.
            </p>
          </div>
          <BotonCrear entidad="categoría" onClick={categorias.openCreate} />
        </header>

        <section aria-label="Listado de categorías de servicios" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-slate-200 bg-verde-claro/40 p-4 sm:flex-row">
            <div className="relative w-full sm:w-96">
              <FiSearch aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" />
              <input
                type="search"
                value={categorias.searchTerm}
                onChange={(event) => categorias.setSearchTerm(event.target.value)}
                placeholder="Buscar por nombre o descripción..."
                aria-label="Buscar categorías de servicios"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full items-center justify-end gap-2 text-sm text-slate-600 sm:w-auto">
              <label htmlFor="categoria-servicio-estado">Estado:</label>
              <select
                id="categoria-servicio-estado"
                value={categorias.filterStatus}
                onChange={(event) => categorias.setFilterStatus(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="Todos">Todos</option>
                {ESTADOS_CATEGORIA_SERVICIO.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Descripción</th>
                  <th className="px-4 py-3 text-center">Servicios</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {categorias.paginatedCategorias.length ? categorias.paginatedCategorias.map((categoria) => {
                  const count = categorias.serviceCounts.get(categoria.nombre) ?? 0
                  return (
                    <tr key={categoria.id} className="transition-colors hover:bg-verde-claro/40">
                      <td className="px-4 py-3 font-semibold text-slate-900">{categoria.nombre}</td>
                      <td className="max-w-md px-4 py-3 text-slate-500">
                        <span className="block truncate" title={categoria.descripcion}>{categoria.descripcion || 'Sin descripción'}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="rounded-full bg-verde-claro px-2.5 py-1 text-xs font-bold text-verde-oscuro">
                          {count}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="relative inline-flex shrink-0 items-center">
                          <select
                            value={categoria.estado}
                            onChange={(event) => categorias.changeCategoriaStatus(categoria.id, event.target.value)}
                            aria-label={`Estado de ${categoria.nombre}`}
                            title={`Cambiar estado de ${categoria.nombre}`}
                            className={`w-auto cursor-pointer appearance-none rounded-full border px-2.5 py-1 pr-6 text-[11px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-verde-oscuro/30 ${
                              categoria.estado === 'Activo'
                                ? 'border-verde-oscuro/30 bg-verde-claro text-verde-oscuro'
                                : 'border-rose-200 bg-rose-50 text-rose-700'
                            }`}
                          >
                            {ESTADOS_CATEGORIA_SERVICIO.map((estado) => (
                              <option key={estado} value={estado} className="bg-white text-slate-800">{estado}</option>
                            ))}
                          </select>
                          <FiChevronDown aria-hidden="true" className="pointer-events-none absolute right-1.5 h-3 w-3" />
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button type="button" onClick={() => categorias.openView(categoria)} aria-label={`Ver ${categoria.nombre}`} className="rounded-lg bg-verde-claro p-2 text-verde-oscuro hover:bg-verde-oscuro hover:text-white">
                            <FiEye />
                          </button>
                          <button type="button" onClick={() => categorias.openEdit(categoria)} aria-label={`Editar ${categoria.nombre}`} className="rounded-lg bg-verde-claro p-2 text-verde-oscuro hover:bg-verde-oscuro hover:text-white">
                            <FiEdit2 />
                          </button>
                          <button type="button" onClick={() => categorias.openDelete(categoria)} aria-label={`Eliminar ${categoria.nombre}`} className="rounded-lg bg-rose-50 p-2 text-rose-600 hover:bg-rose-600 hover:text-white">
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                }) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-500">
                      No se encontraron categorías que coincidan con la búsqueda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:flex-row">
            <p>Mostrando {firstResult}-{lastResult} de {categorias.filteredCategorias.length} categorías</p>
            {categorias.pageCount > 1 && (
              <nav aria-label="Paginación de categorías de servicios" className="flex gap-1">
                <button type="button" onClick={() => categorias.setCurrentPage(categorias.currentPage - 1)} disabled={categorias.currentPage === 1} className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro disabled:opacity-40">Anterior</button>
                {Array.from({ length: categorias.pageCount }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => categorias.setCurrentPage(page)}
                    aria-current={page === categorias.currentPage ? 'page' : undefined}
                    className={`rounded-lg px-2.5 py-1.5 font-semibold ${page === categorias.currentPage ? 'bg-verde-oscuro text-white' : 'text-verde-oscuro hover:bg-verde-claro'}`}
                  >
                    {page}
                  </button>
                ))}
                <button type="button" onClick={() => categorias.setCurrentPage(categorias.currentPage + 1)} disabled={categorias.currentPage === categorias.pageCount} className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro disabled:opacity-40">Siguiente</button>
              </nav>
            )}
          </div>
        </section>
      </main>

      <ModalFormulario
        isOpen={categorias.modalMode === 'create' || categorias.modalMode === 'edit'}
        onClose={categorias.closeModal}
        onSubmit={categorias.saveCategoria}
        title={categorias.modalMode === 'create' ? 'Crear categoría' : 'Editar categoría'}
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-500">Los campos marcados con <span className="font-semibold text-rose-600">*</span> son obligatorios.</p>
          <div>
            <label htmlFor="categoria-servicio-nombre" className="mb-1 block text-sm font-semibold text-slate-700">Nombre <span className="text-rose-600">*</span></label>
            <input id="categoria-servicio-nombre" required value={categorias.formData.nombre} onChange={(event) => categorias.setFormData({ ...categorias.formData, nombre: event.target.value })} placeholder="Ej. Mantenimiento eléctrico" className={inputClassName} />
          </div>
          <div>
            <label htmlFor="categoria-servicio-descripcion" className="mb-1 block text-sm font-semibold text-slate-700">Descripción</label>
            <textarea ref={descriptionRef} id="categoria-servicio-descripcion" rows={3} value={categorias.formData.descripcion} onChange={(event) => categorias.setFormData({ ...categorias.formData, descripcion: event.target.value })} placeholder="Describe qué tipo de servicios agrupa esta categoría..." className={`${inputClassName} min-h-[7rem] resize-none overflow-hidden`} />
          </div>
          <div>
            <label htmlFor="categoria-servicio-modal-estado" className="mb-1 block text-sm font-semibold text-slate-700">Estado</label>
            <select id="categoria-servicio-modal-estado" value={categorias.formData.estado} onChange={(event) => categorias.setFormData({ ...categorias.formData, estado: event.target.value })} className={inputClassName}>
              {ESTADOS_CATEGORIA_SERVICIO.map((estado) => (
                <option key={estado} value={estado}>{estado}</option>
              ))}
            </select>
          </div>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={categorias.modalMode === 'view' && Boolean(categorias.selectedCategoria)}
        onClose={categorias.closeModal}
        title="Detalles de la categoría"
        details={categorias.selectedCategoria ? [
          { label: 'Nombre', value: categorias.selectedCategoria.nombre, valueClassName: 'font-semibold' },
          { label: 'Estado', value: <StatusBadge status={categorias.selectedCategoria.estado} dot /> },
          { label: 'Servicios asociados', value: String(categorias.serviceCounts.get(categorias.selectedCategoria.nombre) ?? 0) },
          { label: 'Descripción', value: categorias.selectedCategoria.descripcion || 'Sin descripción adicional.', fullWidth: true },
        ] : []}
      />

      <ModalEliminar
        isOpen={categorias.modalMode === 'delete' && Boolean(categorias.selectedCategoria)}
        onClose={categorias.closeModal}
        onConfirm={categorias.deleteCategoria}
        title="¿Eliminar categoría?"
      >
        {categorias.selectedCategoria && (
          <p className="text-sm leading-6 text-slate-600">
            Estás a punto de eliminar la categoría <strong className="text-slate-800">{categorias.selectedCategoria.nombre}</strong>.
            Esta acción no se puede deshacer.
          </p>
        )}
      </ModalEliminar>

      <Notificacion
        key={categorias.notification?.id}
        message={categorias.notification?.message}
        variant={categorias.notification?.variant}
        onClose={categorias.clearNotification}
      />
    </>
  )
}