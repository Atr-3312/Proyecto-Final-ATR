import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import {
  CARGOS,
  ESTADOS_EMPLEADO,
  getEmployeeInitials,
  getEmployeeStatusLabel,
  getRoleName,
} from "../services/empleadosService";
import EstadoEmpleadoSelect from "./EstadoEmpleadoSelect";

const SELECT_CLASS =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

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
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-verde-claro/40 p-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:w-96">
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
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 text-sm text-slate-600 xl:w-auto xl:justify-end">
          <label htmlFor="empleados-filtro-cargo" className="sr-only">
            Filtrar por cargo
          </label>
          <select
            id="empleados-filtro-cargo"
            value={filterCargo}
            onChange={(event) => onCargoChange(event.target.value)}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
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
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Estado: Todos</option>
            {ESTADOS_EMPLEADO.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-4 py-3">Empleado</th>
              <th scope="col" className="px-4 py-3">Cargo</th>
              <th scope="col" className="px-4 py-3">Estado</th>
              <th scope="col" className="px-4 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {empleados.length > 0 ? (
              empleados.map((empleado) => (
                <tr key={empleado.id} className="transition-colors hover:bg-verde-claro/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-verde-claro text-xs font-bold text-verde-oscuro">
                        {getEmployeeInitials(empleado.usuario?.nombre)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-800">
                          {empleado.usuario?.nombre ?? "Sin usuario asignado"}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {empleado.codigo}
                          {empleado.usuario?.identificador
                            ? ` · ${empleado.usuario.identificador}`
                            : ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-700">
                      {empleado.cargo?.nombre ?? "Sin cargo"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {getRoleName(empleado.usuario?.rolId)} · {empleado.documento}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <EstadoEmpleadoSelect
                      value={getEmployeeStatusLabel(empleado.estado)}
                      onChange={(estado) => onStatusChange(empleado, estado)}
                      ariaLabel={`Cambiar estado de ${
                        empleado.usuario?.nombre ?? empleado.codigo
                      }`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onView(empleado)}
                        aria-label={`Ver ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Ver detalle"
                        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(empleado)}
                        aria-label={`Editar ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Editar"
                        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(empleado)}
                        aria-label={`Eliminar ${empleado.usuario?.nombre ?? empleado.codigo}`}
                        title="Eliminar"
                        className="rounded-lg bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                      >
                        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-sm text-slate-500">
                  <FiUsers className="mx-auto mb-2 h-6 w-6 text-slate-300" aria-hidden="true" />
                  No se encontraron empleados que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold text-slate-500" aria-live="polite">
            Mostrando {rangeStart}–{rangeEnd} de {totalEmpleados} empleados
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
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

            <nav className="flex items-center gap-1" aria-label="Paginación de empleados">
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
