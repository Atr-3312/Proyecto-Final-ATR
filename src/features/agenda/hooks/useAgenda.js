import { useMemo, useState } from 'react';
import { initialAppointments } from '../services/agendaService';

const STORAGE_KEY = 'atr-agenda-appointments';

const emptyAppointment = {
  title: '',
  client: '',
  technician: '',
  date: '',
  time: '',
  type: 'Mantenimiento preventivo',
  status: 'Pendiente',
  address: '',
  notes: '',
};

const isDeletionBlocked = (appointment) => (
  appointment.status === 'Pendiente' || appointment.status === 'Completada'
);

function loadAppointments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialAppointments;
  } catch {
    return initialAppointments;
  }
}

export default function useAgenda() {
  const [appointments, setAppointments] = useState(loadAppointments);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(emptyAppointment);
  const [notification, setNotification] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const notify = (message, variant = 'success') => {
    setNotification({ id: Date.now(), message, variant });
  };

  const persist = (nextAppointments) => {
    setAppointments(nextAppointments);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAppointments));
  };

  const filteredAppointments = useMemo(() => appointments
    .filter((appointment) => {
      const term = search.trim().toLowerCase();
      const matchesSearch = !term || [
        appointment.title,
        appointment.client,
        appointment.technician,
        appointment.address,
      ].some((value) => value.toLowerCase().includes(term));
      return matchesSearch
        && (!statusFilter || appointment.status === statusFilter)
        && (!dateFilter || appointment.date === dateFilter);
    })
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
  [appointments, search, statusFilter, dateFilter]);

  const openCreate = (date) => {
    setSelectedId(null);
    setDraft({
      ...emptyAppointment,
      date: date || '',
    });
    setIsFormOpen(true);
  };

  const openEdit = (appointment) => {
    setSelectedId(appointment.id);
    setDraft({ ...appointment });
    setIsFormOpen(true);
  };

  const openView = (appointment) => {
    setSelectedId(appointment.id);
    setDraft({ ...appointment });
    setIsViewOpen(true);
  };

  const openDelete = (appointment) => {
    if (isDeletionBlocked(appointment)) {
      notify('No se puede eliminar una cita pendiente o completada.', 'error');
      return;
    }
    setSelectedId(appointment.id);
    setDraft({ ...appointment });
    setIsDeleteOpen(true);
  };

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const saveAppointment = (event) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.client.trim() || !draft.technician
      || !draft.date || !draft.time) {
      notify('Completa todos los campos obligatorios.', 'error');
      return;
    }

    setIsSaving(true);
    if (selectedId) {
      const nextAppointments = appointments.map((appointment) => (
        appointment.id === selectedId ? { ...draft, id: selectedId } : appointment
      ));
      persist(nextAppointments);
      notify('Cita actualizada correctamente.');
    } else {
      const nextAppointment = {
        ...draft,
        id: `appointment-${Date.now()}`,
      };
      persist([nextAppointment, ...appointments]);
      notify('Cita creada correctamente.');
    }
    setIsSaving(false);
    setIsFormOpen(false);
  };

  const deleteAppointment = () => {
    const appointment = appointments.find((item) => item.id === selectedId);
    if (!appointment) {
      setIsDeleteOpen(false);
      setSelectedId(null);
      notify('No se encontró la cita que intentas eliminar.', 'error');
      return;
    }
    if (isDeletionBlocked(appointment)) {
      setIsDeleteOpen(false);
      setSelectedId(null);
      notify('No se puede eliminar una cita pendiente o completada.', 'error');
      return;
    }
    persist(appointments.filter((item) => item.id !== selectedId));
    setIsDeleteOpen(false);
    setSelectedId(null);
    notify(`Cita "${appointment.title}" eliminada.`);
  };

  const cancelAppointment = (appointment, reason) => {
    const cancellationReason = reason?.trim();
    if (!cancellationReason) {
      notify('Ingresa el motivo de cancelación.', 'error');
      return false;
    }

    const currentAppointment = appointments.find((item) => item.id === appointment.id);
    if (!currentAppointment || currentAppointment.status === 'Cancelada') {
      notify('No se puede cancelar esta cita.', 'error');
      return false;
    }

    const nextAppointments = appointments.map((item) => (
      item.id === appointment.id
        ? {
          ...item,
          status: 'Cancelada',
          cancellationReason,
          cancelledAt: new Date().toISOString(),
        }
        : item
    ));
    persist(nextAppointments);
    setIsViewOpen(false);
    notify(`Cita "${appointment.title}" cancelada.`);
    return true;
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setDateFilter('');
  };

  return {
    appointments,
    filteredAppointments,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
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
    saveAppointment,
    deleteAppointment,
    cancelAppointment,
  };
}