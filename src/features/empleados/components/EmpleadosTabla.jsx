import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { PiBroomLight } from "react-icons/pi";
import {
  CARGOS,
  ESTADOS_EMPLEADO,
  getEmployeeStatusLabel,
} from "../services/empleadosService";
import EstadoEmpleadoSelect from "./EstadoEmpleadoSelect";

const SELECT_CLASS =
  "rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

export default function EmpleadosTabla({
  empleados,
  totalEmpleados,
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
  filterCargo,
  onCargoChange,
  filterStatus,
  onFilterStatusChange,
  onClear,
  onView,
  onEdit,
  onStatusChange,
  onDelete,
}) {
  return (
    <section
      aria-label="Listado de empleados"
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
            placeholder="Buscar por nombre, documento, cargo o correo..."
            aria-label="Buscar empleados"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 text-sm text-slate-600 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
          <label htmlFor="empleados-filtro-cargo" className="sr-only">
            Filtrar por cargo
          </label>
          <select
            id="empleados-filtro-cargo"
            value={filterCargo}
            onChange={(event) => onCargoChange(event.target.value)}
            aria-label="Filtrar por cargo"
            className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Cargo: Todos</option>
            {CARGOS.filter((cargo) => cargo.estado).map((cargo) => (
              <option key={cargo.id} value={cargo.id}>
                {cargo.nombre}
              </option>
            ))}
          </select>

          <label htmlFor="empleados-filtro-estado" className="sr-only">
            Filtrar por estado
          </label>
          <select
            id="empleados-filtro-estado"
            value={filterStatus}
            onChange={(event) => onFilterStatusChange(event.target.value)}
            aria-label="Filtrar por estado"
            className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Estado: Todos</option>
            {ESTADOS_EMPLEADO.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onClear}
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
            <col className="w-[27%]" />
            <col className="w-[16%]" />
            <col className="w-[23%]" />
            <col className="w-[16%]" />
            <col className="w-[18%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-2 py-2">Empleado</th>
              <th scope="col" className="px-2 py-2">Documento</th>
              <th scope="col" className="px-2 py-2">Cargo</th>
              <th scope="col" className="px-2 py-2">Estado</th>
              <th scope="col" className="px-2 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {empleados.length > 0 ? (
              empleados.map((empleado) => (
                <tr key={empleado.id} className="transition-colors hover:bg-verde-claro/40">
                  <td className="px-2 py-2">
                    <p
                      className="truncate text-slate-800"
                      title={empleado.usuario?.nombre ?? "Sin usuario asignado"}
                    >
                      {empleado.usuario?.nombre ?? "Sin usuario asignado"}
                    </p>
                  </td>
                  <td className="px-2 py-2 text-xs text-slate-700">
                    {empleado.documento}
                  </td>
                  <td className="px-2 py-2">
                    <p
                      className="truncate text-slate-700"
                      title={empleado.cargo?.nombre ?? "Sin cargo"}
                    >
                      {empleado.cargo?.nombre ?? "Sin cargo"}
                    </p>
                  </td>
                  <td className="px-2 py-2">
                    <EstadoEmpleadoSelect
                      value={getEmployeeStatusLabel(empleado.estado)}
                      onChange={(estado) => onStatusChange(empleado, estado)}
                      ariaLabel={`Cambiar estado de ${
                        empleado.usuario?.nombre ?? empleado.codigo
                      }`}
                      className="max-w-full"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(empleado)}
                        aria-label={`Ver ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Ver detalle"
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(empleado)}
                        aria-label={`Editar ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Editar"
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(empleado)}
                        aria-label={`Eliminar ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Eliminar"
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
                <td colSpan={5} className="px-2 py-12 text-center text-sm text-slate-500">
                  <FiUsers className="mx-auto mb-2 h-6 w-6 text-slate-300" aria-hidden="true" />
                  No se encontraron empleados que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
          <p className="text-slate-500" aria-live="polite">
            Mostrando {rangeStart}–{rangeEnd} de {totalEmpleados} empleados
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1 text-slate-500">
              Filas
              <select
                value={pageSize}
                onChange={(event) => onPageSizeChange(event.target.value)}
                aria-label="Empleados por página"
                className={SELECT_CLASS}
              >
                {pageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>

            <nav className="flex items-center gap-0.5" aria-label="Paginación de empleados">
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
