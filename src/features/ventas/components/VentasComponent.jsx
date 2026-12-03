import {
  FiDollarSign,
  FiDownload,
  FiEdit2,
  FiEye,
  FiChevronLeft,
  FiChevronDown,
  FiChevronRight,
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
import { saleStatuses } from '../services/ventasService';

const statusStyles = {
  Pagada: 'border-verde-oscuro/30 bg-verde-claro text-verde-oscuro',
  Pendiente: 'border-amber-200 bg-amber-50 text-amber-700',
  Anulada: 'border-rose-200 bg-rose-50 text-rose-700',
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
  const renderSaleActions = (sale) => (
    <div className="flex items-center justify-center gap-1">
      <button type="button" onClick={() => ventas.openView(sale)} aria-label={`Ver venta ${sale.id}`} title="Ver detalle" className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
        <FiEye aria-hidden="true" className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => ventas.openEdit(sale)} aria-label={`Editar venta ${sale.id}`} title="Editar" className="rounded-lg bg-verde-claro p-2 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => ventas.requestCancelSale(sale)}
        disabled={sale.status === 'Anulada'}
        aria-label={`Anular venta ${sale.id}`}
        title={sale.status === 'Anulada' ? 'Venta anulada' : 'Anular venta'}
        className="rounded-lg bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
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
            <h1 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">
              Ventas
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Boton variant="secundario" onClick={ventas.exportCsv}>
              <FiDownload className="mr-2" aria-hidden="true" />
              Exportar CSV
            </Boton>
            <BotonCrear entidad="venta" onClick={ventas.openCreate} />
          </div>
        </div>

        <section aria-label="Ventas registradas" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" aria-hidden="true" />
              <input
                type="search"
                value={ventas.search}
                onChange={(event) => ventas.setSearch(event.target.value)}
                placeholder="Buscar factura, cliente o servicio..."
                aria-label="Buscar ventas"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:justify-end">
              <label htmlFor="ventas-filtro-estado" className="sr-only">Filtrar por estado</label>
              <select
                id="ventas-filtro-estado"
                value={ventas.statusFilter}
                onChange={(event) => ventas.setStatusFilter(event.target.value)}
                className="min-w-32 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                <option value="">Estado: Todos</option>
                {saleStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <label htmlFor="ventas-filtro-fecha" className="sr-only">Filtrar por fecha</label>
              <input
                id="ventas-filtro-fecha"
                type="date"
                value={ventas.dateFilter}
                onChange={(event) => ventas.setDateFilter(event.target.value)}
                aria-label="Filtrar por fecha"
                className="min-w-36 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
              <Boton variant="secundario" onClick={ventas.clearFilters} title="Limpiar filtros" aria-label="Limpiar filtros">
                <FiX aria-hidden="true" />
              </Boton>
            </div>
          </div>
          {ventas.filteredSales.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FiDollarSign className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
              <p className="mt-3 font-bold text-slate-700">No hay ventas para mostrar</p>
              <p className="mt-1 text-sm text-slate-500">Ajusta los filtros o registra una nueva venta.</p>
            </div>
          ) : (
            <>
              <div className="hidden lg:block">
                <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                    <th scope="col" className="w-[12%] px-3 py-2">Factura</th>
                    <th scope="col" className="w-[17%] px-3 py-2">Cliente</th>
                    <th scope="col" className="w-[19%] px-3 py-2">Servicio</th>
                    <th scope="col" className="w-[14%] px-3 py-2">Técnico</th>
                    <th scope="col" className="w-[12%] px-3 py-2">Total</th>
                    <th scope="col" className="w-[14%] px-3 py-2">Estado</th>
                    <th scope="col" className="w-[12%] px-3 py-2 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {ventas.pageSales.map((sale) => {
                    const total = sale.status === 'Anulada'
                      ? 0
                      : Number(sale.quantity) * Number(sale.unitPrice);
                    return (
                      <tr key={sale.id} className="transition-colors hover:bg-verde-claro/40">
                        <td className="px-3 py-2 align-middle">
                          <p className="text-slate-900">{sale.id}</p>
                        </td>
                        <td className="px-3 py-2 align-middle">
                          <p className="break-words text-slate-900">{sale.client}</p>
                        </td>
                        <td className="px-3 py-2 align-middle">
                          <p className="break-words text-slate-700">{sale.service}</p>
                        </td>
                        <td className="px-3 py-2 align-middle"><p className="break-words text-slate-700">{sale.technician}</p></td>
                        <td className="whitespace-nowrap px-3 py-2 align-middle">
                          <p className="text-slate-900">{formatCurrency(total)}</p>
                        </td>
                        <td className="px-3 py-2 align-middle">
                          <span className="relative inline-flex items-center">
                            <select
                              aria-label={`Cambiar estado de venta ${sale.id}`}
                              value={sale.status}
                              onChange={(event) => ventas.changeSaleStatus(sale.id, event.target.value)}
                              className={`appearance-none rounded-full border py-1 pl-2 pr-6 text-[11px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-verde-oscuro/30 ${statusStyles[sale.status] || 'border-slate-200 bg-slate-100 text-slate-700'}`}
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
                        <td className="px-2 py-2 align-middle">{renderSaleActions(sale)}</td>
                      </tr>
                    );
                  })}
                </tbody>
                </table>
              </div>
              <div className="grid gap-2 p-2 lg:hidden">
                {ventas.pageSales.map((sale) => {
                  const total = sale.status === 'Anulada'
                    ? 0
                    : Number(sale.quantity) * Number(sale.unitPrice);
                  return (
                    <article key={sale.id} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-slate-400">Factura</p>
                          <p className="text-slate-900">{sale.id}</p>
                        </div>
                        <span className={`rounded-full border px-2 py-1 text-[11px] font-semibold ${statusStyles[sale.status] || 'border-slate-200 bg-slate-100 text-slate-700'}`}>{sale.status}</span>
                      </div>
                      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                        <div><dt className="text-xs font-bold text-slate-400">Cliente</dt><dd className="break-words text-slate-800">{sale.client}</dd></div>
                        <div><dt className="text-xs font-bold text-slate-400">Servicio</dt><dd className="break-words text-slate-700">{sale.service}</dd></div>
                        <div><dt className="text-xs font-bold text-slate-400">Técnico</dt><dd className="break-words text-slate-700">{sale.technician}</dd></div>
                        <div><dt className="text-xs font-bold text-slate-400">Total</dt><dd className="text-slate-900">{formatCurrency(total)}</dd></div>
                      </dl>
                      <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
                        <span className="text-xs font-bold text-slate-500">Acciones</span>
                        {renderSaleActions(sale)}
                      </div>
                    </article>
                  );
                })}
              </div>
              {ventas.pageCount > 1 && (
                <nav className="flex justify-end gap-1 border-t border-slate-200 bg-slate-50/60 px-4 py-2" aria-label="Paginación de ventas">
                  <button
                    type="button"
                    title="Página anterior"
                    aria-label="Página anterior"
                    disabled={ventas.currentPage === 1}
                    onClick={() => ventas.setCurrentPage(ventas.currentPage - 1)}
                    className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    title="Página siguiente"
                    aria-label="Página siguiente"
                    disabled={ventas.currentPage === ventas.pageCount}
                    onClick={() => ventas.setCurrentPage(ventas.currentPage + 1)}
                    className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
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
          <div><dt className="text-xs font-bold text-slate-400">Estado</dt><dd className="mt-1"><span className={`rounded-full border px-2 py-1 text-xs font-semibold ${statusStyles[draft.status]}`}>{draft.status}</span></dd></div>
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
      >
        <p className="text-sm text-slate-600">
          ¿Deseas anular la venta <strong className="text-slate-900">{draft.id}</strong>?
          {' '}La venta se conservará en el registro con estado Anulada.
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