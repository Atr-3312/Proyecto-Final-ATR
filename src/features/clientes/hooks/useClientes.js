import { useMemo, useState } from 'react';
import { clientStatuses, initialClients } from '../services/clientesService';

const STORAGE_KEY = 'atr-clients';
const PAGE_SIZES = [7, 10, 25];

const emptyClient = {
  name: '',
  contact: '',
  email: '',
  phone: '',
  address: '',
  status: 'Activo',
  notes: '',
};

function loadClients() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialClients;
  } catch {
    return initialClients;
  }
}

export default function useClientes() {
  const [clients, setClients] = useState(loadClients);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [requestedPage, setRequestedPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(emptyClient);
  const [notification, setNotification] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const notify = (message, variant = 'success') => {
    setNotification({ id: Date.now(), message, variant });
  };

  const persist = (nextClients) => {
    setClients(nextClients);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextClients));
  };

  const filteredClients = useMemo(() => clients
    .filter((client) => {
      const term = search.trim().toLowerCase();
      const matchesSearch = !term || [
        client.id,
        client.name,
        client.contact,
        client.email,
        client.phone,
        client.address,
      ].some((value) => String(value || '').toLowerCase().includes(term));
      return matchesSearch && (!statusFilter || client.status === statusFilter);
    })
    .sort((a, b) => {
      const statusOrder = { Activo: 0, Inactivo: 1 };
      const statusComparison = (statusOrder[a.status] ?? 2) - (statusOrder[b.status] ?? 2);

      if (statusComparison !== 0) {
        return statusComparison;
      }

      return a.name.localeCompare(b.name, 'es');
    }),
  [clients, search, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredClients.length / pageSize));
  const currentPage = Math.min(requestedPage, pageCount);
  const pageClients = filteredClients.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const rangeStart = filteredClients.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const rangeEnd = Math.min(currentPage * pageSize, filteredClients.length);

  const setPageSize = (value) => {
    setPageSizeState(Number(value));
    setRequestedPage(1);
  };

  const openCreate = () => {
    setSelectedId(null);
    setDraft(emptyClient);
    setIsFormOpen(true);
  };

  const openEdit = (client) => {
    setSelectedId(client.id);
    setDraft({ ...client });
    setIsFormOpen(true);
  };

  const openView = (client) => {
    setSelectedId(client.id);
    setDraft({ ...client });
    setIsViewOpen(true);
  };

  const openDelete = (client) => {
    setSelectedId(client.id);
    setDraft({ ...client });
    setIsDeleteOpen(true);
  };

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const saveClient = (event) => {
    event.preventDefault();
    const normalizedName = draft.name.trim();
    if (!normalizedName) {
      notify('El nombre del cliente es obligatorio.', 'error');
      return;
    }

    const duplicate = clients.some((client) => (
      client.id !== selectedId
      && client.name.trim().toLocaleLowerCase() === normalizedName.toLocaleLowerCase()
    ));
    if (duplicate) {
      notify('Ya existe un cliente con ese nombre.', 'error');
      return;
    }

    setIsSaving(true);
    const normalized = {
      ...draft,
      name: normalizedName,
      contact: draft.contact.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      notes: draft.notes.trim(),
    };

    if (selectedId) {
      persist(clients.map((client) => (
        client.id === selectedId ? { ...normalized, id: selectedId } : client
      )));
      notify('Cliente actualizado correctamente.');
    } else {
      const nextNumber = clients.length
        ? Math.max(...clients.map((client) => Number(String(client.id).replace(/\D/g, '')) || 1000)) + 1
        : 1001;
      persist([{ ...normalized, id: `CLI-${String(nextNumber).padStart(4, '0')}` }, ...clients]);
      notify('Cliente registrado correctamente.');
    }
    setIsSaving(false);
    setRequestedPage(1);
    setIsFormOpen(false);
  };

  const deleteClient = () => {
    const client = clients.find((item) => item.id === selectedId);
    persist(clients.filter((item) => item.id !== selectedId));
    setIsDeleteOpen(false);
    setSelectedId(null);
    notify(client ? `Cliente "${client.name}" eliminado.` : 'Cliente eliminado.');
  };

  const changeClientStatus = (clientId, status) => {
    if (!clientStatuses.includes(status)) {
      notify('El estado seleccionado no es válido.', 'error');
      return;
    }

    const client = clients.find((item) => item.id === clientId);
    if (!client) {
      notify('No se puede cambiar el estado de este cliente.', 'error');
      return;
    }

    if (client.status === status) return;

    persist(clients.map((item) => (
      item.id === clientId ? { ...item, status } : item
    )));
    notify(`Cliente "${client.name}" ahora está ${status.toLowerCase()}.`);
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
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

  return {
    clients,
    filteredClients,
    pageClients,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    setPageSize,
    rangeStart,
    rangeEnd,
    setCurrentPage: setRequestedPage,
    search,
    setSearch: updateSearch,
    statusFilter,
    setStatusFilter: updateStatusFilter,
    clearFilters,
    isFormOpen,
    setIsFormOpen,
    isViewOpen,
    setIsViewOpen,
    isDeleteOpen,
    setIsDeleteOpen,
    draft,
    selectedId,
    isSaving,
    notification,
    clearNotification: () => setNotification(null),
    openCreate,
    openEdit,
    openView,
    openDelete,
    updateDraft,
    saveClient,
    deleteClient,
    changeClientStatus,
  };
}