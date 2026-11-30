import { FiChevronLeft, FiChevronRight, FiEdit2, FiEye, FiInbox, FiSearch } from "react-icons/fi";
import EstadoEntradaSelect from "./EstadoEntradaSelect";
import {
  ESTADOS_ENTRADA,
  TIPOS_ENTRADA,
  formatEntryDate,
  getCantidadTotal,
  getDetalleResumen,
  getEntryOrigin,
  getEquipoLabel,
  getTipoEntradaLabel,
} from "../services/entradasService";

const SELECT_CLASS =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

export default function EntradasTabla({
  entradas,
  totalEntradas,
  currentPage,
  pageCount,
  pageSize,
  pageSizes,
  rangeStart,
  rangeEnd,
  onPageChange,
  onPageSizeChange,
  searchTerm,
  onSearchChange,
  filterTipo,
  onTipoChange,
  filterEstado,
  onEstadoChange,
  onView,
  onEdit,
  onStatusChange,
}) {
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
            placeholder="Buscar por código, cliente, repuesto o equipo..."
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
              <option key={tipo.value} value={tipo.value}>
                {tipo.label}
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
              <th scope="col" className="px-4 py-3">Repuestos</th>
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
                      {getDetalleResumen(entrada)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {getCantidadTotal(entrada)} und. ·{" "}
                      {entrada.equipoId ? getEquipoLabel(entrada.equipoId) : "Sin equipo"}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="max-w-[190px] text-xs text-slate-600">
                      {getTipoEntradaLabel(entrada.tipoEntrada)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <EstadoEntradaSelect
                      value={entrada.estado}
                      onChange={(estado) => onStatusChange(entrada, estado)}
                      ariaLabel={`Cambiar estado de la entrada ${entrada.codigo}`}
                    />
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

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <p className="text-xs font-semibold text-slate-500" aria-live="polite">
          Mostrando {rangeStart}–{rangeEnd} de {totalEntradas} entradas
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            Filas
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(event.target.value)}
              aria-label="Entradas por página"
              className={SELECT_CLASS}
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>

          <nav className="flex items-center gap-1" aria-label="Paginación de entradas">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={16} aria-hidden="true" />
            </button>

            <span className="px-2 text-xs font-bold text-slate-600">
              Página {currentPage} de {pageCount}
            </span>

            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === pageCount}
              aria-label="Página siguiente"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronRight size={16} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
