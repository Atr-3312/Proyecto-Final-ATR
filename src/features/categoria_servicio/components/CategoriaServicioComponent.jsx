import { useEffect, useRef } from 'react'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTag,
  FiTrash2,
} from 'react-icons/fi'
import { PiBroomLight } from 'react-icons/pi'
import {
  BotonCrear,
  CampoDato,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
  StatusBadge,
} from '../../../shared/components'
import useCategoriaServicio from '../hooks/useCategoriaServicio'
import { ESTADOS_CATEGORIA_SERVICIO } from '../services/categoriaServicioService'

const SELECT_CLASS =
  'rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20'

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
    : (categorias.currentPage - 1) * categorias.pageSize + 1
  const lastResult = Math.min(
    categorias.currentPage * categorias.pageSize,
    categorias.filteredCategorias.length,
  )

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Categorías de servicios</h1>
            <p className="mt-1 text-sm text-slate-500">
              Organiza el catálogo según el tipo de mantenimiento y consulta los servicios asociados.
            </p>
          </div>
          <BotonCrear
            entidad="categoría"
            onClick={categorias.openCreate}
            className="shrink-0 whitespace-nowrap"
          />
        </header>

        <section aria-label="Listado de categorías de servicios" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
              <FiSearch aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" />
              <input
                type="search"
                value={categorias.searchTerm}
                onChange={(event) => categorias.setSearchTerm(event.target.value)}
                placeholder="Buscar por nombre o descripción..."
                aria-label="Buscar categorías de servicios"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 text-sm text-slate-600 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
              <select
                id="categoria-servicio-estado"
                value={categorias.filterStatus}
                onChange={(event) => categorias.setFilterStatus(event.target.value)}
                aria-label="Filtrar por estado"
                className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                <option value="Todos">Estado: Todos</option>
                {ESTADOS_CATEGORIA_SERVICIO.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>

              <button
                type="button"
                onClick={categorias.clearFilters}
                aria-label="Limpiar filtros"
                title="Limpiar filtros"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
              >
                <PiBroomLight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[22%]" />
                <col className="w-[34%]" />
                <col className="w-[8%]" />
                <col className="w-[18%]" />
                <col className="w-[18%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th className="px-2 py-2">Categoría</th>
                  <th className="px-2 py-2">Descripción</th>
                  <th className="px-2 py-2 text-center">Servicios</th>
                  <th className="px-2 py-2">Estado</th>
                  <th className="px-2 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {categorias.paginatedCategorias.length ? categorias.paginatedCategorias.map((categoria) => {
                  const count = categorias.serviceCounts.get(categoria.nombre) ?? 0
                  return (
                    <tr key={categoria.id} className="transition-colors hover:bg-verde-claro/40">
                      <td className="truncate px-2 py-2 text-slate-700" title={categoria.nombre}>{categoria.nombre}</td>
                      <td className="px-2 py-2 text-xs text-slate-500">
                        <span className="block truncate" title={categoria.descripcion}>{categoria.descripcion || 'Sin descripción'}</span>
                      </td>
                      <td className="px-2 py-2 text-center">
                        <span className="rounded-full bg-verde-claro px-2.5 py-1 text-[11px] font-medium text-verde-oscuro">
                          {count}
                        </span>
                      </td>
                      <td className="px-2 py-2">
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
                      <td className="px-2 py-2">
                        <div className="flex items-center justify-center gap-1">
                          <button type="button" onClick={() => categorias.openView(categoria)} aria-label={`Ver ${categoria.nombre}`} title="Ver detalle" className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                            <FiEye className="h-4 w-4" />
                          </button>
                          <button type="button" onClick={() => categorias.openEdit(categoria)} aria-label={`Editar ${categoria.nombre}`} title="Editar" className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                            <FiEdit2 className="h-4 w-4" />
                          </button>
                          <button type="button" onClick={() => categorias.openDelete(categoria)} aria-label={`Eliminar ${categoria.nombre}`} title="Eliminar" className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                            <FiTrash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                }) : (
                  <tr>
                    <td colSpan={5} className="px-2 py-10 text-center text-sm text-slate-500">
                      No se encontraron categorías que coincidan con la búsqueda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
            <p className="text-slate-500" aria-live="polite">
              Mostrando {firstResult}–{lastResult} de {categorias.filteredCategorias.length} categorías
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1 text-slate-500">
                Filas
                <select
                  value={categorias.pageSize}
                  onChange={(event) => categorias.setPageSize(event.target.value)}
                  aria-label="Categorías por página"
                  className={SELECT_CLASS}
                >
                  {categorias.pageSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
              <nav className="flex items-center gap-0.5" aria-label="Paginación de categorías de servicios">
                <button
                  type="button"
                  onClick={() => categorias.setCurrentPage(categorias.currentPage - 1)}
                  disabled={categorias.currentPage === 1}
                  aria-label="Página anterior"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={14} aria-hidden="true" />
                </button>
                <span className="px-1.5 text-[11px] font-medium text-slate-600">
                  Página {categorias.currentPage} de {categorias.pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => categorias.setCurrentPage(categorias.currentPage + 1)}
                  disabled={categorias.currentPage === categorias.pageCount}
                  aria-label="Página siguiente"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight size={14} aria-hidden="true" />
                </button>
              </nav>
            </div>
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
        title="Ficha de la categoría"
      >
        {categorias.selectedCategoria && (
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-white">
                <FiTag aria-hidden="true" className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-slate-900">
                    {categorias.selectedCategoria.nombre}
                  </p>
                  <StatusBadge status={categorias.selectedCategoria.estado} dot />
                </div>
                <p className="font-mono text-xs text-slate-500">
                  {categorias.selectedCategoria.id}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  Categoría de servicio
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoDato label="Servicios asociados">
                {categorias.serviceCounts.get(categorias.selectedCategoria.nombre) ?? 0}
              </CampoDato>
              <CampoDato label="Estado de la categoría">
                <StatusBadge status={categorias.selectedCategoria.estado} dot />
              </CampoDato>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-[10px] font-bold tracking-wider text-slate-400">
                Descripción
              </p>
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {categorias.selectedCategoria.descripcion || 'Sin descripción adicional.'}
              </p>
            </div>
          </div>
        )}
      </ModalVer>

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