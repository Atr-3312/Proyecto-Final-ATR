import React, { useEffect, useState } from 'react'
import { FiFileText, FiImage, FiMessageSquare, FiTool } from 'react-icons/fi'
import ModalFormulario from '../../../shared/components/ModalFormulario'

const getToday = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const createEmptyForm = () => ({
  cliente: '',
  sitio: '',
  equipo: '',
  serieEquipo: '',
  tecnicoAsignado: '',
  especialidadTecnico: '',
  referenciaPrevia: '',
  tipoReferencia: 'Venta',
  facturaOriginal: '',
  tecnicoTrabajoPrevio: '',
  fechaTrabajoPrevio: '',
  detalleTrabajoPrevio: '',
  motivo: '',
  fecha: getToday(),
  categoria: 'Servicio',
  estado: 'Recibida',
  descripcion: '',
  respuestaSoporte: '',
  dictamenTecnico: '',
  solucionAcordada: '',
  observaciones: '',
  fotos: [],
})

const formSections = [
  { id: 'caso', label: 'Datos del caso', icon: FiFileText },
  { id: 'trabajo-previo', label: 'Trabajo previo', icon: FiTool },
  { id: 'soporte', label: 'Soporte', icon: FiMessageSquare },
  { id: 'evidencias', label: 'Evidencias', icon: FiImage },
]

export default function GarantiaFormulario({ isOpen, reclamacion, onClose, onSubmit }) {
  const [form, setForm] = useState(createEmptyForm)
  const [activeSection, setActiveSection] = useState('caso')

  useEffect(() => {
    if (isOpen) {
      setForm(reclamacion
        ? { ...createEmptyForm(), ...reclamacion }
        : createEmptyForm())
      setActiveSection('caso')
    }
  }, [isOpen, reclamacion])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleFotosChange = (event) => {
    const selectedFiles = Array.from(event.target.files || [])
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, 3)

    Promise.all(selectedFiles.map((file) => new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve({ name: file.name, dataUrl: reader.result })
      reader.onerror = () => reject(new Error(`No se pudo leer la foto ${file.name}.`))
      reader.readAsDataURL(file)
    })))
      .then((fotos) => setForm((current) => ({ ...current, fotos })))
      .catch((error) => alert(error instanceof Error ? error.message : 'No se pudieron cargar las fotos.'))
  }

  const removeFoto = (index) => {
    setForm((current) => ({
      ...current,
      fotos: current.fotos.filter((_, fotoIndex) => fotoIndex !== index),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  const inputClassName = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15'
  const labelClassName = 'mb-1.5 block text-xs font-bold text-slate-600'
  const fieldClassName = 'rounded-xl border border-slate-200 bg-white p-3'
  const activeSectionNumber = formSections.findIndex((section) => section.id === activeSection) + 1
  const selectedSection = formSections.find((section) => section.id === activeSection) || formSections[0]
  const SectionIcon = selectedSection.icon

  return (
    <ModalFormulario
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={reclamacion ? `Editar garantía · ${reclamacion.idCaso}` : 'Nueva reclamación de garantía'}
      className="m-auto flex h-[calc(100dvh-2rem)] max-h-[52rem] w-[calc(100%-1rem)] max-w-5xl flex-col overflow-hidden rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50"
      headerClassName="shrink-0 border-b border-slate-200 px-5 py-4 sm:px-7"
      titleClassName="text-lg font-extrabold tracking-tight text-[#356c39] sm:text-xl"
      bodyClassName="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-3 sm:px-6 sm:py-4"
      footerClassName="flex shrink-0 justify-end gap-2 border-t border-slate-200 bg-white px-4 py-3 sm:px-6"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 pb-3">
        <p className="min-w-0 truncate text-sm text-slate-500">
          {reclamacion
            ? `${reclamacion.cliente} · Actualiza la información del caso`
            : 'Registra la información y seguimiento de la garantía'}
        </p>
        <p className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
          Sección {activeSectionNumber} de {formSections.length}
        </p>
      </div>

      <nav
        role="tablist"
        aria-label="Secciones del formulario de garantía"
        className="flex shrink-0 flex-wrap gap-1 border-b border-slate-200 pb-2"
      >
        {formSections.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            id={`garantia-form-tab-${section.id}`}
            aria-selected={activeSection === section.id}
            aria-controls={`garantia-form-panel-${section.id}`}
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
      </div>

      <div
        id={`garantia-form-panel-${activeSection}`}
        role="tabpanel"
        aria-labelledby={`garantia-form-tab-${activeSection}`}
        className="min-h-0 flex-1 overflow-y-auto pr-1"
      >
        {activeSection === 'caso' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className={fieldClassName}>
              <span className={labelClassName}>Cliente</span>
              <input name="cliente" value={form.cliente} onChange={handleChange} required maxLength={120} className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Sitio / equipo</span>
              <input name="sitio" value={form.sitio} onChange={handleChange} required maxLength={120} className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Fecha de reclamación</span>
              <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Categoría</span>
              <select name="categoria" value={form.categoria} onChange={handleChange} className={inputClassName}>
                <option value="Servicio">Servicio</option>
                <option value="Repuesto">Repuesto</option>
              </select>
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Estado</span>
              <select name="estado" value={form.estado} onChange={handleChange} className={inputClassName}>
                <option value="Recibida">Recibida</option>
                <option value="En Revisión Técnica">En Revisión Técnica</option>
                <option value="Aprobada (Procedente)">Aprobada (Procedente)</option>
                <option value="Rechazada (No procedente)">Rechazada (No procedente)</option>
                <option value="Cerrada">Cerrada</option>
              </select>
            </label>
            <label className={`${fieldClassName} sm:col-span-2 lg:col-span-3`}>
              <span className={labelClassName}>Motivo de reclamación</span>
              <input name="motivo" value={form.motivo} onChange={handleChange} required maxLength={250} className={inputClassName} />
            </label>
            <label className={`${fieldClassName} sm:col-span-2 lg:col-span-3`}>
              <span className={labelClassName}>Descripción de la falla</span>
              <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows={3} maxLength={1000} className={`${inputClassName} resize-y`} />
            </label>
          </div>
        )}

        {activeSection === 'trabajo-previo' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className={fieldClassName}>
              <span className={labelClassName}>Equipo implicado</span>
              <input name="equipo" value={form.equipo} onChange={handleChange} required maxLength={120} className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Serie del equipo</span>
              <input name="serieEquipo" value={form.serieEquipo} onChange={handleChange} required maxLength={80} placeholder="Ej. SER-2026-0001" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Técnico asignado al caso</span>
              <input name="tecnicoAsignado" value={form.tecnicoAsignado} onChange={handleChange} maxLength={120} placeholder="Ej. Carlos Mendoza" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Especialidad del técnico</span>
              <input name="especialidadTecnico" value={form.especialidadTecnico} onChange={handleChange} maxLength={120} placeholder="Ej. Especialista Frío Industrial" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Tipo de referencia previa</span>
              <select name="tipoReferencia" value={form.tipoReferencia} onChange={handleChange} className={inputClassName}>
                <option value="Venta">Venta</option>
                <option value="Servicio">Servicio</option>
              </select>
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>N.º venta / servicio previo</span>
              <input name="referenciaPrevia" value={form.referenciaPrevia} onChange={handleChange} required maxLength={80} placeholder="Ej. VEN-2026-001" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Factura original asociada</span>
              <input name="facturaOriginal" value={form.facturaOriginal} onChange={handleChange} maxLength={80} placeholder="Ej. FAC-2023-00824" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Técnico del trabajo previo</span>
              <input name="tecnicoTrabajoPrevio" value={form.tecnicoTrabajoPrevio} onChange={handleChange} maxLength={120} placeholder="Ej. Carlos Mendoza" className={inputClassName} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Fecha del trabajo previo</span>
              <input type="date" name="fechaTrabajoPrevio" value={form.fechaTrabajoPrevio} onChange={handleChange} className={inputClassName} />
            </label>
            <label className={`${fieldClassName} sm:col-span-2 lg:col-span-3`}>
              <span className={labelClassName}>Detalle del trabajo previo</span>
              <input name="detalleTrabajoPrevio" value={form.detalleTrabajoPrevio} onChange={handleChange} maxLength={250} placeholder="Ej. Cambio de compresor y prueba" className={inputClassName} />
            </label>
          </div>
        )}

        {activeSection === 'soporte' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={fieldClassName}>
              <span className={labelClassName}>Respuesta de soporte</span>
              <textarea name="respuestaSoporte" value={form.respuestaSoporte} onChange={handleChange} rows={3} maxLength={1000} placeholder="Actualiza la atención brindada al cliente..." className={`${inputClassName} resize-y`} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Dictamen técnico</span>
              <textarea name="dictamenTecnico" value={form.dictamenTecnico} onChange={handleChange} rows={3} maxLength={1000} placeholder="Describe el diagnóstico y las conclusiones técnicas..." className={`${inputClassName} resize-y`} />
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Solución acordada</span>
              <select name="solucionAcordada" value={form.solucionAcordada} onChange={handleChange} className={inputClassName}>
                <option value="">Seleccionar solución</option>
                <option value="Cambio de pieza">Cambio de pieza</option>
                <option value="Re-mantenimiento">Re-mantenimiento</option>
                <option value="Otra solución">Otra solución</option>
              </select>
            </label>
            <label className={fieldClassName}>
              <span className={labelClassName}>Observaciones</span>
              <textarea name="observaciones" value={form.observaciones} onChange={handleChange} rows={3} maxLength={1000} placeholder="Notas adicionales del caso..." className={`${inputClassName} resize-y`} />
            </label>
          </div>
        )}

        {activeSection === 'evidencias' && (
          <section className={`${fieldClassName} space-y-3`}>
            <div>
              <span className={labelClassName}>Fotos de evidencia (máximo 3)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFotosChange}
                className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-700 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
            </div>
            {form.fotos?.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {form.fotos.map((foto, index) => (
                  <div key={`${foto.name}-${index}`} className="relative overflow-hidden rounded-xl border border-slate-200">
                    <img src={foto.dataUrl} alt={`Evidencia ${index + 1}`} className="h-32 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFoto(index)}
                      className="absolute right-1.5 top-1.5 rounded-full bg-white px-2 py-1 text-xs font-bold text-rose-700 shadow"
                    >
                      Quitar
                    </button>
                    <p className="truncate px-2 py-1 text-xs text-slate-600">{foto.name}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Aún no se han agregado evidencias.</p>
            )}
          </section>
        )}
      </div>
    </ModalFormulario>
  )
}
