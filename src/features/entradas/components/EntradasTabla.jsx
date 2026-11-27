import { FiEdit2, FiEye, FiInbox, FiSearch } from "react-icons/fi";
import EntradaEstadoBadge from "./EntradaEstadoBadge";
import {
  ESTADOS_ENTRADA,
  TIPOS_ENTRADA,
  formatEntryDate,
  getEntryOrigin,
} from "../services/entradasService";

export default function EntradasTabla({
  entradas,
  totalEntradas,
  currentPage,
  pageCount,
  entradasPerPage,
  onPageChange,
  searchTerm,
  onSearchChange,
  filterTipo,
  onTipoChange,
  filterEstado,
  onEstadoChange,
  onView,
  onEdit,
}) {
  const firstPageInWindow = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const lastPageInWindow = Math.min(pageCount, firstPageInWindow + 4);
  const visiblePages = Array.from(
    { length: lastPageInWindow - firstPageInWindow + 1 },
    (_, index) => firstPageInWindow + index,
  );
  const firstResult =
    totalEntradas === 0 ? 0 : (currentPage - 1) * entradasPerPage + 1;
  const lastResult = Math.min(currentPage * entradasPerPage, totalEntradas);

  return (
    <section
      aria-label="Listado de entradas"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-verde-claro/40 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-96">
          <FiSearch
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por código, cliente, proveedor o repuesto..."
            aria-label="Buscar entradas"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 text-sm text-slate-600 lg:w-auto lg:justify-end">
          <label htmlFor="entradas-filtro-tipo" className="sr-only">
            Filtrar por tipo
          </label>
          <select
            id="entradas-filtro-tipo"
            value={filterTipo}
            onChange={(event) => onTipoChange(event.target.value)}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Tipo: Todos</option>
            {TIPOS_ENTRADA.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>

          <label htmlFor="entradas-filtro-estado" className="sr-only">
            Filtrar por estado
          </label>
          <select
            id="entradas-filtro-estado"
            value={filterEstado}
            onChange={(event) => onEstadoChange(event.target.value)}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Estado: Todos</option>
            {ESTADOS_ENTRADA.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-4 py-3">Entrada</th>
              <th scope="col" className="px-4 py-3">Origen</th>
              <th scope="col" className="px-4 py-3">Repuesto / equipo</th>
              <th scope="col" className="px-4 py-3">Tipo</th>
              <th scope="col" className="px-4 py-3">Estado</th>
              <th scope="col" className="px-4 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {entradas.length > 0 ? (
              entradas.map((entrada) => (
                <tr key={entrada.id} className="transition-colors hover:bg-verde-claro/40">
                  <td className="px-4 py-3">
                    <p className="font-mono text-xs font-bold text-slate-700">
                      {entrada.codigo}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatEntryDate(entrada.fechaIngreso)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p
                      className="max-w-[190px] truncate text-xs font-semibold text-slate-700"
                      title={getEntryOrigin(entrada)}
                    >
                      {getEntryOrigin(entrada)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="max-w-[240px] truncate font-semibold text-slate-800">
                      {entrada.repuesto}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {entrada.cantidad} und. · {entrada.equipo || "Sin equipo"}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="max-w-[190px] text-xs text-slate-600">
                      {entrada.tipo}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <EntradaEstadoBadge estado={entrada.estado} />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onView(entrada)}
                        aria-label={`Ver entrada ${entrada.codigo}`}
                        title="Ver detalle"
                        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(entrada)}
                        aria-label={`Editar entrada ${entrada.codigo}`}
                        title="Editar"
                        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">
                  <FiInbox className="mx-auto mb-2 h-6 w-6 text-slate-300" aria-hidden="true" />
                  No se encontraron entradas que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:flex-row">
        <p>
          Mostrando {firstResult}-{lastResult} de {totalEntradas} entradas
        </p>
        {pageCount > 1 && (
          <nav aria-label="Paginación de entradas" className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro transition-colors hover:bg-verde-claro disabled:cursor-not-allowed disabled:opacity-40"
            >
              Anterior
            </button>
            {firstPageInWindow > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Ir a la página 1"
                  onClick={() => onPageChange(1)}
                  className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro hover:bg-verde-claro"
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
                aria-current={page === currentPage ? "page" : undefined}
                onClick={() => onPageChange(page)}
                className={`rounded-lg px-2.5 py-1.5 font-semibold transition-colors ${
                  page === currentPage
                    ? "bg-verde-oscuro text-white"
                    : "text-verde-oscuro hover:bg-verde-claro"
                }`}
              >
                {page}
              </button>
            ))}
            {lastPageInWindow < pageCount && (
              <>
                {lastPageInWindow < pageCount - 1 && <span aria-hidden="true">…</span>}
                <button
                  type="button"
                  aria-label={`Ir a la página ${pageCount}`}
                  onClick={() => onPageChange(pageCount)}
                  className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro hover:bg-verde-claro"
                >
                  {pageCount}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === pageCount}
              className="rounded-lg px-2.5 py-1.5 font-semibold text-verde-oscuro transition-colors hover:bg-verde-claro disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
