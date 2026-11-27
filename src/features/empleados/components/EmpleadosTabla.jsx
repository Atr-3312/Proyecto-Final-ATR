import {
  FiEdit2,
  FiEye,
  FiSearch,
  FiUserCheck,
  FiUsers,
  FiUserX,
} from "react-icons/fi";
import { StatusBadge } from "../../../shared/components";
import {
  AREAS_EMPLEADO,
  CARGOS_EMPLEADO,
  ESTADOS_EMPLEADO,
  getEmployeeInitials,
} from "../services/empleadosService";

export default function EmpleadosTabla({
  empleados,
  totalEmpleados,
  currentPage,
  pageCount,
  empleadosPerPage,
  onPageChange,
  searchTerm,
  onSearchChange,
  filterArea,
  onAreaChange,
  filterCargo,
  onCargoChange,
  filterStatus,
  onStatusChange,
  onView,
  onEdit,
  onStatusToggle,
}) {
  const firstPageInWindow = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const lastPageInWindow = Math.min(pageCount, firstPageInWindow + 4);
  const visiblePages = Array.from(
    { length: lastPageInWindow - firstPageInWindow + 1 },
    (_, index) => firstPageInWindow + index,
  );
  const firstResult =
    totalEmpleados === 0 ? 0 : (currentPage - 1) * empleadosPerPage + 1;
  const lastResult = Math.min(currentPage * empleadosPerPage, totalEmpleados);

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
          <label htmlFor="empleados-filtro-area" className="sr-only">
            Filtrar por área
          </label>
          <select
            id="empleados-filtro-area"
            value={filterArea}
            onChange={(event) => onAreaChange(event.target.value)}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todas">Área: Todas</option>
            {AREAS_EMPLEADO.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>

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
            {CARGOS_EMPLEADO.map((cargo) => (
              <option key={cargo} value={cargo}>
                {cargo}
              </option>
            ))}
          </select>

          <label htmlFor="empleados-filtro-estado" className="sr-only">
            Filtrar por estado
          </label>
          <select
            id="empleados-filtro-estado"
            value={filterStatus}
            onChange={(event) => onStatusChange(event.target.value)}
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
              <th scope="col" className="px-4 py-3">Cargo / área</th>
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
                        {getEmployeeInitials(empleado.nombre)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-800">
                          {empleado.nombre}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {empleado.codigo}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-700">{empleado.cargo}</p>
                    <p className="text-[11px] text-slate-500">{empleado.area}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={empleado.estado} dot />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(empleado)}
                        aria-label={`Ver ${empleado.nombre}`}
                        title="Ver detalle"
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(empleado)}
                        aria-label={`Editar ${empleado.nombre}`}
                        title="Editar"
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStatusToggle(empleado)}
                        aria-label={
                          empleado.estado === "Activo"
                            ? `Desactivar ${empleado.nombre}`
                            : `Reactivar ${empleado.nombre}`
                        }
                        title={empleado.estado === "Activo" ? "Desactivar" : "Reactivar"}
                        className={`rounded-lg p-2 transition-colors focus:outline-none focus:ring-2 ${
                          empleado.estado === "Activo"
                            ? "text-rose-500 hover:bg-rose-50 hover:text-rose-600 focus:ring-rose-500"
                            : "text-verde-oscuro hover:bg-verde-claro focus:ring-verde-oscuro"
                        }`}
                      >
                        {empleado.estado === "Activo" ? (
                          <FiUserX aria-hidden="true" className="h-4 w-4" />
                        ) : (
                          <FiUserCheck aria-hidden="true" className="h-4 w-4" />
                        )}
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

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:flex-row">
        <p>
          Mostrando {firstResult}-{lastResult} de {totalEmpleados} empleados
        </p>
        {pageCount > 1 && (
          <nav aria-label="Paginación de empleados" className="flex items-center gap-1">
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
