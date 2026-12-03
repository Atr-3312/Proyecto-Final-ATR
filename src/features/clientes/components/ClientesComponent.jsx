import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiSearch,
  FiTrash2,
  FiUser,
  FiX,
} from 'react-icons/fi';
import {
  Boton,
  BotonCrear,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
  StatusBadge,
} from '../../../shared/components';
import useClientes from '../hooks/useClientes';
import { clientStatuses } from '../services/clientesService';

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
        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
      >
        <FiEye aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => clientes.openEdit(client)}
        aria-label={`Editar cliente ${client.name}`}
        title="Editar"
        className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
      >
        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => clientes.openDelete(client)}
        aria-label={`Eliminar cliente ${client.name}`}
        title="Eliminar"
        className="rounded-lg bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
      >
        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">
              Clientes
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <BotonCrear entidad="cliente" onClick={clientes.openCreate} />
          </div>
        </div>

        <section aria-label="Clientes registrados" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" aria-hidden="true" />
              <input
                type="search"
                value={clientes.search}
                onChange={(event) => clientes.setSearch(event.target.value)}
                placeholder="Buscar por nombre, contacto, correo o teléfono..."
                aria-label="Buscar clientes"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
              <label htmlFor="clientes-filtro-estado" className="sr-only">Filtrar por estado</label>
              <select
                id="clientes-filtro-estado"
                value={clientes.statusFilter}
                onChange={(event) => clientes.setStatusFilter(event.target.value)}
                className="min-w-36 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                <option value="">Estado: Todos</option>
                {clientStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <Boton variant="secundario" onClick={clientes.clearFilters} title="Limpiar filtros">
                <FiX aria-hidden="true" />
              </Boton>
            </div>
          </div>
          <div className="hidden lg:block">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th scope="col" className="w-[23%] px-4 py-2">Cliente</th>
                  <th scope="col" className="w-[23%] px-4 py-2">Contacto</th>
                  <th scope="col" className="w-[25%] px-4 py-2">Teléfono / dirección</th>
                  <th scope="col" className="w-[14%] px-4 py-2">Estado</th>
                  <th scope="col" className="w-[15%] px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {clientes.filteredClients.length > 0 ? (
                  clientes.pageClients.map((client) => (
                    <tr key={client.id} className="transition-colors hover:bg-verde-claro/40">
                      <td className="px-4 py-2">
                        <p className="break-words text-slate-800">{client.name}</p>
                        <p className="font-mono text-[11px] text-slate-400">{client.id}</p>
                      </td>
                      <td className="px-4 py-2">
                        <p className="break-words text-slate-700">{client.contact || 'Sin contacto registrado'}</p>
                        <p className="break-words text-xs text-slate-500">{client.email || 'Sin correo registrado'}</p>
                      </td>
                      <td className="px-4 py-2">
                        <p className="text-slate-700">{client.phone || 'Sin teléfono registrado'}</p>
                        <p className="break-words text-xs text-slate-500">{client.address || 'Sin dirección registrada'}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2">
                        {renderClientStatus(client)}
                      </td>
                      <td className="px-4 py-2">
                        {renderClientActions(client)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <FiUser className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
                      <p className="mt-3 font-bold text-slate-700">No hay clientes para mostrar</p>
                      <p className="mt-1 text-sm text-slate-500">Ajusta los filtros o registra un nuevo cliente.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="grid gap-2 p-2 lg:hidden">
            {clientes.filteredClients.length > 0 ? (
              clientes.pageClients.map((client) => (
                <article key={client.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words text-slate-900">{client.name}</p>
                      <p className="font-mono text-[11px] text-slate-400">{client.id}</p>
                    </div>
                    {renderClientStatus(client)}
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div><dt className="text-xs font-bold text-slate-400">Contacto</dt><dd className="break-words text-slate-700">{client.contact || 'Sin contacto registrado'}</dd></div>
                    <div><dt className="text-xs font-bold text-slate-400">Teléfono</dt><dd className="break-words text-slate-700">{client.phone || 'Sin teléfono registrado'}</dd></div>
                    <div className="col-span-2"><dt className="text-xs font-bold text-slate-400">Correo</dt><dd className="break-all text-slate-700">{client.email || 'Sin correo registrado'}</dd></div>
                    <div className="col-span-2"><dt className="text-xs font-bold text-slate-400">Dirección</dt><dd className="break-words text-slate-700">{client.address || 'Sin dirección registrada'}</dd></div>
                  </dl>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
                    <span className="text-xs font-bold text-slate-500">Acciones</span>
                    {renderClientActions(client)}
                  </div>
                </article>
              ))
            ) : (
              <div className="px-6 py-16 text-center">
                <FiUser className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
                <p className="mt-3 font-bold text-slate-700">No hay clientes para mostrar</p>
                <p className="mt-1 text-sm text-slate-500">Ajusta los filtros o registra un nuevo cliente.</p>
              </div>
            )}
          </div>
          {clientes.pageCount > 1 && (
            <nav className="flex justify-end gap-1 border-t border-slate-200 bg-slate-50/60 px-4 py-2" aria-label="Paginación de clientes">
                <button
                  type="button"
                  title="Página anterior"
                  aria-label="Página anterior"
                  disabled={clientes.currentPage === 1}
                  onClick={() => clientes.setCurrentPage(clientes.currentPage - 1)}
                  className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Página siguiente"
                  aria-label="Página siguiente"
                  disabled={clientes.currentPage === clientes.pageCount}
                  onClick={() => clientes.setCurrentPage(clientes.currentPage + 1)}
                  className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
            </nav>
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