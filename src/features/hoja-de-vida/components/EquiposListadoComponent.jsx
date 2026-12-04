import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiSettings,
  FiTrash2,
} from "react-icons/fi";
import { PiBroomLight } from "react-icons/pi";
import { BotonCrear } from "@/shared/components";
import EstadoEquipoSelect from "./EstadoEquipoSelect";

const MESES_CORTOS = {
  ene: "01",
  feb: "02",
  mar: "03",
  abr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  ago: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dic: "12",
};

function formatearFechaCorta(fecha) {
  const valor = String(fecha ?? "").trim();
  if (!valor) return "Sin fecha";

  const [dia, mes, anio] = valor.split(/\s+/);
  const numeroMes = MESES_CORTOS[mes?.toLocaleLowerCase("es").slice(0, 3)];
  if (!numeroMes || !anio) return valor;

  return `${String(dia).padStart(2, "0")}/${numeroMes}/${anio}`;
}

const SELECT_CLASS =
  "rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

const FILTER_CLASS =
  "h-10 w-auto max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20";

const ICON_BUTTON =
  "rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

const DELETE_BUTTON =
  "rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500";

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
  onEditar,
  onEliminar,
  onLimpiar,
  onNuevoEquipo,
  onConfigurarListas,
}) {
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-2 px-4 py-3 md:px-8 md:py-4">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Hoja de vida de equipos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Consulta el estado, la ubicación y el historial de mantenimiento de los equipos.
          </p>
        </div>

        <div className="flex shrink-0 justify-end">
          <BotonCrear entidad="equipo" onClick={onNuevoEquipo} />
        </div>
      </header>

      <section
        aria-label="Listado de equipos"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center">
          <div className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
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
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
            />
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:flex-nowrap">
            <select
              value={estadoFiltro}
              onChange={(event) => onEstadoChange(event.target.value)}
              aria-label="Filtrar por estado"
              className={FILTER_CLASS}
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
              className={FILTER_CLASS}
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
              aria-label="Limpiar filtros"
              title="Limpiar filtros"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
            >
              <PiBroomLight size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onConfigurarListas}
            aria-label="Configurar estados y tipos de equipo"
            title="Configurar listas"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20 md:-mr-2 md:self-auto"
          >
            <FiSettings size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[24%]" />
              <col className="w-[20%]" />
              <col className="w-[22%]" />
              <col className="w-[12%]" />
              <col className="w-[22%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                <th scope="col" className="px-2 py-2">Equipo</th>
                <th scope="col" className="px-2 py-2">Asignado a</th>
                <th scope="col" className="px-2 py-2">Estado</th>
                <th scope="col" className="px-2 py-2">Último mantenimiento</th>
                <th scope="col" className="px-2 py-2 text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-2 py-10 text-center text-sm text-slate-500">
                    No hay equipos que coincidan con los filtros.
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id} className="transition-colors hover:bg-verde-claro/40">
                    <td className="px-2 py-2">
                      <button
                        type="button"
                        onClick={() => onSelect(record.id)}
                        className="block w-full truncate text-left text-slate-800"
                        title={`${record.nombre} (${record.id})`}
                        aria-label={`Abrir ficha de ${record.nombre}`}
                      >
                        {record.nombre}
                      </button>
                    </td>

                    <td className="px-2 py-2">
                      <span
                        className="block truncate text-slate-700"
                        title={`${record.empresa} · ${record.planta}`}
                      >
                        {record.empresa}
                      </span>
                    </td>

                    <td className="px-2 py-2">
                      <EstadoEquipoSelect
                        value={record.estado}
                        onChange={(estado) => onCambiarEstado(record.id, estado)}
                        estados={estados}
                        ariaLabel={`Cambiar estado de ${record.nombre}`}
                        className="max-w-full"
                      />
                    </td>

                    <td
                      className="whitespace-nowrap px-2 py-2 text-xs text-slate-700"
                      title={`${record.ultimoMantenimiento} · ${record.intervenciones} intervenciones`}
                    >
                      {formatearFechaCorta(record.ultimoMantenimiento)}
                    </td>

                    <td className="px-2 py-2">
                      <div className="flex items-center justify-center gap-1">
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
                          onClick={() => onEditar(record)}
                          aria-label={`Editar ${record.nombre}`}
                          title="Editar equipo"
                          className={ICON_BUTTON}
                        >
                          <FiEdit2 size={16} aria-hidden="true" />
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

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
          <p className="text-slate-500" aria-live="polite">
            Mostrando {rangeStart}–{rangeEnd} de {totalFiltered} equipos
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1 text-slate-500">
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

            <nav className="flex items-center gap-0.5" aria-label="Paginación de equipos">
              <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                aria-label="Página anterior"
                className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={14} aria-hidden="true" />
              </button>

              <span className="px-1.5 text-[11px] font-medium text-slate-600">
                Página {page} de {totalPages}
              </span>

              <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                aria-label="Página siguiente"
                className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={14} aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
