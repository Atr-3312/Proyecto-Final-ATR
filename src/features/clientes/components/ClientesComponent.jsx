import {
  FiEdit2,
  FiEye,
  FiMail,
  FiMapPin,
  FiPhone,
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

export default function ClientesComponent() {
  const clientes = useClientes();
  const { draft, notification } = clientes;

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Clientes
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Administra la información y los datos de contacto de tus clientes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <BotonCrear entidad="cliente" onClick={clientes.openCreate} />
          </div>
        </div>

        <section aria-label="Filtros de clientes" className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_200px_auto] md:items-end">
            <label className="text-xs font-bold text-slate-700">
              Buscar
              <span className="relative mt-1.5 block">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={clientes.search}
                  onChange={(event) => clientes.setSearch(event.target.value)}
                  placeholder="Nombre, contacto, correo o teléfono"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20"
                />
              </span>
            </label>

            <label className="text-xs font-bold text-slate-700">
              Estado
              <select
                value={clientes.statusFilter}
                onChange={(event) => clientes.setStatusFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              >
                <option value="">Todos</option>
                {clientStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>

            <Boton variant="secundario" onClick={clientes.clearFilters} title="Limpiar filtros">
              <FiX className="mr-2" aria-hidden="true" />
              Limpiar
            </Boton>
          </div>
        </section>

        <section aria-label="Clientes registrados" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th scope="col" className="px-4 py-3">Cliente</th>
                  <th scope="col" className="px-4 py-3">Contacto</th>
                  <th scope="col" className="px-4 py-3">Teléfono / dirección</th>
                  <th scope="col" className="px-4 py-3">Estado</th>
                  <th scope="col" className="px-4 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {clientes.filteredClients.length > 0 ? (
                  clientes.filteredClients.map((client) => (
                    <tr key={client.id} className="transition-colors hover:bg-verde-claro/40">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-800">{client.name}</p>
                        <p className="font-mono text-[11px] text-slate-400">{client.id}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-700">{client.contact || 'Sin contacto registrado'}</p>
                        <p className="text-xs text-slate-500">{client.email || 'Sin correo registrado'}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-700">{client.phone || 'Sin teléfono registrado'}</p>
                        <p className="text-xs text-slate-500">{client.address || 'Sin dirección registrada'}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <button
                          type="button"
                          onClick={() => clientes.toggleClientStatus(client)}
                          aria-label={`Cambiar estado del cliente ${client.name}`}
                          title={`Cambiar a ${client.status === 'Activo' ? 'inactivo' : 'activo'}`}
                          className="cursor-pointer rounded-full focus:outline-none focus:ring-2 focus:ring-verde-oscuro focus:ring-offset-1"
                        >
                          <StatusBadge status={client.status} dot />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => clientes.openView(client)}
                            aria-label={`Ver cliente ${client.name}`}
                            title="Ver detalle"
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                          >
                            <FiEye aria-hidden="true" className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => clientes.openEdit(client)}
                            aria-label={`Editar cliente ${client.name}`}
                            title="Editar"
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
                          >
                            <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => clientes.openDelete(client)}
                            aria-label={`Eliminar cliente ${client.name}`}
                            title="Eliminar"
                            className="rounded-lg p-2 text-rose-500 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                          >
                            <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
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
            <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Cliente</dt>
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