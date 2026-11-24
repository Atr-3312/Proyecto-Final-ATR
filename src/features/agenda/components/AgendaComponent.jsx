import {
  FiCalendar,
  FiClock,
  FiEdit2,
  FiEye,
  FiMapPin,
  FiSearch,
  FiTrash2,
  FiUser,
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

const inputClassName = 'mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-verde-oscuro focus:ring-2 focus:ring-verde-oscuro/20';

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

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Agenda
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Programa, consulta y administra las citas de servicio.
            </p>
          </div>
          <BotonCrear entidad="cita" onClick={agenda.openCreate} />
        </div>

        <section aria-label="Filtros de agenda" className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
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
                onChange={(event) => agenda.setDateFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-verde-oscuro"
              />
            </label>

            <Boton
              variant="secundario"
              onClick={agenda.clearFilters}
              title="Limpiar filtros"
            >
              <FiX className="mr-2" aria-hidden="true" />
              Limpiar
            </Boton>
          </div>
        </section>

        <section aria-label="Citas programadas" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {agenda.filteredAppointments.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FiCalendar className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
              <p className="mt-3 font-bold text-slate-700">No hay citas para mostrar</p>
              <p className="mt-1 text-sm text-slate-500">
                Ajusta los filtros o crea una nueva cita.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {agenda.filteredAppointments.map((appointment) => (
                <article key={appointment.id} className="grid gap-4 p-5 transition-colors hover:bg-slate-50/70 md:grid-cols-[minmax(220px,1.4fr)_minmax(180px,1fr)_180px_auto] md:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-slate-900">{appointment.title}</h2>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-extrabold ${statusStyles[appointment.status] || 'bg-slate-100 text-slate-700'}`}>
                        {appointment.status}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                      <FiUser className="shrink-0" aria-hidden="true" />
                      {appointment.client}
                    </p>
                  </div>

                  <div className="space-y-1 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <FiCalendar className="text-verde-oscuro" aria-hidden="true" />
                      {formatDate(appointment.date)}
                    </p>
                    <p className="flex items-center gap-2">
                      <FiClock className="text-verde-oscuro" aria-hidden="true" />
                      {appointment.time}
                    </p>
                  </div>

                  <div className="text-sm">
                    <p className="font-semibold text-slate-700">{appointment.technician}</p>
                    <p className="mt-1 text-xs text-slate-500">{appointment.type}</p>
                  </div>

                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => agenda.openView(appointment)} aria-label={`Ver ${appointment.title}`} title="Ver detalle" className="rounded-lg p-2 text-slate-500 hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                      <FiEye aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => agenda.openEdit(appointment)} aria-label={`Editar ${appointment.title}`} title="Editar" className="rounded-lg p-2 text-slate-500 hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro">
                      <FiEdit2 aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => agenda.openDelete(appointment)} aria-label={`Eliminar ${appointment.title}`} title="Eliminar" className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600">
                      <FiTrash2 aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <ModalFormulario
        isOpen={agenda.isFormOpen}
        onClose={() => agenda.setIsFormOpen(false)}
        onSubmit={agenda.saveAppointment}
        title={agenda.selectedId ? 'Editar cita' : 'Nueva cita'}
        isSaving={agenda.isSaving}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold text-slate-700 sm:col-span-2">
            Título de la cita *
            <input name="title" value={draft.title} onChange={agenda.updateDraft} required placeholder="Ej. Mantenimiento de cámara fría" className={inputClassName} />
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
              {appointmentStatuses.map((status) => (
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
            <textarea name="notes" value={draft.notes} onChange={agenda.updateDraft} rows="3" placeholder="Observaciones adicionales" className={inputClassName} />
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
            <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Cita</dt>
            <dd className="mt-1 font-bold text-slate-900">{draft.title}</dd>
          </div>
          <div><dt className="text-xs font-bold text-slate-400">Cliente</dt><dd className="mt-1 text-slate-700">{draft.client}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Técnico</dt><dd className="mt-1 text-slate-700">{draft.technician}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Fecha y hora</dt><dd className="mt-1 text-slate-700">{formatDate(draft.date)} - {draft.time}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Estado</dt><dd className="mt-1"><span className={`rounded-full px-2 py-1 text-xs font-bold ${statusStyles[draft.status]}`}>{draft.status}</span></dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Tipo</dt><dd className="mt-1 text-slate-700">{draft.type}</dd></div>
          <div><dt className="text-xs font-bold text-slate-400">Dirección</dt><dd className="mt-1 flex gap-2 text-slate-700"><FiMapPin className="mt-0.5 shrink-0 text-verde-oscuro" aria-hidden="true" />{draft.address || 'No registrada'}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs font-bold text-slate-400">Notas</dt><dd className="mt-1 whitespace-pre-wrap text-slate-700">{draft.notes || 'Sin notas'}</dd></div>
        </dl>
      </ModalVer>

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