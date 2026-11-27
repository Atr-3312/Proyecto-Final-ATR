import { useMemo, useState } from 'react';
import { initialClients } from '../services/clientesService';

const STORAGE_KEY = 'atr-clients';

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
    setIsFormOpen(false);
  };

  const deleteClient = () => {
    const client = clients.find((item) => item.id === selectedId);
    persist(clients.filter((item) => item.id !== selectedId));
    setIsDeleteOpen(false);
    setSelectedId(null);
    notify(client ? `Cliente "${client.name}" eliminado.` : 'Cliente eliminado.');
  };

  const toggleClientStatus = (client) => {
    const status = client.status === 'Activo' ? 'Inactivo' : 'Activo';
    persist(clients.map((item) => (
      item.id === client.id ? { ...item, status } : item
    )));
    notify(`Cliente "${client.name}" ahora está ${status.toLowerCase()}.`);
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
  };

  return {
    clients,
    filteredClients,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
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
    toggleClientStatus,
  };
}