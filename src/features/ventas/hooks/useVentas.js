import { useMemo, useState } from 'react';
import { initialSales, saleStatuses } from '../services/ventasService';

const STORAGE_KEY = 'atr-sales';
const PAGE_SIZES = [7, 10, 25];

const emptySale = {
  date: '',
  client: '',
  service: '',
  technician: '',
  description: '',
  quantity: 1,
  unitPrice: '',
  cost: '',
  status: 'Pendiente',
  notes: '',
};

function loadSales() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialSales;
  } catch {
    return initialSales;
  }
}

export default function useVentas() {
  const [sales, setSales] = useState(loadSales);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [requestedPage, setRequestedPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(emptySale);
  const [notification, setNotification] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const notify = (message, variant = 'success') => {
    setNotification({ id: Date.now(), message, variant });
  };

  const persist = (nextSales) => {
    setSales(nextSales);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSales));
  };

  const filteredSales = useMemo(() => sales
    .filter((sale) => {
      const term = search.trim().toLowerCase();
      const matchesSearch = !term || [
        sale.id,
        sale.client,
        sale.service,
        sale.technician,
        sale.description,
      ].some((value) => String(value).toLowerCase().includes(term));
      return matchesSearch
        && (!statusFilter || sale.status === statusFilter)
        && (!dateFilter || sale.date === dateFilter);
    })
    .sort((a, b) => b.date.localeCompare(a.date)),
  [sales, search, statusFilter, dateFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredSales.length / pageSize));
  const currentPage = Math.min(requestedPage, pageCount);
  const pageSales = filteredSales.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const setPageSize = (value) => {
    setPageSizeState(Number(value));
    setRequestedPage(1);
  };

  const totals = useMemo(() => filteredSales.reduce((result, sale) => {
    const subtotal = sale.status === 'Anulada'
      ? 0
      : Number(sale.quantity || 0) * Number(sale.unitPrice || 0);
    const cost = sale.status === 'Anulada' ? 0 : Number(sale.cost || 0);
    result.income += subtotal;
    result.cost += cost;
    result.pending += sale.status === 'Pendiente' ? subtotal : 0;
    result.count += 1;
    return result;
  }, { income: 0, cost: 0, pending: 0, count: 0 }),
  [filteredSales]);

  const openCreate = () => {
    setSelectedId(null);
    setDraft(emptySale);
    setIsFormOpen(true);
  };

  const openEdit = (sale) => {
    setSelectedId(sale.id);
    setDraft({ ...sale });
    setIsFormOpen(true);
  };

  const openView = (sale) => {
    setSelectedId(sale.id);
    setDraft({ ...sale });
    setIsViewOpen(true);
  };

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const saveSale = (event) => {
    event.preventDefault();
    if (!draft.date || !draft.client.trim() || !draft.service.trim()
      || !draft.technician.trim() || Number(draft.quantity) <= 0
      || draft.unitPrice === '' || Number(draft.unitPrice) < 0) {
      notify('Completa los campos obligatorios y verifica los valores.', 'error');
      return;
    }

    setIsSaving(true);
    const normalized = {
      ...draft,
      quantity: Number(draft.quantity),
      unitPrice: Number(draft.unitPrice),
      cost: Number(draft.cost || 0),
    };

    if (selectedId) {
      const existingSale = sales.find((sale) => sale.id === selectedId);
      if (existingSale?.status === 'Pagada' && normalized.status === 'Anulada') {
        notify('No se puede eliminar una venta pagada.', 'error');
        return;
      }
      persist(sales.map((sale) => (
        sale.id === selectedId ? { ...normalized, id: selectedId } : sale
      )));
      notify('Venta actualizada correctamente.');
    } else {
      const nextNumber = sales.length
        ? Math.max(...sales.map((sale) => Number(String(sale.id).replace(/\D/g, '')) || 1000)) + 1
        : 1001;
      persist([{ ...normalized, id: `VTA-${String(nextNumber).padStart(4, '0')}` }, ...sales]);
      notify('Venta registrada correctamente.');
    }
    setIsSaving(false);
    setRequestedPage(1);
    setIsFormOpen(false);
  };

  const changeSaleStatus = (saleId, status) => {
    if (!saleStatuses.includes(status) || status === 'Anulada') {
      notify('El estado seleccionado no es válido.', 'error');
      return;
    }

    const sale = sales.find((item) => item.id === saleId);
    if (!sale) {
      notify('No se puede cambiar el estado de esta venta.', 'error');
      return;
    }
    if (sale.status === 'Anulada' && status !== 'Pendiente') {
      notify('Una venta anulada solo se puede restaurar como pendiente.', 'error');
      return;
    }

    persist(sales.map((item) => (
      item.id === saleId ? { ...item, status } : item
    )));
    notify('Estado de venta actualizado correctamente.');
  };

  const cancelSale = (saleId) => {
    const sale = sales.find((item) => item.id === saleId);
    if (!sale || sale.status !== 'Pendiente') {
      notify('Solo se pueden anular ventas pendientes.', 'error');
      return;
    }

    persist(sales.map((item) => (
      item.id === saleId ? { ...item, status: 'Anulada' } : item
    )));
    setIsCancelOpen(false);
    notify('Venta anulada correctamente.');
  };

  const requestCancelSale = (sale) => {
    if (sale.status === 'Pagada') {
      notify('No se puede anular una venta pagada.', 'error');
      return;
    }
    if (sale.status === 'Anulada') {
      notify('Esta venta ya se encuentra anulada.', 'error');
      return;
    }
    setSelectedId(sale.id);
    setDraft({ ...sale });
    setIsCancelOpen(true);
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setDateFilter('');
    setRequestedPage(1);
  };

  const updateSearch = (value) => {
    setSearch(value);
    setRequestedPage(1);
  };

  const updateStatusFilter = (value) => {
    setStatusFilter(value);
    setRequestedPage(1);
  };

  const updateDateFilter = (value) => {
    setDateFilter(value);
    setRequestedPage(1);
  };

  const exportCsv = () => {
    const headers = [
      'Nro. venta',
      'Fecha',
      'Cliente',
      'Servicio',
      'Técnico',
      'Cantidad',
      'Precio unitario',
      'Costo',
      'Estado',
    ];
    const rows = filteredSales.map((sale) => [
      sale.id,
      sale.date,
      sale.client,
      sale.service,
      sale.technician,
      sale.quantity,
      sale.unitPrice,
      sale.cost,
      sale.status,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ventas-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify('Exportación CSV generada.');
  };

  return {
    sales,
    filteredSales,
    pageSales,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    setPageSize,
    setCurrentPage: setRequestedPage,
    totals,
    search,
    setSearch: updateSearch,
    statusFilter,
    setStatusFilter: updateStatusFilter,
    dateFilter,
    setDateFilter: updateDateFilter,
    clearFilters,
    isFormOpen,
    setIsFormOpen,
    isViewOpen,
    setIsViewOpen,
    isCancelOpen,
    setIsCancelOpen,
    draft,
    selectedId,
    isSaving,
    notification,
    clearNotification: () => setNotification(null),
    openCreate,
    openEdit,
    openView,
    updateDraft,
    saveSale,
    changeSaleStatus,
    cancelSale,
    requestCancelSale,
    exportCsv,
  };
}