import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTrash2,
  FiUser,
} from 'react-icons/fi';
import { PiBroomLight } from 'react-icons/pi';
import {
  BotonCrear,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
  StatusBadge,
} from '../../../shared/components';
import useClientes from '../hooks/useClientes';
import { clientStatuses } from '../services/clientesService';

const SELECT_CLASS =
  'rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20';

const inputClassName = 'mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20';

const clientStatusStyles = {
  Activo: 'border-verde-oscuro/30 bg-verde-claro text-verde-oscuro',
  Inactivo: 'border-rose-200 bg-rose-50 text-rose-700',
};

export default function ClientesComponent() {
  const clientes = useClientes();
  const { draft, notification } = clientes;
  const renderClientStatus = (client) => (
    <select
      value={client.status}
      onChange={(event) => clientes.changeClientStatus(client.id, event.target.value)}
      aria-label={`Cambiar estado del cliente ${client.name}`}
      title={`Cambiar estado del cliente ${client.name}`}
      className={`w-auto cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus:ring-2 focus:ring-verde-oscuro/30 ${clientStatusStyles[client.status] || 'border-slate-200 bg-slate-100 text-slate-600'}`}
    >
      {clientStatuses.map((status) => (
        <option key={status} value={status} className="bg-white text-slate-800">
          {status}
        </option>
      ))}
    </select>
  );
  const renderClientActions = (client) => (
    <div className="flex items-center justify-center gap-1">
      <button
        type="button"
        onClick={() => clientes.openView(client)}
        aria-label={`Ver cliente ${client.name}`}
        title="Ver detalle"
        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
      >
        <FiEye aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => clientes.openEdit(client)}
        aria-label={`Editar cliente ${client.name}`}
        title="Editar"
        className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
      >
        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => clientes.openDelete(client)}
        aria-label={`Eliminar cliente ${client.name}`}
        title="Eliminar"
        className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
      >
        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Clientes
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Consulta y administra los datos de contacto y el estado de tus clientes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <BotonCrear entidad="cliente" onClick={clientes.openCreate} className="shrink-0 whitespace-nowrap" />
          </div>
        </div>

        <section aria-label="Clientes registrados" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" aria-hidden="true" />
              <input
                type="search"
                value={clientes.search}
                onChange={(event) => clientes.setSearch(event.target.value)}
                placeholder="Buscar por nombre, contacto, correo o teléfono..."
                aria-label="Buscar clientes"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 text-sm text-slate-600 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
              <select
                id="clientes-filtro-estado"
                value={clientes.statusFilter}
                onChange={(event) => clientes.setStatusFilter(event.target.value)}
                aria-label="Filtrar por estado"
                className="h-10 max-w-[190px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                <option value="">Estado: Todos</option>
                {clientStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={clientes.clearFilters}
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
                <col className="w-[25%]" />
                <col className="w-[22%]" />
                <col className="w-[20%]" />
                <col className="w-[15%]" />
                <col className="w-[18%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th scope="col" className="px-2 py-2">Cliente</th>
                  <th scope="col" className="px-2 py-2">Contacto</th>
                  <th scope="col" className="px-2 py-2">Teléfono / dirección</th>
                  <th scope="col" className="px-2 py-2">Estado</th>
                  <th scope="col" className="px-2 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {clientes.filteredClients.length > 0 ? (
                  clientes.pageClients.map((client) => (
                    <tr key={client.id} className="transition-colors hover:bg-verde-claro/40">
                      <td className="px-2 py-2">
                        <p
                          className="truncate text-slate-800"
                          title={`${client.name} · ${client.id}`}
                        >
                          {client.name}
                        </p>
                      </td>
                      <td className="px-2 py-2">
                        <p
                          className="truncate text-slate-700"
                          title={client.email || 'Sin correo registrado'}
                        >
                          {client.contact || 'Sin contacto'}
                        </p>
                      </td>
                      <td className="px-2 py-2">
                        <p
                          className="truncate text-slate-700"
                          title={client.address || 'Sin dirección registrada'}
                        >
                          {client.phone || 'Sin teléfono'}
                        </p>
                      </td>
                      <td className="px-2 py-2">
                        {renderClientStatus(client)}
                      </td>
                      <td className="px-2 py-2">
                        {renderClientActions(client)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-2 py-10 text-center">
                      <FiUser className="mx-auto h-8 w-8 text-slate-300" aria-hidden="true" />
                      <p className="mt-2 text-sm text-slate-500">No hay clientes para mostrar.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {clientes.pageCount > 0 && (
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
              <p className="text-slate-500" aria-live="polite">
                Mostrando {clientes.rangeStart ?? 0}–{clientes.rangeEnd ?? 0} de {clientes.filteredClients.length} clientes
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1 text-slate-500">
                  Filas
                  <select
                    value={clientes.pageSize}
                    onChange={(event) => clientes.setPageSize(event.target.value)}
                    aria-label="Clientes por página"
                    className={SELECT_CLASS}
                  >
                    {clientes.pageSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>
                <nav className="flex items-center gap-0.5" aria-label="Paginación de clientes">
                  <button
                    type="button"
                    onClick={() => clientes.setCurrentPage(clientes.currentPage - 1)}
                    disabled={clientes.currentPage === 1}
                    aria-label="Página anterior"
                    className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiChevronLeft size={14} aria-hidden="true" />
                  </button>
                  <span className="px-1.5 text-[11px] font-medium text-slate-600">
                    Página {clientes.currentPage} de {clientes.pageCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => clientes.setCurrentPage(clientes.currentPage + 1)}
                    disabled={clientes.currentPage === clientes.pageCount}
                    aria-label="Página siguiente"
                    className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiChevronRight size={14} aria-hidden="true" />
                  </button>
                </nav>
              </div>
            </footer>
          )}
        </section>
      </main>

      <ModalFormulario
        isOpen={clientes.isFormOpen}
        onClose={() => clientes.setIsFormOpen(false)}
        onSubmit={clientes.saveClient}
        title={clientes.selectedId ? 'Editar cliente' : 'Nuevo cliente'}
        isSaving={clientes.isSaving}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Nombre del cliente *
            <input name="name" value={draft.name} onChange={clientes.updateDraft} required placeholder="Empresa o nombre del cliente" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Persona de contacto
            <input name="contact" value={draft.contact} onChange={clientes.updateDraft} placeholder="Nombre del contacto" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Estado
            <select name="status" value={draft.status} onChange={clientes.updateDraft} className={inputClassName}>
              {clientStatuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Correo electrónico
            <input type="email" name="email" value={draft.email} onChange={clientes.updateDraft} placeholder="contacto@empresa.com" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Teléfono
            <input type="tel" name="phone" value={draft.phone} onChange={clientes.updateDraft} placeholder="+57 300 000 0000" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Dirección
            <input name="address" value={draft.address} onChange={clientes.updateDraft} placeholder="Dirección del cliente" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Notas
            <textarea name="notes" value={draft.notes} onChange={clientes.updateDraft} rows="3" placeholder="Observaciones adicionales" className={inputClassName} />
          </label>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={clientes.isViewOpen}
        onClose={() => clientes.setIsViewOpen(false)}
        title="Detalle del cliente"
      >
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-xs font-bold tracking-wide text-slate-400">Cliente</dt>
            <dd className="mt-1 font-bold text-slate-900">{draft.name}</dd>
            <dd className="mt-1 text-xs text-slate-400">{draft.id}</dd>
          </div>
          <div><dt className="text-xs font-bold text-slate-400">Persona de contacto</dt><dd className="mt-1 text-slate-700">{draft.contact || 'No registrada'}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Estado</dt><dd className="mt-1"><StatusBadge status={draft.status} dot /></dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Correo electrónico</dt><dd className="mt-1 break-all text-slate-700">{draft.email || 'No registrado'}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Teléfono</dt><dd className="mt-1 text-slate-700">{draft.phone || 'No registrado'}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Dirección</dt><dd className="mt-1 text-slate-700">{draft.address || 'No registrada'}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Notas</dt><dd className="mt-1 whitespace-pre-wrap text-slate-700">{draft.notes || 'Sin notas'}</dd></div>
        </dl>
      </ModalVer>

      <ModalEliminar
        isOpen={clientes.isDeleteOpen}
        onClose={() => clientes.setIsDeleteOpen(false)}
        onConfirm={clientes.deleteClient}
        title="Eliminar cliente"
      >
        <p className="text-sm text-slate-600">
          ¿Deseas eliminar al cliente <strong className="text-slate-900">{draft.name}</strong>? Esta acción no se puede deshacer.
        </p>
      </ModalEliminar>

      <Notificacion
        key={notification?.id}
        message={notification?.message}
        variant={notification?.variant}
        onClose={clientes.clearNotification}
      />
    </>
  );
}