import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { PiBroomLight } from "react-icons/pi";
import {
  ESTADOS_USUARIO,
  getUserInitials,
  ROLES_USUARIO,
} from "../services/usuariosService";

const SELECT_CLASS =
  "rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

function UserStatusSelect({ user, onChange }) {
  const isActive = user.status === "Activo";

  return (
    <select
      value={user.status}
      onChange={(event) => onChange(user.id, event.target.value)}
      aria-label={`Estado de ${user.name}`}
      title={`Cambiar estado de ${user.name}`}
      className={`w-auto max-w-full cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${
        isActive
          ? "border-verde-oscuro/30 bg-verde-claro text-verde-oscuro"
          : "border-rose-200 bg-rose-50 text-rose-700"
      }`}
    >
      {ESTADOS_USUARIO.map((status) => (
        <option key={status} value={status} className="bg-white text-slate-800">
          {status}
        </option>
      ))}
    </select>
  );
}

export default function UsuariosTabla({
  users,
  totalUsers,
  currentPage,
  pageCount,
  usersPerPage,
  pageSizes,
  onPageChange,
  onPageSizeChange,
  searchTerm,
  onSearchChange,
  filterStatus,
  onStatusChange,
  filterRole,
  onRoleChange,
  onClear,
  onUserStatusChange,
  onView,
  onEdit,
  onDelete,
}) {
  const firstResult =
    totalUsers === 0 ? 0 : (currentPage - 1) * usersPerPage + 1;
  const lastResult = Math.min(currentPage * usersPerPage, totalUsers);

  return (
    <section
      aria-label="Listado de usuarios"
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
            placeholder="Buscar por nombre o correo..."
            aria-label="Buscar usuarios"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 text-sm text-slate-600 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
          <select
            id="usuarios-filtro-estado"
            aria-label="Filtrar por estado"
            value={filterStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Estado: Todos</option>
            {ESTADOS_USUARIO.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <select
            id="usuarios-filtro-rol"
            aria-label="Filtrar por rol"
            value={filterRole}
            onChange={(event) => onRoleChange(event.target.value)}
            className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
          >
            <option value="Todos">Rol: Todos</option>
            {ROLES_USUARIO.map((role) => (
              <option key={role} value={role}>
                {role}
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
            <col className="w-[40%]" />
            <col className="w-[24%]" />
            <col className="w-[16%]" />
            <col className="w-[20%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
              <th scope="col" className="px-2 py-2">
                Usuario
              </th>
              <th scope="col" className="px-2 py-2">
                Rol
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
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-verde-claro/40"
                >
                  <td className="px-2 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 cursor-default select-none items-center justify-center rounded-lg bg-verde-claro text-[11px] font-bold text-verde-oscuro"
                      >
                        {getUserInitials(user.name)}
                      </span>
                      <p
                        className="min-w-0 truncate text-slate-800"
                        title={`${user.name} · ${user.email}`}
                      >
                        {user.name}
                      </p>
                    </div>
                  </td>
                  <td className="px-2 py-2">
                    <span className="inline-flex max-w-full truncate rounded-full border border-verde-oscuro/10 bg-verde-claro px-2.5 py-1 text-[11px] font-medium text-verde-oscuro">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-2 py-2">
                    <UserStatusSelect
                      user={user}
                      onChange={onUserStatusChange}
                    />
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        aria-label={`Ver detalles de ${user.name}`}
                        onClick={() => onView(user)}
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Editar ${user.name}`}
                        onClick={() => onEdit(user)}
                        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                      >
                        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Eliminar ${user.name}`}
                        onClick={() => onDelete(user)}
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
                  No se encontraron usuarios que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
        <p className="text-slate-500" aria-live="polite">
          Mostrando {firstResult}–{lastResult} de {totalUsers} usuarios
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1 text-slate-500">
            Filas
            <select
              value={usersPerPage}
              onChange={(event) => onPageSizeChange(event.target.value)}
              aria-label="Usuarios por página"
              className={SELECT_CLASS}
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>

          <nav className="flex items-center gap-0.5" aria-label="Paginación de usuarios">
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
