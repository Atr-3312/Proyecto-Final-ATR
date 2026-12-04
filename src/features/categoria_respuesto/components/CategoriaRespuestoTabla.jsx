import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiLayers,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { PiBroomLight } from "react-icons/pi";
import { ESTADOS_CATEGORIA } from "../services/categoriaRespuestoService";

const SELECT_CLASS =
  "rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

function CategoriaStatusSelect({ categoria, onChange }) {
  const isActive = categoria.status === "Activo";

  return (
    <select
      value={categoria.status}
      onChange={(event) => onChange(categoria.id, event.target.value)}
      aria-label={`Estado de ${categoria.name}`}
      title={`Cambiar estado de ${categoria.name}`}
      className={`w-auto max-w-full cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${
        isActive
          ? "border-verde-oscuro/30 bg-verde-claro text-verde-oscuro"
          : "border-rose-200 bg-rose-50 text-rose-700"
      }`}
    >
      {ESTADOS_CATEGORIA.map((status) => (
        <option key={status} value={status} className="bg-white text-slate-800">
          {status}
        </option>
      ))}
    </select>
  );
}

export default function CategoriaRespuestoTabla({
  categorias,
  totalCategorias,
  currentPage,
  pageCount,
  categoriasPerPage,
  pageSizes,
  onPageChange,
  onPageSizeChange,
  searchTerm,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  onClearFilters,
  onCategoriaStatusChange,
  onView,
  onEdit,
  onDelete,
}) {
  const firstResult =
    totalCategorias === 0 ? 0 : (currentPage - 1) * categoriasPerPage + 1;
  const lastResult = Math.min(
    currentPage * categoriasPerPage,
    totalCategorias,
  );

  return (
    <section
      aria-label="Listado de categorías de repuestos"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
          <FiSearch
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por nombre o descripción..."
            aria-label="Buscar categorías de repuestos"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 text-sm text-slate-600 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
          <select
            id="categorias-filtro-estado"
            value={filterStatus}
            onChange={(event) => onFilterStatusChange(event.target.value)}
            aria-label="Filtrar por estado"
            className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Estado: Todos</option>
            {ESTADOS_CATEGORIA.map((status) => (
              <option key={status} value={status}>
                {status}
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

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[38%]" />
            <col className="w-[14%]" />
            <col className="w-[18%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-2 py-2">
                Categoría
              </th>
              <th scope="col" className="px-2 py-2">
                Descripción
              </th>
              <th scope="col" className="px-2 py-2">
                Estado
              </th>
              <th scope="col" className="px-2 py-2 text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {categorias.length > 0 ? (
              categorias.map((categoria) => (
                <tr
                  key={categoria.id}
                  className="transition-colors hover:bg-verde-claro/40"
                >
                  <td className="px-2 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-verde-oscuro/10 bg-verde-claro text-verde-oscuro"
                      >
                        <FiLayers className="h-4 w-4" />
                      </span>
                      <span
                        className="min-w-0 truncate text-slate-700"
                        title={categoria.name}
                      >
                        {categoria.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-2 text-xs text-slate-500">
                    <span
                      className="block truncate"
                      title={categoria.description}
                    >
                      {categoria.description || "Sin descripción"}
                    </span>
                  </td>
                  <td className="px-2 py-2">
                    <CategoriaStatusSelect
                      categoria={categoria}
                      onChange={onCategoriaStatusChange}
                    />
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(categoria)}
                        aria-label={`Ver ${categoria.name}`}
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(categoria)}
                        aria-label={`Editar ${categoria.name}`}
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(categoria)}
                        aria-label={`Eliminar ${categoria.name}`}
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                      >
                        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-2 py-10 text-center text-sm text-slate-500"
                >
                  No se encontraron categorías que coincidan con la búsqueda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
        <p className="text-slate-500" aria-live="polite">
          Mostrando {firstResult}–{lastResult} de {totalCategorias} categorías
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1 text-slate-500">
            Filas
            <select
              value={categoriasPerPage}
              onChange={(event) => onPageSizeChange(event.target.value)}
              aria-label="Categorías por página"
              className={SELECT_CLASS}
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <nav
            aria-label="Paginación de categorías de repuestos"
            className="flex items-center gap-0.5"
          >
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={14} aria-hidden="true" />
            </button>
            <span className="px-1.5 text-[11px] font-medium text-slate-600">
              Página {currentPage} de {pageCount}
            </span>
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === pageCount}
              aria-label="Página siguiente"
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronRight size={14} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
