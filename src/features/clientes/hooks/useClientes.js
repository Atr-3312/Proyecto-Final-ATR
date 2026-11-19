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
    .sort((a, b) => a.name.localeCompare(b.name, 'es')),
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

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
  };

  const exportCsv = () => {
    const headers = [
      'Código',
      'Cliente',
      'Persona de contacto',
      'Correo electrónico',
      'Teléfono',
      'Dirección',
      'Estado',
      'Notas',
    ];
    const rows = filteredClients.map((client) => [
      client.id,
      client.name,
      client.contact,
      client.email,
      client.phone,
      client.address,
      client.status,
      client.notes,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `clientes-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify('Exportación CSV generada.');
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
    exportCsv,
  };
}