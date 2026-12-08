import { useEffect, useId, useState } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiDollarSign,
  FiDownload,
  FiEdit2,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiFileText,
  FiSearch,
  FiTrash2,
} from 'react-icons/fi';
import { PiBroomLight } from 'react-icons/pi';
import {
  Boton,
  BotonCrear,
  CampoDato,
  FormSteps,
  Modal,
  ModalEliminar,
  ModalVer,
  Notificacion,
  StatusBadge,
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

const inputBase =
  'mt-1.5 w-full rounded-xl border px-3 py-2.5 text-sm text-slate-800 transition placeholder:text-slate-400 focus:outline-none focus:ring-2';
const inputClassName = `${inputBase} border-slate-200 focus:border-verde-oscuro focus:ring-verde-oscuro/20`;
const inputErrorClassName = `${inputBase} border-rose-400 focus:border-rose-500 focus:ring-rose-500/20`;

const PASOS_VENTA = [
  { key: 'datos', label: 'Datos de la venta', icon: FiCalendar },
  { key: 'valores', label: 'Servicio y valores', icon: FiDollarSign },
  { key: 'detalle', label: 'Detalle', icon: FiFileText },
];

function FormField({ id, label, required = false, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-[11px] font-semibold text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

function validarPasoVenta(paso, draft) {
  const errores = {};

  if (paso === 0) {
    if (!draft.date) errores.date = 'Selecciona la fecha de la venta.';
    if (!String(draft.client ?? '').trim()) errores.client = 'Indica el cliente.';
    if (!String(draft.technician ?? '').trim()) errores.technician = 'Indica el técnico.';
  }

  if (paso === 1) {
    if (!String(draft.service ?? '').trim()) errores.service = 'Indica el servicio.';
    if (Number(draft.quantity) <= 0) errores.quantity = 'La cantidad debe ser mayor que cero.';
    if (draft.unitPrice === '' || Number(draft.unitPrice) < 0) {
      errores.unitPrice = 'Indica un precio unitario válido.';
    }
  }

  return errores;
}

const formatCurrency = (amount) => new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
}).format(Number(amount || 0));

const formatDate = (date) => date
  ? new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: '2-digit',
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
  const formId = useId();
  const [pasoVenta, setPasoVenta] = useState(0);
  const [erroresVenta, setErroresVenta] = useState({});
  const pasoActualVenta = PASOS_VENTA[pasoVenta];
  const esUltimoPasoVenta = pasoVenta === PASOS_VENTA.length - 1;

  useEffect(() => {
    if (ventas.isFormOpen) {
      setPasoVenta(0);
      setErroresVenta({});
    }
  }, [ventas.isFormOpen, ventas.selectedId]);

  const fieldClass = (campo) =>
    erroresVenta[campo] ? inputErrorClassName : inputClassName;

  const irAPasoVenta = (posicion) => {
    setPasoVenta(Math.min(Math.max(posicion, 0), PASOS_VENTA.length - 1));
    setErroresVenta({});
  };

  const siguientePasoVenta = () => {
    const encontrados = validarPasoVenta(pasoVenta, draft);
    setErroresVenta(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    setPasoVenta((actual) => Math.min(actual + 1, PASOS_VENTA.length - 1));
  };

  const anteriorPasoVenta = () => {
    setErroresVenta({});
    setPasoVenta((actual) => Math.max(actual - 1, 0));
  };

  const enviarVenta = (event) => {
    event.preventDefault();
    const pasoInvalido = PASOS_VENTA.findIndex(
      (_, posicion) => Object.keys(validarPasoVenta(posicion, draft)).length > 0,
    );

    if (pasoInvalido >= 0) {
      setPasoVenta(pasoInvalido);
      setErroresVenta(validarPasoVenta(pasoInvalido, draft));
      return;
    }

    ventas.saveSale(event);
  };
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

      <Modal
        isOpen={ventas.isFormOpen}
        onClose={() => ventas.setIsFormOpen(false)}
        size="3xl"
        title={ventas.selectedId ? 'Editar venta' : 'Registrar venta'}
        description="Datos de la venta, servicio y valores facturados · ATR"
        footer={
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={anteriorPasoVenta}
              disabled={pasoVenta === 0}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition-colors hover:text-verde-oscuro disabled:cursor-not-allowed disabled:text-slate-300"
            >
              <FiArrowLeft size={14} aria-hidden="true" />
              Anterior
            </button>

            <div className="flex items-center gap-2">
              <Boton variant="secundario" onClick={() => ventas.setIsFormOpen(false)}>
                Cancelar
              </Boton>

              {esUltimoPasoVenta ? (
                <Boton type="submit" form={formId} disabled={ventas.isSaving}>
                  {ventas.isSaving
                    ? 'Guardando...'
                    : ventas.selectedId
                      ? 'Guardar cambios'
                      : 'Registrar venta'}
                </Boton>
              ) : (
                <Boton type="button" onClick={siguientePasoVenta}>
                  Siguiente
                  <FiArrowRight className="ml-1" aria-hidden="true" />
                </Boton>
              )}
            </div>
          </div>
        }
      >
        <FormSteps pasos={PASOS_VENTA} indice={pasoVenta} onIr={irAPasoVenta} />

        <form id={formId} onSubmit={enviarVenta} noValidate className="mt-5 space-y-5">
          {pasoActualVenta.key === 'datos' && (
            <>
              <p className="text-xs leading-relaxed text-slate-500">
                Registra la fecha, el cliente y el responsable de la venta.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="venta-fecha" label="Fecha" required error={erroresVenta.date}>
                  <input
                    id="venta-fecha"
                    type="date"
                    name="date"
                    value={draft.date}
                    onChange={ventas.updateDraft}
                    required
                    aria-invalid={Boolean(erroresVenta.date)}
                    aria-describedby={erroresVenta.date ? 'venta-fecha-error' : undefined}
                    className={fieldClass('date')}
                  />
                </FormField>

                <FormField id="venta-estado" label="Estado">
                  <select
                    id="venta-estado"
                    name="status"
                    value={draft.status}
                    onChange={ventas.updateDraft}
                    className={inputClassName}
                  >
                    {saleStatuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </FormField>

                <FormField id="venta-cliente" label="Cliente" required error={erroresVenta.client}>
                  <input
                    id="venta-cliente"
                    name="client"
                    value={draft.client}
                    onChange={ventas.updateDraft}
                    list="sales-clients"
                    required
                    placeholder="Nombre del cliente"
                    aria-invalid={Boolean(erroresVenta.client)}
                    aria-describedby={erroresVenta.client ? 'venta-cliente-error' : undefined}
                    className={fieldClass('client')}
                  />
                  <datalist id="sales-clients">
                    {dashboardFilterOptions.clients.map((client) => (
                      <option key={client} value={client} />
                    ))}
                  </datalist>
                </FormField>

                <FormField id="venta-tecnico" label="Técnico" required error={erroresVenta.technician}>
                  <input
                    id="venta-tecnico"
                    name="technician"
                    value={draft.technician}
                    onChange={ventas.updateDraft}
                    list="sales-technicians"
                    required
                    placeholder="Nombre del técnico"
                    aria-invalid={Boolean(erroresVenta.technician)}
                    aria-describedby={erroresVenta.technician ? 'venta-tecnico-error' : undefined}
                    className={fieldClass('technician')}
                  />
                  <datalist id="sales-technicians">
                    {dashboardFilterOptions.technicians.map((technician) => (
                      <option key={technician} value={technician} />
                    ))}
                  </datalist>
                </FormField>
              </div>
            </>
          )}

{pasoActualVenta.key === 'valores' && (
            <>
              <p className="text-xs leading-relaxed text-slate-500">
                Define el servicio, la cantidad y los valores de la venta.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="venta-servicio"
                  label="Servicio"
                  required
                  error={erroresVenta.service}
                  className="sm:col-span-2"
                >
                  <input
                    id="venta-servicio"
                    name="service"
                    value={draft.service}
                    onChange={ventas.updateDraft}
                    list="sales-services"
                    required
                    placeholder="Tipo de servicio"
                    aria-invalid={Boolean(erroresVenta.service)}
                    aria-describedby={erroresVenta.service ? 'venta-servicio-error' : undefined}
                    className={fieldClass('service')}
                  />
                  <datalist id="sales-services">
                    {dashboardFilterOptions.serviceTypes.map((service) => (
                      <option key={service} value={service} />
                    ))}
                  </datalist>
                </FormField>

                <FormField id="venta-cantidad" label="Cantidad" required error={erroresVenta.quantity}>
                  <input
                    id="venta-cantidad"
                    type="number"
                    name="quantity"
                    value={draft.quantity}
                    onChange={ventas.updateDraft}
                    min="1"
                    step="1"
                    required
                    aria-invalid={Boolean(erroresVenta.quantity)}
                    aria-describedby={erroresVenta.quantity ? 'venta-cantidad-error' : undefined}
                    className={fieldClass('quantity')}
                  />
                </FormField>

                <FormField
                  id="venta-precio"
                  label="Precio unitario"
                  required
                  error={erroresVenta.unitPrice}
                >
                  <input
                    id="venta-precio"
                    type="number"
                    name="unitPrice"
                    value={draft.unitPrice}
                    onChange={ventas.updateDraft}
                    min="0"
                    step="1000"
                    required
                    aria-invalid={Boolean(erroresVenta.unitPrice)}
                    aria-describedby={erroresVenta.unitPrice ? 'venta-precio-error' : undefined}
                    className={fieldClass('unitPrice')}
                  />
                </FormField>

                <FormField id="venta-costo" label="Costo">
                  <input
                    id="venta-costo"
                    type="number"
                    name="cost"
                    value={draft.cost}
                    onChange={ventas.updateDraft}
                    min="0"
                    step="1000"
                    className={inputClassName}
                  />
                </FormField>

                <div className="flex items-center justify-between rounded-xl bg-verde-claro/60 px-3 py-2.5 text-sm sm:col-span-2">
                  <span className="font-semibold text-slate-700">Total estimado</span>
                  <span className="font-bold text-verde-oscuro">
                    {formatCurrency(Number(draft.quantity || 0) * Number(draft.unitPrice || 0))}
                  </span>
                </div>
              </div>
            </>
          )}

          {pasoActualVenta.key === 'detalle' && (
            <>
              <p className="text-xs leading-relaxed text-slate-500">
                Agrega una descripción y las observaciones finales de la venta.
              </p>

              <div className="grid gap-4">
                <FormField id="venta-descripcion" label="Descripción">
                  <input
                    id="venta-descripcion"
                    name="description"
                    value={draft.description}
                    onChange={ventas.updateDraft}
                    placeholder="Descripción de la venta"
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="venta-observaciones" label="Observaciones">
                  <textarea
                    id="venta-observaciones"
                    name="notes"
                    value={draft.notes}
                    onChange={ventas.updateDraft}
                    rows={4}
                    placeholder="Notas adicionales"
                    className={`${inputClassName} resize-y`}
                  />
                </FormField>
              </div>
            </>
          )}
        </form>
      </Modal>

      <ModalVer
        isOpen={ventas.isViewOpen}
        onClose={() => ventas.setIsViewOpen(false)}
        title="Ficha de la venta"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-white">
              <FiDollarSign aria-hidden="true" className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-base font-bold text-slate-900">
                  {draft.client || 'Cliente sin registrar'}
                </p>
                <StatusBadge status={draft.status} dot />
              </div>
              <p className="font-mono text-xs text-slate-500">
                {draft.id || 'Venta nueva'}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                {draft.service || 'Sin servicio asociado'}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <CampoDato label="Fecha">{formatDate(draft.date)}</CampoDato>
            <CampoDato label="Técnico">{draft.technician}</CampoDato>
            <CampoDato label="Servicio" className="sm:col-span-2">
              {draft.service}
            </CampoDato>
            <CampoDato label="Cantidad">{draft.quantity}</CampoDato>
            <CampoDato label="Precio unitario">
              {formatCurrency(draft.unitPrice)}
            </CampoDato>
            <CampoDato label="Costo">{formatCurrency(draft.cost)}</CampoDato>
            <CampoDato label="Total">
              <span className="text-verde-oscuro">
                {formatCurrency(
                  draft.status === 'Anulada'
                    ? 0
                    : Number(draft.quantity || 0) * Number(draft.unitPrice || 0),
                )}
              </span>
            </CampoDato>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <p className="text-[10px] font-bold tracking-wider text-slate-400">
              Observaciones
            </p>
            <p className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
              {draft.notes || 'Sin observaciones registradas.'}
            </p>
          </div>
        </div>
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