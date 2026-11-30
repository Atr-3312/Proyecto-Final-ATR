import React, { useEffect, useState } from 'react'
import {
  FiEdit2,
  FiTrash2,
  FiFileText,
  FiExternalLink,
  FiTool,
  FiImage,
  FiClock,
  FiActivity,
} from 'react-icons/fi'
import Boton from '../../../shared/components/Boton'
import ModalVer from '../../../shared/components/ModalVer'

const formatDate = (date) => (
  date
    ? new Intl.DateTimeFormat('es-CO', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`))
    : '—'
)

const sections = [
  { id: 'resumen', label: 'Resumen', icon: FiActivity },
  { id: 'trabajo-previo', label: 'Trabajo previo', icon: FiTool },
  { id: 'evidencias', label: 'Evidencias', icon: FiImage },
  { id: 'historial-soporte', label: 'Historial y soporte', icon: FiClock },
]

const detailLabelClass = 'text-[11px] font-extrabold uppercase tracking-[0.1em] text-sky-700'
const detailCardClass = 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm'

export default function GarantiaDetalle({ reclamacion, onClose, onEdit, onDelete, onStatusChange }) {
  const [activeSection, setActiveSection] = useState('resumen')
  const statusOptions = [
    'Recibida',
    'En Revisión Técnica',
    'Aprobada (Procedente)',
    'Rechazada (No procedente)',
    'Cerrada',
  ]
  const tecnico = reclamacion?.tecnicoAsignado || 'Sin asignar'
  const iniciales = tecnico === 'Sin asignar'
    ? '—'
    : tecnico.split(' ').map((parte) => parte[0]).join('').slice(0, 2).toUpperCase()
  const selectedSection = sections.find((section) => section.id === activeSection) || sections[0]
  const SectionIcon = selectedSection.icon
  const activeSectionNumber = sections.findIndex((section) => section.id === activeSection) + 1

  useEffect(() => {
    setActiveSection('resumen')
  }, [reclamacion?.id])

  return (
    <ModalVer
      isOpen={Boolean(reclamacion)}
      onClose={onClose}
      title={`Detalle de garantía ${reclamacion?.idCaso || ''}`}
      className="m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-1rem)] max-w-5xl flex-col overflow-hidden rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50"
      headerClassName="shrink-0 border-b border-slate-200 px-5 py-4 sm:px-7"
      titleClassName="text-lg font-extrabold tracking-tight text-[#356c39] sm:text-xl"
      bodyClassName="flex min-h-0 flex-col overflow-hidden px-4 py-3 sm:px-6 sm:py-4"
      footerClassName="flex shrink-0 justify-end gap-2 border-t border-slate-200 bg-white px-4 py-3 sm:px-6"
      footer={(
        <>
          <Boton variant="secundario" onClick={() => onEdit(reclamacion)}>
            <FiEdit2 className="mr-2 h-4 w-4" aria-hidden="true" />
            Editar
          </Boton>
          <Boton variant="peligro" onClick={() => onDelete(reclamacion)}>
            <FiTrash2 className="mr-2 h-4 w-4" aria-hidden="true" />
            Eliminar
          </Boton>
          <Boton onClick={onClose}>Cerrar</Boton>
        </>
      )}
    >
      {reclamacion && (
        <>
          <div className="flex shrink-0 items-center justify-between gap-3 pb-3">
            <p className="min-w-0 truncate text-sm text-slate-500">
              {reclamacion.sitio} · {reclamacion.cliente}
            </p>
            <p className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
              Sección {activeSectionNumber} de {sections.length}
            </p>
          </div>

          <nav
            role="tablist"
            aria-label="Secciones del detalle de garantía"
            className="flex shrink-0 flex-wrap gap-1 border-b border-slate-200 pb-2"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                role="tab"
                id={`garantia-tab-${section.id}`}
                aria-selected={activeSection === section.id}
                aria-controls={`garantia-panel-${section.id}`}
                onClick={() => setActiveSection(section.id)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-700 ${
                  activeSection === section.id
                    ? 'bg-[#356c39] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <section.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {section.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 py-3">
            <SectionIcon className="h-4 w-4 text-[#356c39]" aria-hidden="true" />
            <h3 className="text-sm font-extrabold text-slate-800">{selectedSection.label}</h3>
            <span className="ml-auto rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
              {reclamacion.estado}
            </span>
          </div>

          <div
            id={`garantia-panel-${activeSection}`}
            role="tabpanel"
            aria-labelledby={`garantia-tab-${activeSection}`}
            className="min-h-0 overflow-hidden"
          >
            {activeSection === 'resumen' && (
              <div className="grid h-full content-start gap-3 sm:grid-cols-2">
                <section className={`${detailCardClass} sm:col-span-2`}>
                  <h3 className={detailLabelClass}>Falla alegada / descripción</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-slate-700">
                    {reclamacion.descripcion || 'Sin descripción registrada.'}
                  </p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Equipo implicado</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <FiTool aria-hidden="true" />
                    {reclamacion.equipo || 'No especificado'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Serie: {reclamacion.serieEquipo || 'No especificada'}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Motivo de reclamación</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{reclamacion.motivo || 'No especificado'}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Cliente / sitio</h3>
                  <p className="mt-1 text-sm font-bold text-slate-800">{reclamacion.cliente}</p>
                  <p className="text-xs text-slate-500">{reclamacion.sitio}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Fecha de reporte</h3>
                  <p className="mt-1 text-sm font-bold text-slate-800">{formatDate(reclamacion.fecha)}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Estado</h3>
                  <select
                    value={reclamacion.estado}
                    onChange={(event) => onStatusChange?.(reclamacion, event.target.value)}
                    aria-label="Cambiar estado de la garantía"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                  >
                    {statusOptions.map((estado) => <option key={estado} value={estado}>{estado}</option>)}
                  </select>
                </section>
              </div>
            )}

            {activeSection === 'trabajo-previo' && (
              <div className="grid h-full content-start gap-3 sm:grid-cols-2">
                <section className={`${detailCardClass} sm:col-span-2`}>
                  <h3 className={detailLabelClass}>Técnico asignado al caso</h3>
                  <p className="mt-1 text-sm font-bold text-slate-800">{tecnico}</p>
                  <p className="text-xs text-slate-500">{reclamacion.especialidadTecnico || 'Especialista de garantía'}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Venta / servicio previo</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <FiFileText aria-hidden="true" />
                    {reclamacion.referenciaPrevia || 'Sin referencia'}
                  </p>
                  <p className="text-xs text-slate-500">{reclamacion.tipoReferencia || 'Referencia previa'}</p>
                </section>
                <section className={detailCardClass}>
                  <h3 className={detailLabelClass}>Factura original asociada</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-bold text-slate-800">
                    {reclamacion.facturaOriginal || 'No registrada'}
                    {reclamacion.facturaOriginal && <FiExternalLink aria-hidden="true" />}
                  </p>
                </section>
                <section className={`${detailCardClass} sm:col-span-2`}>
                  <h3 className={detailLabelClass}>Técnico del trabajo previo</h3>
                  <p className="mt-1 text-sm font-bold text-slate-800">{reclamacion.tecnicoTrabajoPrevio || 'No registrado'}</p>
                  <p className="text-xs text-slate-500">Fecha: {formatDate(reclamacion.fechaTrabajoPrevio)}</p>
                  <p className="mt-2 text-sm text-slate-700">{reclamacion.detalleTrabajoPrevio || 'Sin detalle del trabajo previo.'}</p>
                </section>
              </div>
            )}

            {activeSection === 'evidencias' && (
              <section className="h-full">
                <h3 className={detailLabelClass}>Evidencias cargadas ({reclamacion.fotos?.length || 0})</h3>
                {reclamacion.fotos?.length > 0 ? (
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {reclamacion.fotos.map((foto, index) => (
                      <a
                        key={`${foto.name}-${index}`}
                        href={foto.dataUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="overflow-hidden rounded-xl border border-slate-200"
                      >
                        <img
                          src={foto.dataUrl}
                          alt={`Evidencia ${index + 1}: ${foto.name}`}
                          className="h-36 w-full object-cover"
                        />
                        <span className="block truncate px-2 py-1 text-xs text-slate-600">{foto.name}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className={`${detailCardClass} mt-3 text-sm text-slate-500`}>
                    No se adjuntaron evidencias a esta reclamación.
                  </p>
                )}
              </section>
            )}

            {activeSection === 'historial-soporte' && (
              <div className="flex h-full flex-col gap-3">
                <section className={`${detailCardClass} shrink-0`}>
                  <h3 className={detailLabelClass}>Historial completo del caso</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <div className="min-w-[180px] flex-1 rounded-lg bg-slate-50 p-2.5">
                      <p className="text-xs font-bold text-slate-900">Reclamación registrada</p>
                      <p className="mt-1 text-[11px] text-slate-500">{reclamacion.motivo || 'Motivo no especificado'}</p>
                      <p className="mt-1 text-[10px] text-slate-400">Sistema · {formatDate(reclamacion.fecha)}</p>
                    </div>
                    {(reclamacion.historialEstados || []).map((evento, index) => (
                      <div key={`${evento.estadoNuevo}-${evento.fecha}-${index}`} className="min-w-[180px] flex-1 rounded-lg bg-slate-50 p-2.5">
                        <p className="text-xs font-bold text-slate-900">Estado cambiado a {evento.estadoNuevo}</p>
                        <p className="mt-1 text-[11px] text-slate-500">Anterior: {evento.estadoAnterior}</p>
                        <p className="mt-1 text-[10px] text-slate-400">{formatDate(evento.fecha)}</p>
                      </div>
                    ))}
                    {reclamacion.estado === 'Anulada' && (
                      <div className="min-w-[180px] flex-1 rounded-lg bg-rose-50 p-2.5">
                        <p className="text-xs font-bold text-rose-800">Solicitud anulada</p>
                        <p className="mt-1 text-[11px] text-slate-600">Motivo: {reclamacion.motivoCancelacion || 'Sin motivo registrado.'}</p>
                      </div>
                    )}
                    {!reclamacion.historialEstados?.length && reclamacion.estado !== 'Anulada' && (
                      <p className="self-center text-xs text-slate-500">No hay más eventos registrados.</p>
                    )}
                  </div>
                </section>
                <div className="grid content-start gap-3 sm:grid-cols-2">
                  <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <h3 className={detailLabelClass}>Respuesta de soporte</h3>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-slate-700">{reclamacion.respuestaSoporte || 'Sin respuestas registradas.'}</p>
                  </section>
                  <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <h3 className={detailLabelClass}>Dictamen técnico</h3>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-slate-700">{reclamacion.dictamenTecnico || 'Pendiente de dictamen técnico.'}</p>
                  </section>
                  <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <h3 className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-emerald-700">Solución acordada</h3>
                    <p className="mt-1 text-sm font-bold text-slate-800">{reclamacion.solucionAcordada || 'Sin solución acordada.'}</p>
                  </section>
                  <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <h3 className={detailLabelClass}>Observaciones</h3>
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-slate-700">{reclamacion.observaciones || 'Sin observaciones adicionales.'}</p>
                  </section>
                </div>
              </div>
            )}
          </div>

        </>
      )}
    </ModalVer>
  )
}
