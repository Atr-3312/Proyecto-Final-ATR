import {
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiSearch,
  FiSettings,
  FiTrash2,
} from "react-icons/fi";
import { BotonCrear, Tarjeta } from "@/shared/components";
import EstadoEquipoSelect from "./EstadoEquipoSelect";

const SELECT_CLASS =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

const ICON_BUTTON =
  "rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

const DELETE_BUTTON =
  "rounded-lg bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500";

// Listado de equipos: buscador, filtros, tabla y paginación.
export default function EquiposListadoComponent({
  records,
  totalFiltered,
  searchTerm,
  estadoFiltro,
  empresaFiltro,
  estados,
  empresas,
  page,
  totalPages,
  pageSize,
  pageSizes,
  rangeStart,
  rangeEnd,
  onSearchChange,
  onEstadoChange,
  onEmpresaChange,
  onCambiarEstado,
  onPageChange,
  onPageSizeChange,
  onSelect,
  onEliminar,
  onLimpiar,
  onNuevoEquipo,
  onConfigurarListas,
}) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Hoja de vida de equipos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Expediente técnico, salud y mantenimiento de cada equipo.
          </p>
        </div>

        <BotonCrear entidad="equipo" onClick={onNuevoEquipo} />
      </header>

      <Tarjeta
        className="mt-5 w-full"
        title="Equipos registrados"
        description={`${totalFiltered} equipo${totalFiltered === 1 ? "" : "s"} con los filtros actuales.`}
      >
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center">
          <button
            type="button"
            onClick={onConfigurarListas}
            aria-label="Configurar estados y tipos de equipo"
            title="Configurar listas"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
          >
            <FiSettings size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Configurar</span>
          </button>

          <div className="relative w-full lg:max-w-xs">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Buscar por ID, equipo, cliente, marca o modelo…"
              aria-label="Buscar equipos"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto">
            <select
              value={estadoFiltro}
              onChange={(event) => onEstadoChange(event.target.value)}
              aria-label="Filtrar por estado"
              className={SELECT_CLASS}
            >
              <option value="">Estado: todos</option>
              {estados.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>

            <select
              value={empresaFiltro}
              onChange={(event) => onEmpresaChange(event.target.value)}
              aria-label="Filtrar por empresa"
              className={SELECT_CLASS}
            >
              <option value="">Empresa: todas</option>
              {empresas.map((empresa) => (
                <option key={empresa} value={empresa}>
                  {empresa}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onLimpiar}
              className="self-start px-1 py-1 text-xs font-bold text-verde-oscuro transition-colors hover:text-verde-trans hover:underline sm:self-auto"
            >
              Limpiar
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-verde-claro/70 text-[11px] font-bold tracking-wider text-verde-oscuro">
                <th scope="col" className="px-4 py-3">Equipo</th>
                <th scope="col" className="px-4 py-3">Asignado a</th>
                <th scope="col" className="px-4 py-3">Estado</th>
                <th scope="col" className="px-4 py-3">Último mantenimiento</th>
                <th scope="col" className="px-4 py-3 text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                    No hay equipos que coincidan con los filtros.
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id} className="transition-colors hover:bg-verde-claro/40">
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onSelect(record.id)}
                        className="text-left"
                        aria-label={`Abrir ficha de ${record.nombre}`}
                      >
                        <span className="block text-xs font-bold text-slate-900">
                          {record.nombre}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] font-bold text-slate-400">
                          {record.id}
                        </span>
                      </button>
                    </td>

                    <td className="px-4 py-3 text-xs">
                      <span className="block font-semibold text-slate-800">{record.empresa}</span>
                      <span className="block text-[11px] text-slate-500">{record.planta}</span>
                    </td>

                    <td className="px-4 py-3">
                      <EstadoEquipoSelect
                        value={record.estado}
                        onChange={(estado) => onCambiarEstado(record.id, estado)}
                        estados={estados}
                        ariaLabel={`Cambiar estado de ${record.nombre}`}
                      />
                    </td>

                    <td className="px-4 py-3 text-xs">
                      <span className="block font-semibold text-slate-700">
                        {record.ultimoMantenimiento}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        {record.intervenciones} int.
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelect(record.id)}
                          aria-label={`Ver ficha de ${record.nombre}`}
                          title="Ver ficha"
                          className={ICON_BUTTON}
                        >
                          <FiEye size={16} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onEliminar(record)}
                          aria-label={`Eliminar ${record.nombre}`}
                          title="Eliminar equipo"
                          className={DELETE_BUTTON}
                        >
                          <FiTrash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold text-slate-500" aria-live="polite">
            Mostrando {rangeStart}–{rangeEnd} de {totalFiltered} equipos
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              Filas
              <select
                value={pageSize}
                onChange={(event) => onPageSizeChange(event.target.value)}
                aria-label="Equipos por página"
                className={SELECT_CLASS}
              >
                {pageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>

            <nav className="flex items-center gap-1" aria-label="Paginación de equipos">
              <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                aria-label="Página anterior"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={16} aria-hidden="true" />
              </button>

              <span className="px-2 text-xs font-bold text-slate-600">
                Página {page} de {totalPages}
              </span>

              <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                aria-label="Página siguiente"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </Tarjeta>
    </div>
  );
}
