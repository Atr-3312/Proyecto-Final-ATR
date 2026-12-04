import {
  FiDollarSign,
  FiDownload,
  FiEdit2,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
  FiTrash2,
} from 'react-icons/fi';
import { PiBroomLight } from 'react-icons/pi';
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

const SELECT_CLASS =
  'rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20';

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
  const totalFiltered = ventas.filteredSales.length;
  const firstResult = totalFiltered
    ? (ventas.currentPage - 1) * ventas.pageSize + 1
    : 0;
  const lastResult = Math.min(ventas.currentPage * ventas.pageSize, totalFiltered);
  const renderSaleActions = (sale) => (
    <div className="flex items-center justify-center gap-1">
      <button type="button" onClick={() => ventas.openView(sale)} aria-label={`Ver venta ${sale.id}`} title="Ver detalle" className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
        <FiEye aria-hidden="true" className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => ventas.openEdit(sale)} aria-label={`Editar venta ${sale.id}`} title="Editar" className="rounded-lg bg-verde-claro p-1.5 text-verde-oscuro transition-colors hover:bg-verde-oscuro hover:text-white focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
        <FiEdit2 aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => ventas.requestCancelSale(sale)}
        disabled={sale.status === 'Anulada'}
        aria-label={`Anular venta ${sale.id}`}
        title={sale.status === 'Anulada' ? 'Venta anulada' : 'Anular venta'}
        className="rounded-lg bg-rose-50 p-1.5 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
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
              Ventas
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Consulta las ventas registradas, su estado y el valor facturado.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Boton variant="secundario" onClick={ventas.exportCsv} className="shrink-0 whitespace-nowrap">
              <FiDownload className="mr-2" aria-hidden="true" />
              Exportar CSV
            </Boton>
            <BotonCrear entidad="venta" onClick={ventas.openCreate} className="shrink-0 whitespace-nowrap" />
          </div>
        </div>

        <section aria-label="Ventas registradas" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-verde-claro/40 p-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:min-w-0 md:flex-1 xl:max-w-md">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-verde-oscuro" aria-hidden="true" />
              <input
                type="search"
                value={ventas.search}
                onChange={(event) => ventas.setSearch(event.target.value)}
                placeholder="Buscar factura, cliente o servicio..."
                aria-label="Buscar ventas"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:flex-nowrap md:justify-end">
              <select
                id="ventas-filtro-estado"
                value={ventas.statusFilter}
                onChange={(event) => ventas.setStatusFilter(event.target.value)}
                aria-label="Filtrar por estado"
                className="h-10 max-w-[170px] cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              >
                <option value="">Estado: Todos</option>
                {saleStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <input
                id="ventas-filtro-fecha"
                type="date"
                value={ventas.dateFilter}
                onChange={(event) => ventas.setDateFilter(event.target.value)}
                aria-label="Filtrar por fecha"
                className="h-10 max-w-[160px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-verde-oscuro"
              />
              <button
                type="button"
                onClick={ventas.clearFilters}
                aria-label="Limpiar filtros"
                title="Limpiar filtros"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20"
              >
                <PiBroomLight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-sm">
              <colgroup>
                <col className="w-[11%]" />
                <col className="w-[15%]" />
                <col className="w-[18%]" />
                <col className="w-[11%]" />
                <col className="w-[11%]" />
                <col className="w-[17%]" />
                <col className="w-[17%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-slate-200 bg-verde-claro/70 text-xs font-bold text-verde-oscuro">
                  <th scope="col" className="px-2 py-2">Factura</th>
                  <th scope="col" className="px-2 py-2">Cliente</th>
                  <th scope="col" className="px-2 py-2">Servicio</th>
                  <th scope="col" className="px-2 py-2">Técnico</th>
                  <th scope="col" className="px-2 py-2">Total</th>
                  <th scope="col" className="px-2 py-2">Estado</th>
                  <th scope="col" className="px-2 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ventas.pageSales.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-2 py-10 text-center text-sm text-slate-500">
                      <FiDollarSign className="mx-auto mb-2 h-6 w-6 text-slate-300" aria-hidden="true" />
                      No se encontraron ventas que coincidan con los filtros.
                    </td>
                  </tr>
                ) : (
                  ventas.pageSales.map((sale) => {
                    const total = sale.status === 'Anulada'
                      ? 0
                      : Number(sale.quantity) * Number(sale.unitPrice);
                    return (
                      <tr key={sale.id} className="transition-colors hover:bg-verde-claro/40">
                        <td className="truncate px-2 py-2 text-xs text-slate-700" title={sale.id}>{sale.id}</td>
                        <td className="truncate px-2 py-2 text-slate-700" title={sale.client}>{sale.client}</td>
                        <td className="truncate px-2 py-2 text-slate-700" title={sale.service}>{sale.service}</td>
                        <td className="truncate px-2 py-2 text-slate-700" title={sale.technician}>{sale.technician}</td>
                        <td className="whitespace-nowrap px-2 py-2 text-xs text-slate-700">{formatCurrency(total)}</td>
                        <td className="px-2 py-2">
                          <select
                            aria-label={`Cambiar estado de venta ${sale.id}`}
                            value={sale.status}
                            onChange={(event) => ventas.changeSaleStatus(sale.id, event.target.value)}
                            className={`w-auto max-w-full cursor-pointer rounded-full border px-2 py-1 text-[10px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-verde-oscuro/30 ${statusStyles[sale.status] || 'border-slate-200 bg-slate-100 text-slate-700'}`}
                          >
                            {sale.status === 'Anulada' ? (
                              <>
                                <option value="Anulada" disabled>Anulada</option>
                                <option value="Pendiente">Pendiente</option>
                              </>
                            ) : (
                              saleStatuses.filter((status) => status !== 'Anulada').map((status) => (
                                <option key={status} value={status}>{status}</option>
                              ))
                            )}
                          </select>
                        </td>
                        <td className="px-2 py-2">{renderSaleActions(sale)}</td>
                      </tr>
                    );
                    })
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px]">
            <p className="text-slate-500" aria-live="polite">
              Mostrando {firstResult}–{lastResult} de {totalFiltered} ventas
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1 text-slate-500">
                Filas
                <select
                  value={ventas.pageSize}
                  onChange={(event) => ventas.setPageSize(event.target.value)}
                  aria-label="Ventas por página"
                  className={SELECT_CLASS}
                >
                  {ventas.pageSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>

              <nav className="flex items-center gap-0.5" aria-label="Paginación de ventas">
                <button
                  type="button"
                  onClick={() => ventas.setCurrentPage(ventas.currentPage - 1)}
                  disabled={ventas.currentPage === 1}
                  aria-label="Página anterior"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={14} aria-hidden="true" />
                </button>

                <span className="px-1.5 text-[11px] font-medium text-slate-600">
                  Página {ventas.currentPage} de {ventas.pageCount}
                </span>

                <button
                  type="button"
                  onClick={() => ventas.setCurrentPage(ventas.currentPage + 1)}
                  disabled={ventas.currentPage === ventas.pageCount}
                  aria-label="Página siguiente"
                  className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:border-verde-oscuro hover:text-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight size={14} aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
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