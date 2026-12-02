import {
  FiDollarSign,
  FiDownload,
  FiEdit2,
  FiEye,
  FiChevronDown,
  FiSearch,
  FiTrash2,
  FiX,
} from 'react-icons/fi';
import {
  Boton,
  BotonCrear,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
} from '../../../shared/components';
import { dashboardFilterOptions } from '../../dashboard/services/dashboardService';
import useVentas from '../hooks/useVentas';
import { paymentMethods, saleStatuses } from '../services/ventasService';

const statusStyles = {
  Pagada: 'bg-green-100 text-green-800',
  Pendiente: 'bg-amber-100 text-amber-800',
  Anulada: 'bg-rose-100 text-rose-800',
};

const inputClassName = 'mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20';

const formatCurrency = (amount) => new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
}).format(Number(amount || 0));

const formatDate = (date) => date
  ? new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`))
  : '';

export default function VentasComponent() {
  const ventas = useVentas();
  const { draft, notification } = ventas;

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Ventas
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Registra facturas de servicios y controla pagos y costos.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Boton variant="secundario" onClick={ventas.exportCsv}>
              <FiDownload className="mr-2" aria-hidden="true" />
              Exportar CSV
            </Boton>
            <BotonCrear entidad="venta" onClick={ventas.openCreate} />
          </div>
        </div>

        <section aria-label="Filtros de ventas" className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_180px_180px_auto] md:items-end">
            <label className="text-xs font-bold text-slate-700">
              Buscar
              <span className="relative mt-1.5 block">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={ventas.search}
                  onChange={(event) => ventas.setSearch(event.target.value)}
                  placeholder="Factura, cliente o servicio"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20"
                />
              </span>
            </label>

            <label className="text-xs font-bold text-slate-700">
              Estado
              <select
                value={ventas.statusFilter}
                onChange={(event) => ventas.setStatusFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              >
                <option value="">Todos</option>
                {saleStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>

            <label className="text-xs font-bold text-slate-700">
              Fecha
              <input
                type="date"
                value={ventas.dateFilter}
                onChange={(event) => ventas.setDateFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              />
            </label>

            <Boton variant="secundario" onClick={ventas.clearFilters} title="Limpiar filtros">
              <FiX className="mr-2" aria-hidden="true" />
              Limpiar
            </Boton>
          </div>
        </section>

        <section aria-label="Ventas registradas" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {ventas.filteredSales.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FiDollarSign className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
              <p className="mt-3 font-bold text-slate-700">No hay ventas para mostrar</p>
              <p className="mt-1 text-sm text-slate-500">Ajusta los filtros o registra una nueva venta.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                    <th scope="col" className="w-[12%] px-4 py-3">Factura</th>
                    <th scope="col" className="w-[27%] px-4 py-3">Cliente / servicio</th>
                    <th scope="col" className="w-[15%] px-4 py-3">Técnico</th>
                    <th scope="col" className="w-[14%] px-4 py-3">Método de pago</th>
                    <th scope="col" className="w-[12%] px-4 py-3">Total</th>
                    <th scope="col" className="w-[12%] px-4 py-3">Estado</th>
                    <th scope="col" className="w-[8%] px-4 py-3 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {ventas.filteredSales.map((sale) => {
                    const total = sale.status === 'Anulada'
                      ? 0
                      : Number(sale.quantity) * Number(sale.unitPrice);
                    return (
                      <tr key={sale.id} className="transition-colors hover:bg-verde-claro/40">
                        <td className="px-4 py-3 align-middle">
                          <p className="font-bold text-slate-900">{sale.id}</p>
                          <p className="mt-1 whitespace-nowrap text-xs text-slate-500">{formatDate(sale.date)}</p>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <p className="truncate font-bold text-slate-900" title={sale.client}>{sale.client}</p>
                          <p className="mt-1 truncate text-sm text-slate-500" title={sale.service}>{sale.service}</p>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <p className="truncate font-semibold text-slate-700" title={sale.technician}>{sale.technician}</p>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <p className="truncate font-medium text-slate-700" title={sale.paymentMethod}>{sale.paymentMethod}</p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 align-middle">
                          <p className="font-extrabold text-slate-900">{formatCurrency(total)}</p>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <span className="relative inline-flex items-center">
                            <select
                              aria-label={`Cambiar estado de venta ${sale.id}`}
                              value={sale.status}
                              onChange={(event) => ventas.changeSaleStatus(sale.id, event.target.value)}
                              className={`appearance-none rounded-full py-1 pl-2 pr-6 text-[10px] font-extrabold focus:outline-none focus:ring-2 focus:ring-verde-oscuro ${statusStyles[sale.status] || 'bg-slate-100 text-slate-700'}`}
                            >
                              {sale.status === 'Anulada' ? (
                                <>
                                  <option value="Anulada">Anulada</option>
                                  <option value="Pendiente">Restaurar como pendiente</option>
                                </>
                              ) : (
                                saleStatuses.filter((status) => status !== 'Anulada').map((status) => (
                                  <option key={status} value={status}>{status}</option>
                                ))
                              )}
                            </select>
                            <FiChevronDown className="pointer-events-none absolute right-1.5 h-3 w-3" aria-hidden="true" />
                          </span>
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <div className="flex items-center justify-center gap-1">
                            <button type="button" onClick={() => ventas.openView(sale)} aria-label={`Ver venta ${sale.id}`} title="Ver detalle" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                              <FiEye aria-hidden="true" className="h-4 w-4" />
                            </button>
                            <button type="button" onClick={() => ventas.openEdit(sale)} aria-label={`Editar venta ${sale.id}`} title="Editar" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                              <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => ventas.requestCancelSale(sale)}
                              disabled={sale.status === 'Anulada'}
                              aria-label={`Anular venta ${sale.id}`}
                              title={sale.status === 'Anulada' ? 'Venta anulada' : 'Anular venta'}
                              className="rounded-lg p-2 text-rose-500 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                            >
                              <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <ModalFormulario
        isOpen={ventas.isFormOpen}
        onClose={() => ventas.setIsFormOpen(false)}
        onSubmit={ventas.saveSale}
        title={ventas.selectedId ? 'Editar venta' : 'Nueva venta'}
        isSaving={ventas.isSaving}
        className="!max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] !max-w-5xl"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-xs font-bold text-slate-700">
            Fecha *
            <input type="date" name="date" value={draft.date} onChange={ventas.updateDraft} required className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Estado
            <select name="status" value={draft.status} onChange={ventas.updateDraft} className={inputClassName}>
              {saleStatuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Cliente *
            <input name="client" value={draft.client} onChange={ventas.updateDraft} list="sales-clients" required placeholder="Nombre del cliente" className={inputClassName} />
            <datalist id="sales-clients">
              {dashboardFilterOptions.clients.map((client) => (
                <option key={client} value={client} />
              ))}
            </datalist>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Técnico *
            <input name="technician" value={draft.technician} onChange={ventas.updateDraft} list="sales-technicians" required placeholder="Nombre del técnico" className={inputClassName} />
            <datalist id="sales-technicians">
              {dashboardFilterOptions.technicians.map((technician) => (
                <option key={technician} value={technician} />
              ))}
            </datalist>
          </label>
          <label className="text-xs font-bold text-slate-700 lg:col-span-2">
            Servicio *
            <input name="service" value={draft.service} onChange={ventas.updateDraft} list="sales-services" required placeholder="Tipo de servicio" className={inputClassName} />
            <datalist id="sales-services">
              {dashboardFilterOptions.serviceTypes.map((service) => (
                <option key={service} value={service} />
              ))}
            </datalist>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Cantidad *
            <input type="number" name="quantity" value={draft.quantity} onChange={ventas.updateDraft} min="1" step="1" required className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Precio unitario *
            <input type="number" name="unitPrice" value={draft.unitPrice} onChange={ventas.updateDraft} min="0" step="1000" required className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Costo
            <input type="number" name="cost" value={draft.cost} onChange={ventas.updateDraft} min="0" step="1000" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Método de pago
            <select name="paymentMethod" value={draft.paymentMethod} onChange={ventas.updateDraft} className={inputClassName}>
              {paymentMethods.map((method) => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700 lg:col-span-2">
            Descripción
            <input name="description" value={draft.description} onChange={ventas.updateDraft} placeholder="Descripción de la venta" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700 lg:col-span-2">
            Observaciones
            <textarea name="notes" value={draft.notes} onChange={ventas.updateDraft} rows="3" placeholder="Notas adicionales" className={inputClassName} />
          </label>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={ventas.isViewOpen}
        onClose={() => ventas.setIsViewOpen(false)}
        title={`Detalle de venta ${draft.id || ''}`}
      >
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="text-xs font-bold text-slate-400">Cliente</dt><dd className="mt-1 font-bold text-slate-900">{draft.client}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Fecha</dt><dd className="mt-1 text-slate-700">{formatDate(draft.date)}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Servicio</dt><dd className="mt-1 text-slate-700">{draft.service}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Técnico</dt><dd className="mt-1 text-slate-700">{draft.technician}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Cantidad</dt><dd className="mt-1 text-slate-700">{draft.quantity}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Precio unitario</dt><dd className="mt-1 text-slate-700">{formatCurrency(draft.unitPrice)}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Costo</dt><dd className="mt-1 text-slate-700">{formatCurrency(draft.cost)}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Estado</dt><dd className="mt-1"><span className={`rounded-full px-2 py-1 text-xs font-bold ${statusStyles[draft.status]}`}>{draft.status}</span></dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Método de pago</dt><dd className="mt-1 text-slate-700">{draft.paymentMethod}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Total</dt><dd className="mt-1 font-extrabold text-slate-900">{formatCurrency(draft.status === 'Anulada' ? 0 : Number(draft.quantity || 0) * Number(draft.unitPrice || 0))}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Observaciones</dt><dd className="mt-1 whitespace-pre-wrap text-slate-700">{draft.notes || 'Sin observaciones'}</dd></div>
        </dl>
      </ModalVer>

      <ModalEliminar
        isOpen={ventas.isCancelOpen}
        onClose={() => ventas.setIsCancelOpen(false)}
        onConfirm={() => ventas.cancelSale(ventas.selectedId)}
        title="Confirmar anulación"
        confirmLabel="Anular"
        loadingLabel="Anulando..."
      >
        <p className="text-sm text-slate-600">
          ¿Deseas anular la venta <strong className="text-slate-900">{draft.id}</strong>?
        </p>
      </ModalEliminar>

      <Notificacion
        key={notification?.id}
        message={notification?.message}
        variant={notification?.variant}
        onClose={ventas.clearNotification}
      />
    </>
  );
}