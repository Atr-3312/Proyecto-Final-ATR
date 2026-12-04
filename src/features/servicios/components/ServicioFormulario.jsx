import { useEffect, useId, useRef, useState } from 'react'
import { FiDollarSign, FiFileText, FiList, FiX } from 'react-icons/fi'
import { Modal } from '../../../shared/components'
import { availabilityStatuses, getMaintenanceTypes } from '../services/serviciosService'

const inputClassName = 'servicios-modal-input'
const labelClassName = 'servicios-modal-label'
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
        description="Registra la información y las condiciones del servicio."
        size="lg"
        className="servicios-modal !max-w-[480px]"
        headerClassName="border-b border-[#e4e8e6] bg-white px-6 pb-3 pt-5"
        titleClassName="text-[18px] font-semibold text-[#1c2a24]"
        bodyClassName="px-6 py-4"
        footerClassName="flex items-center gap-3 border-t border-[#e4e8e6] bg-white px-6 py-4"
        footer={(
          <>
            <button
              type="button"
              onClick={onCancel}
              className="h-11 flex-1 rounded-[10px] border border-[#b9c9c1] bg-white text-sm font-semibold text-[#1c2a24] transition-colors hover:bg-[#f6f8f7] focus:outline-none focus:ring-2 focus:ring-[#0f5d3a]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form={formId}
              className="h-11 flex-[2] rounded-[10px] bg-[#0f5d3a] text-sm font-semibold text-white transition-colors hover:bg-[#0b4a2e] focus:outline-none focus:ring-2 focus:ring-[#0f5d3a] focus:ring-offset-2"
            >
              {isEditing ? 'Guardar cambios' : 'Guardar servicio'}
            </button>
          </>
        )}
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cerrar formulario"
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#5d6b65] hover:bg-[#f6f8f7] hover:text-[#1c2a24] focus:outline-none focus:ring-2 focus:ring-[#0f5d3a]"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>
        <form id={formId} onSubmit={onSubmit}>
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
              <div className="space-y-3">
                <label className={labelClassName}>
                  Nombre del servicio
                  <input
                    name="nombre"
                    value={draft.nombre}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    maxLength={100}
                    placeholder="Ej. Mantenimiento Preventivo Cava"
                    className={`${inputClassName} mt-1.5`}
                  />
                </label>

                <label className={labelClassName}>
                  Descripción del procedimiento
                  <textarea
                    name="descripcion"
                    value={draft.descripcion}
                    onChange={onChange}
                    maxLength={2000}
                    rows={4}
                    placeholder="Describe las actividades incluidas en el servicio."
                    className={`${inputClassName} servicios-modal-textarea mt-1.5`}
                  />
                </label>

                <label className={labelClassName}>
                  Tipo de mantenimiento
                  <select
                    name="tipo"
                    value={draft.tipo}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    className={`${inputClassName} mt-1.5`}
                  >
                    {getMaintenanceTypes().map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className={labelClassName}>
                  Disponibilidad
                  <select
                    name="disponibilidad"
                    value={draft.disponibilidad}
                    onChange={onChange}
                    required={activeTab === 'basic'}
                    className={`${inputClassName} mt-1.5`}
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
              <div className="space-y-3">
                <label className={labelClassName}>
                  Protocolo de pasos del técnico
                  <textarea
                    name="pasosProtocolo"
                    value={draft.pasosProtocolo}
                    onChange={onChange}
                    maxLength={4000}
                    rows={5}
                    placeholder="Un paso por línea"
                    className={`${inputClassName} servicios-modal-textarea mt-1.5`}
                  />
                  <span className="mt-1 block text-xs font-normal text-[#5d6b65]">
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
                    className={`${inputClassName} servicios-modal-textarea mt-1.5`}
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
              <div className="space-y-4">
                <label className={labelClassName}>
                  Tarifa base (COP)
                  <input
                    type="number"
                    name="precioBase"
                    value={draft.precioBase}
                    onChange={onChange}
                    min="0"
                    step="1000"
                    required={activeTab === 'costs'}
                    placeholder="$ 0"
                    className={`${inputClassName} mt-1.5`}
                  />
                </label>

                <fieldset>
                  <legend className={labelClassName}>Tiempo de mano de obra</legend>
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
                        className={`${inputClassName} mt-1.5`}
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
                        className={`${inputClassName} mt-1.5`}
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
