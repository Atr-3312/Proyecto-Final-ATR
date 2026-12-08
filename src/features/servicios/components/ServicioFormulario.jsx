import { useEffect, useId, useRef, useState } from 'react'
import { FiDollarSign, FiFileText, FiList } from 'react-icons/fi'
import { Boton, Modal } from '../../../shared/components'
import { availabilityStatuses, getMaintenanceTypes } from '../services/serviciosService'

const inputClassName =
  'mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 transition placeholder:text-slate-400 focus:border-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro/20'
const labelClassName = 'block text-sm font-semibold text-slate-700'
const serviceFormTabs = [
  { id: 'basic', label: 'Datos básicos', Icon: FiFileText },
  { id: 'procedure', label: 'Procedimiento', Icon: FiList },
  { id: 'costs', label: 'Costos y tiempo', Icon: FiDollarSign },
]

export default function ServicioFormulario({
  isOpen,
  draft,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}) {
  const formId = useId()
  const [activeTab, setActiveTab] = useState('basic')
  const tabRefs = useRef([])

  useEffect(() => {
    if (isOpen) setActiveTab('basic')
  }, [isOpen])

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % serviceFormTabs.length
    if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + serviceFormTabs.length) % serviceFormTabs.length
    }
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = serviceFormTabs.length - 1
    if (nextIndex === currentIndex) return

    event.preventDefault()
    setActiveTab(serviceFormTabs[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <Modal
        isOpen={isOpen}
        onClose={onCancel}
        title={isEditing ? 'Editar servicio' : 'Registrar servicio'}
        size="2xl"
        footer={
          <>
            <Boton type="submit" form={formId}>
              Guardar
            </Boton>
            <Boton variant="secundario" onClick={onCancel}>
              Cancelar
            </Boton>
          </>
        }
      >
        <form id={formId} onSubmit={onSubmit}>
          <p className="mb-4 text-sm text-slate-500">
            Completa la información del servicio. Los campos con{' '}
            <span className="font-semibold text-rose-500">*</span> son obligatorios.
          </p>
          <div className="servicios-form-tabs" role="tablist" aria-label="Secciones del servicio">
            {serviceFormTabs.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                ref={(element) => { tabRefs.current[index] = element }}
                id={`servicios-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                aria-controls={`servicios-panel-${id}`}
                tabIndex={activeTab === id ? 0 : -1}
                className={`servicios-form-tab ${activeTab === id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          <section
            id="servicios-panel-basic"
            role="tabpanel"
            aria-labelledby="servicios-tab-basic"
            tabIndex={0}
            hidden={activeTab !== 'basic'}
            className="servicios-form-panel"
          >
              <div className="servicios-form-panel-heading">
                <FiFileText aria-hidden="true" />
                <h3>Datos básicos</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={`${labelClassName} sm:col-span-2`}>
                  Nombre del servicio
                  <span className="ml-1 text-rose-500" aria-hidden="true">*</span>
                  <input
                    name="nombre"
                    value={draft.nombre}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    maxLength={100}
                    placeholder="Ej. Mantenimiento Preventivo Cava"
                    className={inputClassName}
                  />
                </label>

                <label className={`${labelClassName} sm:col-span-2`}>
                  Descripción del procedimiento
                  <textarea
                    name="descripcion"
                    value={draft.descripcion}
                    onChange={onChange}
                    maxLength={2000}
                    rows={4}
                    placeholder="Describe las actividades incluidas en el servicio."
                    className={`${inputClassName} resize-y`}
                  />
                </label>

                <label className={labelClassName}>
                  Tipo de mantenimiento
                  <span className="ml-1 text-rose-500" aria-hidden="true">*</span>
                  <select
                    name="tipo"
                    value={draft.tipo}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    className={inputClassName}
                  >
                    {getMaintenanceTypes().map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className={labelClassName}>
                  Disponibilidad
                  <span className="ml-1 text-rose-500" aria-hidden="true">*</span>
                  <select
                    name="disponibilidad"
                    value={draft.disponibilidad}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    className={inputClassName}
                  >
                    {availabilityStatuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>
          </section>

          <section
            id="servicios-panel-procedure"
            role="tabpanel"
            aria-labelledby="servicios-tab-procedure"
            tabIndex={0}
            hidden={activeTab !== 'procedure'}
            className="servicios-form-panel"
          >
              <div className="servicios-form-panel-heading">
                <FiList aria-hidden="true" />
                <h3>Procedimiento</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelClassName}>
                  Protocolo de pasos del técnico
                  <textarea
                    name="pasosProtocolo"
                    value={draft.pasosProtocolo}
                    onChange={onChange}
                    maxLength={4000}
                    rows={5}
                    placeholder="Un paso por línea"
                    className={`${inputClassName} resize-y`}
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500">
                    Registra los pasos aprobados por tu organización, uno por línea.
                  </span>
                </label>

                <label className={labelClassName}>
                  Herramientas recomendadas
                  <textarea
                    name="herramientasRecomendadas"
                    value={draft.herramientasRecomendadas}
                    onChange={onChange}
                    maxLength={2000}
                    rows={4}
                    placeholder="Una herramienta por línea"
                    className={`${inputClassName} resize-y`}
                  />
                </label>
              </div>
          </section>

          <section
            id="servicios-panel-costs"
            role="tabpanel"
            aria-labelledby="servicios-tab-costs"
            tabIndex={0}
            hidden={activeTab !== 'costs'}
            className="servicios-form-panel"
          >
              <div className="servicios-form-panel-heading">
                <FiDollarSign aria-hidden="true" />
                <h3>Costos y tiempo</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelClassName}>
                  Tarifa base (COP)
                  <span className="ml-1 text-rose-500" aria-hidden="true">*</span>
                  <input
                    type="number"
                    name="precioBase"
                    value={draft.precioBase}
                    onChange={onChange}
                    min="0"
                    step="1000"
                    required={activeTab === 'costs'}
                    placeholder="$ 0"
                    className={inputClassName}
                  />
                </label>

                <fieldset>
                  <legend className={labelClassName}>
                    Tiempo de mano de obra
                    <span className="ml-1 text-rose-500" aria-hidden="true">*</span>
                  </legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-3">
                    <label className={labelClassName}>
                      Horas
                      <input
                        type="number"
                        name="horas"
                        value={draft.horas}
                        onChange={onChange}
                        min="0"
                        step="1"
                        required={activeTab === 'costs'}
                        placeholder="Horas"
                        className={inputClassName}
                      />
                    </label>
                    <label className={labelClassName}>
                      Minutos
                      <input
                        type="number"
                        name="minutos"
                        value={draft.minutos}
                        onChange={onChange}
                        min="0"
                        max="59"
                        step="1"
                        required={activeTab === 'costs'}
                        placeholder="Minutos"
                        className={inputClassName}
                      />
                    </label>
                  </div>
                </fieldset>
              </div>
          </section>
        </form>
      </Modal>
  )
}
