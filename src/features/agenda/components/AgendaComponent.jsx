import {
  FiCalendar,
  FiClock,
  FiFilter,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiMapPin,
  FiSearch,
  FiTrash2,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { useState } from 'react';
import {
  Boton,
  BotonCrear,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  Notificacion,
} from '../../../shared/components';
import useAgenda from '../hooks/useAgenda';
import {
  appointmentStatuses,
  appointmentTypes,
  technicians,
} from '../services/agendaService';

const statusStyles = {
  Pendiente: 'bg-amber-100 text-amber-800',
  Confirmada: 'bg-blue-100 text-blue-800',
  Completada: 'bg-green-100 text-green-800',
  Cancelada: 'bg-rose-100 text-rose-800',
};

const inputClassName = 'mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20';
const DAY_SLOT_HEIGHT = 34;

function formatDate(date) {
  if (!date) return '';
  return new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`));
}

export default function AgendaComponent() {
  const agenda = useAgenda();
  const {
    draft,
    notification,
  } = agenda;
  const isDraftServiceAvailable = agenda.availableServices.some(
    (servicio) => servicio.id === draft.serviceId,
  );
  const selectedService = agenda.servicios.find(
    (servicio) => servicio.id === draft.serviceId,
  );
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('Día');
  const [cancellationTarget, setCancellationTarget] = useState(null);
  const [cancellationReason, setCancellationReason] = useState('');
  const [currentMonth, setCurrentMonth] = useState(() => {
    const firstDate = agenda.appointments[0]?.date;
    return firstDate ? new Date(`${firstDate}T12:00:00`) : new Date();
  });
  const [selectedDate, setSelectedDate] = useState(
    agenda.appointments[0]?.date || new Date().toISOString().slice(0, 10),
  );

  const requestCancellation = (appointment, closeDetails = false) => {
    if (closeDetails) agenda.setIsViewOpen(false);
    setCancellationTarget(appointment);
    setCancellationReason('');
  };

  const submitCancellation = (event) => {
    event.preventDefault();
    if (!cancellationTarget) return;

    if (agenda.cancelAppointment(cancellationTarget, cancellationReason)) {
      setCancellationTarget(null);
      setCancellationReason('');
    }
  };

  const monthLabel = new Intl.DateTimeFormat('es-CO', {
    month: 'long',
    year: 'numeric',
  }).format(currentMonth);

  const toDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const addToSelectedDate = (offset) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + offset);
    const nextDate = toDateKey(date);
    setSelectedDate(nextDate);
    setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1, 12));
  };

  const movePeriod = (direction) => {
    if (viewMode === 'Mes') {
      setCurrentMonth((current) => new Date(
        current.getFullYear(),
        current.getMonth() + direction,
        1,
        12,
      ));
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + direction,
        1,
        12,
      );
      setSelectedDate(toDateKey(date));
      return;
    }
    addToSelectedDate(direction * (viewMode === 'Semana' ? 7 : 1));
  };

  const dayAppointments = agenda.filteredAppointments.filter(
    (appointment) => appointment.date === selectedDate,
  );
  const todayAppointments = agenda.appointments.filter(
    (appointment) => appointment.date === selectedDate,
  );
  const completedCount = todayAppointments.filter(
    (appointment) => appointment.status === 'Completada',
  ).length;
  const pendingCount = todayAppointments.length - completedCount;
  const weekStart = (() => {
    const date = new Date(`${selectedDate}T12:00:00`);
    const mondayOffset = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - mondayOffset);
    return date;
  })();
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    return date;
  });
  const monthGrid = (() => {
    const firstDay = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      1,
      12,
    );
    const gridStart = new Date(firstDay);
    gridStart.setDate(firstDay.getDate() - ((firstDay.getDay() + 6) % 7));
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      return date;
    });
  })();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-3 md:px-8 md:py-4">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[28px] font-extrabold tracking-tight text-slate-900">
              Agenda Operativa
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Programación de mantenimientos y asignación de técnicos.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((visible) => !visible)}
              className="flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-600 shadow-sm hover:bg-slate-50"
            >
              <FiFilter aria-hidden="true" />
              Filtros
            </button>
            <button
              type="button"
              onClick={() => agenda.openCreate(selectedDate)}
              className="flex h-9 items-center gap-2 rounded-lg bg-verde-oscuro px-3 text-xs font-bold text-white shadow-sm hover:bg-verde-trans"
            >
              <span className="text-base leading-none">+</span>
              Nueva cita
            </button>
          </div>
        </div>

        {showFilters && (
        <section aria-label="Filtros de agenda" className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_180px_180px_auto] md:items-end">
            <label className="text-xs font-bold text-slate-700">
              Buscar
              <span className="relative mt-1.5 block">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={agenda.search}
                  onChange={(event) => agenda.setSearch(event.target.value)}
                  placeholder="Cliente, técnico o título"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20"
                />
              </span>
            </label>

            <label className="text-xs font-bold text-slate-700">
              Estado
              <select
                value={agenda.statusFilter}
                onChange={(event) => agenda.setStatusFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              >
                <option value="">Todos</option>
                {appointmentStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>

            <label className="text-xs font-bold text-slate-700">
              Fecha
              <input
                type="date"
                value={agenda.dateFilter}
                onChange={(event) => {
                  agenda.setDateFilter(event.target.value);
                  if (event.target.value) {
                    setSelectedDate(event.target.value);
                    const date = new Date(`${event.target.value}T12:00:00`);
                    setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1, 12));
                  }
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              />
            </label>

            <Boton
              variant="secundario"
              onClick={() => {
                agenda.clearFilters();
                setSelectedDate(agenda.appointments[0]?.date || new Date().toISOString().slice(0, 10));
              }}
              title="Limpiar filtros"
            >
              <FiX className="mr-2" aria-hidden="true" />
              Limpiar
            </Boton>
          </div>
        </section>
        )}

        <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,2.35fr)_250px]">
          <section aria-label="Calendario operativo" className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex h-11 items-center justify-between border-b border-slate-200 px-4">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => movePeriod(-1)} aria-label="Periodo anterior" className="p-1 text-slate-500 hover:text-slate-800">
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span className="min-w-[120px] text-center text-sm font-extrabold capitalize text-slate-800">
                  {monthLabel}
                </span>
                <button type="button" onClick={() => movePeriod(1)} aria-label="Periodo siguiente" className="p-1 text-slate-500 hover:text-slate-800">
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold text-slate-500">
                {['Día', 'Semana', 'Mes'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`rounded-md px-2.5 py-1 ${viewMode === mode ? 'bg-white text-slate-800 shadow-sm' : 'hover:text-slate-700'}`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {viewMode === 'Día' && (
            <div className="grid grid-cols-[52px_minmax(0,1fr)]">
              <div className="border-r border-slate-100 pt-3">
                {Array.from({ length: 9 }, (_, index) => (
                  <div key={index} className="h-[34px] pr-2 text-right text-[10px] text-slate-400">
                    {`${String(index + 8).padStart(2, '0')}:00`}
                  </div>
                ))}
              </div>
              <div className="relative h-[340px]">
                {Array.from({ length: 9 }, (_, index) => (
                  <div key={index} className="h-[34px] border-b border-slate-100" />
                ))}
                <div className="pointer-events-none absolute left-0 right-0 top-[102px] z-10 flex items-center">
                  <span className="h-2 w-2 -translate-x-1 rounded-full bg-rose-500" />
                  <span className="h-px flex-1 bg-rose-400" />
                </div>

                {dayAppointments.map((appointment, index) => {
                  const [hour, minute] = appointment.time.split(':').map(Number);
                  const top = ((hour - 8) + minute / 60) * DAY_SLOT_HEIGHT + 6;
                  const isPending = appointment.status === 'Pendiente';
                  const isCompleted = appointment.status === 'Completada';
                  const isCancelled = appointment.status === 'Cancelada';
                  const left = index % 2 === 0 ? '3%' : '58%';
                  const width = index % 2 === 0 ? '36%' : '38%';
                  return (
                    <article
                      key={appointment.id}
                      style={{ top, left, width }}
                      className={`absolute z-20 min-h-[72px] rounded-r-md border-l-2 px-2 py-1 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                        isCancelled
                          ? 'border-rose-400 bg-rose-50'
                          : isCompleted
                          ? 'border-emerald-500 bg-emerald-50'
                          : isPending
                            ? 'border-amber-400 bg-amber-50'
                            : 'border-sky-500 bg-sky-50'
                      }`}
                    >
                      <button type="button" onClick={() => agenda.openView(appointment)} className="w-full text-left">
                        <span className={`block text-[9px] font-extrabold ${isPending ? 'text-amber-700' : isCancelled ? 'text-rose-700' : 'text-sky-700'}`}>
                          {appointment.time} - {appointment.time === '09:00' ? '10:15' : '15:30'}
                        </span>
                        <span className="mt-1 block truncate text-[11px] font-extrabold text-slate-800">{appointment.title}</span>
                        <span className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                          <FiMapPin aria-hidden="true" />
                          <span className="truncate">{appointment.address}</span>
                        </span>
                      </button>
                      <div className="mt-1 flex justify-end gap-0.5">
                        <button type="button" onClick={() => agenda.openView(appointment)} title="Ver cita" aria-label={`Ver ${appointment.title}`} className="rounded p-1 text-slate-500 hover:bg-white hover:text-sky-700">
                          <FiEye className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => agenda.openEdit(appointment)} title="Editar cita" aria-label={`Editar ${appointment.title}`} className="rounded p-1 text-slate-500 hover:bg-white hover:text-emerald-700">
                          <FiEdit2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                        {appointment.status !== 'Cancelada' && (
                          <button type="button" onClick={() => requestCancellation(appointment)} title="Cancelar cita" aria-label={`Cancelar ${appointment.title}`} className="rounded p-1 text-slate-500 hover:bg-white hover:text-amber-700">
                            <FiX className="h-3 w-3" aria-hidden="true" />
                          </button>
                        )}
                        <button type="button" onClick={() => agenda.openDelete(appointment)} title="Eliminar cita" aria-label={`Eliminar ${appointment.title}`} className="rounded p-1 text-slate-500 hover:bg-white hover:text-rose-600">
                          <FiTrash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            )}

            {viewMode === 'Semana' && (
              <div className="grid h-[340px] grid-cols-7 divide-x divide-slate-100">
                {weekDates.map((date) => {
                  const dateKey = toDateKey(date);
                  const appointments = agenda.filteredAppointments.filter(
                    (appointment) => appointment.date === dateKey,
                  );
                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => {
                        setSelectedDate(dateKey);
                        setViewMode('Día');
                      }}
                      className={`min-w-0 px-1 pt-3 text-left ${dateKey === selectedDate ? 'bg-slate-50' : 'hover:bg-slate-50/70'}`}
                    >
                      <span className="block text-center text-[9px] font-bold text-slate-400">
                        {new Intl.DateTimeFormat('es-CO', { weekday: 'short' }).format(date)}
                      </span>
                      <span className={`mx-auto mt-1 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${dateKey === selectedDate ? 'bg-emerald-700 text-white' : 'text-slate-700'}`}>
                        {date.getDate()}
                      </span>
                      <span className="mt-3 block space-y-1.5">
                        {appointments.map((appointment) => (
                          <span
                            key={appointment.id}
                            className="block rounded border-l-2 border-sky-400 bg-sky-50 px-1.5 py-2"
                            onClick={(event) => {
                              event.stopPropagation();
                              agenda.openView(appointment);
                            }}
                          >
                            <span className="block text-[9px] font-extrabold text-sky-700">{appointment.time}</span>
                            <span className="mt-1 block truncate text-[9px] font-bold text-slate-700">{appointment.title}</span>
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {viewMode === 'Mes' && (
              <div>
                <div className="grid grid-cols-7 border-b border-slate-100">
                  {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => (
                    <div key={day} className="py-2 text-center text-[9px] font-extrabold text-slate-400">{day}</div>
                  ))}
                </div>
                <div className="grid h-[270px] grid-cols-7 grid-rows-6">
                  {monthGrid.map((date) => {
                    const dateKey = toDateKey(date);
                    const appointments = agenda.filteredAppointments.filter(
                      (appointment) => appointment.date === dateKey,
                    );
                    const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                    return (
                      <button
                        key={dateKey}
                        type="button"
                        onClick={() => {
                          setSelectedDate(dateKey);
                          setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1, 12));
                          setViewMode('Día');
                        }}
                        className={`border-b border-r border-slate-100 p-1.5 text-left hover:bg-slate-50 ${isCurrentMonth ? 'bg-white' : 'bg-slate-50/60 text-slate-300'}`}
                      >
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${dateKey === selectedDate ? 'bg-emerald-700 text-white' : ''}`}>
                          {date.getDate()}
                        </span>
                        {appointments.slice(0, 2).map((appointment) => (
                          <span key={appointment.id} className="mt-1 block truncate rounded bg-sky-50 px-1 py-0.5 text-[8px] font-bold text-sky-700">
                            {appointment.time} {appointment.title}
                          </span>
                        ))}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-3">
            <section className="rounded-xl border border-slate-200 bg-white p-3">
              <h2 className="text-[10px] font-extrabold tracking-wide text-slate-500">Estado de servicios hoy</h2>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-3 text-center">
                  <FiCheckCircle className="mx-auto text-emerald-500" aria-hidden="true" />
                  <strong className="mt-1 block text-sm text-slate-800">{completedCount}</strong>
                  <span className="text-[9px] text-slate-500">Completados</span>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-3 text-center">
                  <FiAlertCircle className="mx-auto text-amber-500" aria-hidden="true" />
                  <strong className="mt-1 block text-sm text-slate-800">{pendingCount}</strong>
                  <span className="text-[9px] text-slate-500">Pendientes</span>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
                <h2 className="text-[10px] font-extrabold tracking-wide text-slate-500">Disponibilidad técnica</h2>
                <button type="button" onClick={() => { agenda.setSearch(''); setShowFilters(true); }} className="text-[9px] font-bold text-slate-400 hover:text-slate-700">Ver todos</button>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { name: 'Carlos Mendoza', role: 'Especialista eléctrico', state: 'Libre', color: 'emerald' },
                  { name: 'Laura Pérez', role: 'Técnico de refrigeración', state: 'En ruta', color: 'amber' },
                  { name: 'Andrés Rodríguez', role: 'Mantenimiento industrial', state: 'Disponible', color: 'emerald' },
                ].map((technician, index) => (
                  <button
                    key={technician.name}
                    type="button"
                    onClick={() => {
                      agenda.setSearch(technician.name);
                      setShowFilters(true);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-3 text-left hover:bg-slate-50"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${index === 0 ? 'bg-emerald-100 text-emerald-700' : index === 1 ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-500'}`}>
                      {technician.name.split(' ').map((part) => part[0]).join('')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block truncate text-[11px] text-slate-700">{technician.name}</strong>
                      <span className="block truncate text-[9px] text-slate-400">{technician.role}</span>
                    </span>
                    <span className={`text-right text-[9px] font-bold ${technician.color === 'emerald' ? 'text-emerald-600' : technician.color === 'amber' ? 'text-amber-600' : 'text-slate-400'}`}>
                      {technician.state}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>

      <ModalFormulario
        isOpen={agenda.isFormOpen}
        onClose={() => agenda.setIsFormOpen(false)}
        onSubmit={agenda.saveAppointment}
        title={agenda.selectedId ? 'Editar cita' : 'Nueva cita'}
        isSaving={agenda.isSaving}
        className="agenda-form-modal"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Título de la cita *
            <input name="title" value={draft.title} onChange={agenda.updateDraft} required placeholder="Ej. Mantenimiento de cámara fría" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Servicio del catálogo{!agenda.selectedId ? ' *' : ''}
            <select
              name="serviceId"
              value={draft.serviceId ?? ''}
              onChange={agenda.updateDraft}
              required={!agenda.selectedId}
              disabled={!agenda.servicesLoaded || Boolean(agenda.serviceError)}
              className={inputClassName}
            >
              <option value="">
                {agenda.servicesLoaded
                  ? 'Selecciona un servicio disponible'
                  : 'Cargando servicios...'}
              </option>
              {agenda.availableServices.map((servicio) => (
                <option key={servicio.id} value={servicio.id}>
                  {servicio.nombre} · {servicio.tipo}
                </option>
              ))}
              {draft.serviceId && !isDraftServiceAvailable && (
                <option value={draft.serviceId} disabled>
                  {selectedService?.nombre ?? draft.serviceName ?? 'Servicio asociado'}
                  {selectedService ? ' · No disponible' : ' · No está en el catálogo'}
                </option>
              )}
            </select>
            {agenda.serviceError && (
              <span role="alert" className="mt-1 block font-medium text-rose-600">
                {agenda.serviceError}
              </span>
            )}
            {!agenda.serviceError
              && agenda.servicesLoaded
              && agenda.availableServices.length === 0 && (
                <span className="mt-1 block font-medium text-amber-700">
                  No hay servicios disponibles para agendar.
                </span>
              )}
          </label>
          <label className="text-xs font-bold text-slate-700">
            Cliente *
            <input name="client" value={draft.client} onChange={agenda.updateDraft} required placeholder="Nombre del cliente" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Técnico *
            <select name="technician" value={draft.technician} onChange={agenda.updateDraft} required className={inputClassName}>
              <option value="">Selecciona un técnico</option>
              {technicians.map((technician) => (
                <option key={technician} value={technician}>{technician}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Fecha *
            <input type="date" name="date" value={draft.date} onChange={agenda.updateDraft} required className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Hora *
            <input type="time" name="time" value={draft.time} onChange={agenda.updateDraft} required className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Tipo de servicio
            <select name="type" value={draft.type} onChange={agenda.updateDraft} className={inputClassName}>
              {appointmentTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Estado
            <select name="status" value={draft.status} onChange={agenda.updateDraft} className={inputClassName}>
              {appointmentStatuses
                .filter((status) => status !== 'Cancelada' || draft.status === 'Cancelada')
                .map((status) => (
                <option key={status} value={status}>{status}</option>
                ))}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Dirección
            <input name="address" value={draft.address} onChange={agenda.updateDraft} placeholder="Dirección del servicio" className={inputClassName} />
          </label>
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Notas
            <textarea name="notes" value={draft.notes} onChange={agenda.updateDraft} rows="2" placeholder="Observaciones adicionales" className={inputClassName} />
          </label>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={agenda.isViewOpen}
        onClose={() => agenda.setIsViewOpen(false)}
        title="Detalle de la cita"
      >
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-xs font-bold tracking-wide text-slate-400">Cita</dt>
            <dd className="mt-1 font-bold text-slate-900">{draft.title}</dd>
          </div>
          <div><dt className="text-xs font-bold text-slate-400">Cliente</dt><dd className="mt-1 text-slate-700">{draft.client}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Técnico</dt><dd className="mt-1 text-slate-700">{draft.technician}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Servicio del catálogo</dt><dd className="mt-1 text-slate-700">{draft.serviceName || 'Sin servicio asociado'}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Fecha y hora</dt><dd className="mt-1 text-slate-700">{formatDate(draft.date)} - {draft.time}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Estado</dt><dd className="mt-1"><span className={`rounded-full px-2 py-1 text-xs font-bold ${statusStyles[draft.status]}`}>{draft.status}</span></dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Tipo</dt><dd className="mt-1 text-slate-700">{draft.type}</dd></div>
          {draft.status === 'Cancelada' && draft.cancellationReason && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-bold text-slate-400">Motivo de cancelación</dt>
              <dd className="mt-1 whitespace-pre-wrap text-slate-700">{draft.cancellationReason}</dd>
            </div>
          )}
          <div><dt className="text-xs font-bold text-slate-400">Dirección</dt><dd className="mt-1 flex gap-2 text-slate-700"><FiMapPin className="mt-0.5 shrink-0 text-verde-oscuro" aria-hidden="true" />{draft.address || 'No registrada'}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Notas</dt><dd className="mt-1 whitespace-pre-wrap text-slate-700">{draft.notes || 'Sin notas'}</dd></div>
        </dl>
        <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => {
              agenda.setIsViewOpen(false);
              agenda.openEdit(draft);
            }}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Editar
          </button>
          {draft.status !== 'Cancelada' && (
            <button
              type="button"
              onClick={() => requestCancellation(draft, true)}
              className="rounded-lg border border-amber-200 px-3 py-2 text-xs font-bold text-amber-700 hover:bg-amber-50"
            >
              Cancelar
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              agenda.setIsViewOpen(false);
              agenda.openDelete(draft);
            }}
            className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            Eliminar
          </button>
        </div>
      </ModalVer>

      <ModalFormulario
        isOpen={Boolean(cancellationTarget)}
        onClose={() => {
          setCancellationTarget(null);
          setCancellationReason('');
        }}
        onSubmit={submitCancellation}
        title="Cancelar cita"
      >
        <label className="block text-xs font-bold text-slate-700">
          Motivo de cancelación *
          <textarea
            value={cancellationReason}
            onChange={(event) => setCancellationReason(event.target.value)}
            required
            rows="4"
            maxLength={500}
            placeholder="Describe por qué se cancela esta cita"
            className={inputClassName}
          />
        </label>
      </ModalFormulario>

      <ModalEliminar
        isOpen={agenda.isDeleteOpen}
        onClose={() => agenda.setIsDeleteOpen(false)}
        onConfirm={agenda.deleteAppointment}
        title="Eliminar cita"
      >
        <p className="text-sm text-slate-600">
          ¿Deseas eliminar la cita <strong className="text-slate-900">{draft.title}</strong>? Esta acción no se puede deshacer.
        </p>
      </ModalEliminar>

      <Notificacion
        key={notification?.id}
        message={notification?.message}
        variant={notification?.variant}
        onClose={agenda.clearNotification}
      />
    </>
  );
}