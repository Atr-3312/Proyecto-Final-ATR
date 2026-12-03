import { useEffect, useMemo, useState } from 'react';
import { initialAppointments } from '../services/agendaService';
import { getServicios } from '../../servicios/services/serviciosService';

const STORAGE_KEY = 'atr-agenda-appointments';

const emptyAppointment = {
  title: '',
  serviceId: '',
  serviceName: '',
  client: '',
  technician: '',
  date: '',
  time: '',
  type: 'Mantenimiento preventivo',
  status: 'Pendiente',
  address: '',
  notes: '',
  cancellationReason: '',
};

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
  const [servicios, setServicios] = useState([]);
  const [serviceError, setServiceError] = useState('');
  const [servicesLoaded, setServicesLoaded] = useState(false);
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

  useEffect(() => {
    const refreshServices = () => {
      try {
        setServicios(getServicios());
        setServiceError('');
      } catch (error) {
        setServiceError(
          error instanceof Error
            ? error.message
            : 'No se pudo cargar el catálogo de servicios.',
        );
      } finally {
        setServicesLoaded(true);
      }
    };

    const handleStorage = (event) => {
      if (event.key === null || event.key.startsWith('atr-servicios-catalogo')) {
        refreshServices();
      }
    };

    refreshServices();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const availableServices = useMemo(
    () => servicios.filter((servicio) => servicio.disponibilidad === 'Disponible'),
    [servicios],
  );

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
        appointment.serviceName ?? '',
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
    setDraft({
      ...emptyAppointment,
      ...appointment,
      serviceId: appointment.serviceId ?? '',
      serviceName: appointment.serviceName ?? '',
    });
    setIsFormOpen(true);
  };

  const openView = (appointment) => {
    setSelectedId(appointment.id);
    setDraft({ ...appointment });
    setIsViewOpen(true);
  };

  const openDelete = (appointment) => {
    if (appointment.status !== 'Cancelada') {
      notify('Cancela la cita y registra el motivo antes de eliminarla.', 'error');
      return;
    }

    setSelectedId(appointment.id);
    setDraft({ ...appointment });
    setIsDeleteOpen(true);
  };

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({
      ...current,
      [name]: value,
      ...(name === 'serviceId'
        ? { serviceName: servicios.find((servicio) => servicio.id === value)?.nombre ?? '' }
        : {}),
    }));
  };

  const saveAppointment = (event) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.client.trim() || !draft.technician
      || !draft.date || !draft.time) {
      notify('Completa todos los campos obligatorios.', 'error');
      return;
    }

    if (!selectedId && !draft.serviceId) {
      notify('Selecciona un servicio disponible.', 'error');
      return;
    }

    let selectedService = null;
    if (draft.serviceId) {
      try {
        selectedService = getServicios().find(
          (servicio) => servicio.id === draft.serviceId,
        ) ?? null;
      } catch (error) {
        notify(
          error instanceof Error
            ? error.message
            : 'No se pudo validar la disponibilidad del servicio.',
          'error',
        );
        return;
      }

      const currentAppointment = appointments.find(
        (appointment) => appointment.id === selectedId,
      );
      const keepsExistingAssociation = Boolean(
        selectedId && currentAppointment?.serviceId === draft.serviceId,
      );

      if (
        (!selectedService || selectedService.disponibilidad !== 'Disponible')
        && !keepsExistingAssociation
      ) {
        notify('El servicio seleccionado ya no está disponible. Elige otro servicio.', 'error');
        return;
      }
    }

    const appointmentDraft = {
      ...draft,
      serviceName: selectedService?.nombre ?? draft.serviceName,
    };

    setIsSaving(true);
    if (selectedId) {
      const nextAppointments = appointments.map((appointment) => (
        appointment.id === selectedId ? { ...appointmentDraft, id: selectedId } : appointment
      ));
      persist(nextAppointments);
      notify('Cita actualizada correctamente.');
    } else {
      const nextAppointment = {
        ...appointmentDraft,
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
      notify('No se puede eliminar esta cita.', 'error');
      return;
    }
    if (appointment.status !== 'Cancelada') {
      notify('Cancela la cita y registra el motivo antes de eliminarla.', 'error');
      setIsDeleteOpen(false);
      return;
    }

    persist(appointments.filter((item) => item.id !== selectedId));
    setIsDeleteOpen(false);
    setSelectedId(null);
    notify(`Cita "${appointment.title}" eliminada.`);
  };

  const cancelAppointment = (appointment, cancellationReason) => {
    const reason = String(cancellationReason ?? '').trim();
    if (!reason) {
      notify('Escribe el motivo de cancelación.', 'error');
      return false;
    }

    const currentAppointment = appointments.find((item) => item.id === appointment.id);
    if (!currentAppointment || currentAppointment.status === 'Cancelada') {
      notify('No se puede cancelar esta cita.', 'error');
      return false;
    }

    const nextAppointments = appointments.map((item) => (
      item.id === appointment.id
        ? { ...item, status: 'Cancelada', cancellationReason: reason }
        : item
    ));
    persist(nextAppointments);
    setIsViewOpen(false);
    notify(`Cita "${currentAppointment.title}" cancelada.`);
    return true;
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setDateFilter('');
  };

  return {
    appointments,
    servicios,
    availableServices,
    serviceError,
    servicesLoaded,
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