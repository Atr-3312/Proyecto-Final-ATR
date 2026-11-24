import {
  Boton,
  CampoDato,
  Modal,
  ModalFormulario,
  ModalVer,
  StatusBadge,
} from "../../../shared/components";
import {
  AREAS_EMPLEADO,
  CARGOS_EMPLEADO,
  ESTADOS_EMPLEADO,
  TIPOS_CONTRATO,
  formatEmployeeDate,
  getEmployeeInitials,
} from "../services/empleadosService";

function FormField({ id, label, required = false, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

export default function EmpleadosModales({
  modalMode,
  selectedEmployee,
  formData,
  setFormField,
  onClose,
  onSave,
  onStatusToggle,
}) {
  const isFormOpen = modalMode === "create" || modalMode === "edit";
  const empleadoActivo = selectedEmployee?.estado === "Activo";

  return (
    <>
      <ModalFormulario
        isOpen={isFormOpen}
        onClose={onClose}
        onSubmit={onSave}
        title={modalMode === "create" ? "Registrar empleado" : "Editar empleado"}
      >
        <p className="text-sm text-slate-500">
          Completa la información del empleado. Los campos con{" "}
          <span className="font-semibold text-rose-500">*</span> son obligatorios.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="empleado-codigo" label="Código">
            <input
              id="empleado-codigo"
              type="text"
              disabled
              value={formData.codigo}
              className={`${inputClassName} cursor-not-allowed bg-slate-100 font-mono text-slate-500 disabled:opacity-100`}
            />
          </FormField>

          <FormField id="empleado-documento" label="Documento" required>
            <input
              id="empleado-documento"
              type="text"
              required
              value={formData.documento}
              onChange={(event) => setFormField("documento", event.target.value)}
              placeholder="Ej. 1.045.887.221"
              className={inputClassName}
            />
          </FormField>

          <FormField
            id="empleado-nombre"
            label="Nombre completo"
            required
            className="sm:col-span-2"
          >
            <input
              id="empleado-nombre"
              type="text"
              required
              autoComplete="name"
              value={formData.nombre}
              onChange={(event) => setFormField("nombre", event.target.value)}
              placeholder="Ej. Carlos Mendoza"
              className={inputClassName}
            />
          </FormField>

          <FormField id="empleado-cargo" label="Cargo" required>
            <select
              id="empleado-cargo"
              value={formData.cargo}
              onChange={(event) => setFormField("cargo", event.target.value)}
              className={inputClassName}
            >
              {CARGOS_EMPLEADO.map((cargo) => (
                <option key={cargo} value={cargo}>
                  {cargo}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="empleado-area" label="Área" required>
            <select
              id="empleado-area"
              value={formData.area}
              onChange={(event) => setFormField("area", event.target.value)}
              className={inputClassName}
            >
              {AREAS_EMPLEADO.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="empleado-telefono" label="Teléfono" required>
            <input
              id="empleado-telefono"
              type="tel"
              required
              autoComplete="tel"
              value={formData.telefono}
              onChange={(event) => setFormField("telefono", event.target.value)}
              placeholder="Ej. +57 300 456 7890"
              className={inputClassName}
            />
          </FormField>

          <FormField id="empleado-email" label="Correo electrónico" required>
            <input
              id="empleado-email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(event) => setFormField("email", event.target.value)}
              placeholder="nombre@artefrio.com"
              className={inputClassName}
            />
          </FormField>

          <FormField id="empleado-ingreso" label="Fecha de ingreso" required>
            <input
              id="empleado-ingreso"
              type="date"
              required
              value={formData.fechaIngreso}
              onChange={(event) => setFormField("fechaIngreso", event.target.value)}
              className={inputClassName}
            />
          </FormField>

          <FormField id="empleado-contrato" label="Tipo de contrato" required>
            <select
              id="empleado-contrato"
              value={formData.tipoContrato}
              onChange={(event) => setFormField("tipoContrato", event.target.value)}
              className={inputClassName}
            >
              {TIPOS_CONTRATO.map((contrato) => (
                <option key={contrato} value={contrato}>
                  {contrato}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="empleado-estado" label="Estado" required>
            <select
              id="empleado-estado"
              value={formData.estado}
              onChange={(event) => setFormField("estado", event.target.value)}
              className={inputClassName}
            >
              {ESTADOS_EMPLEADO.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="empleado-emergencia-nombre"
            label="Contacto de emergencia (opcional)"
          >
            <input
              id="empleado-emergencia-nombre"
              type="text"
              value={formData.contactoEmergenciaNombre}
              onChange={(event) =>
                setFormField("contactoEmergenciaNombre", event.target.value)
              }
              placeholder="Nombre del contacto"
              className={inputClassName}
            />
          </FormField>

          <FormField
            id="empleado-emergencia-telefono"
            label="Teléfono de emergencia (opcional)"
          >
            <input
              id="empleado-emergencia-telefono"
              type="tel"
              value={formData.contactoEmergenciaTelefono}
              onChange={(event) =>
                setFormField("contactoEmergenciaTelefono", event.target.value)
              }
              placeholder="Ej. +57 301 222 3344"
              className={inputClassName}
            />
          </FormField>

          <FormField
            id="empleado-observaciones"
            label="Observaciones (opcional)"
            className="sm:col-span-2"
          >
            <textarea
              id="empleado-observaciones"
              rows={3}
              value={formData.observaciones}
              onChange={(event) => setFormField("observaciones", event.target.value)}
              placeholder="Certificaciones, disponibilidad, condiciones especiales..."
              className={`${inputClassName} resize-y`}
            />
          </FormField>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={modalMode === "view" && Boolean(selectedEmployee)}
        onClose={onClose}
        title="Ficha del empleado"
      >
        {selectedEmployee && (
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-lg font-bold text-white">
                {getEmployeeInitials(selectedEmployee.nombre)}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-slate-900">
                    {selectedEmployee.nombre}
                  </p>
                  <StatusBadge status={selectedEmployee.estado} dot />
                </div>
                <p className="font-mono text-xs text-slate-500">
                  {selectedEmployee.codigo}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {selectedEmployee.cargo} · {selectedEmployee.area}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoDato label="Documento">{selectedEmployee.documento}</CampoDato>
              <CampoDato label="Teléfono">{selectedEmployee.telefono}</CampoDato>
              <CampoDato label="Correo electrónico">
                <span className="break-all">{selectedEmployee.email}</span>
              </CampoDato>
              <CampoDato label="Fecha de ingreso">
                {formatEmployeeDate(selectedEmployee.fechaIngreso)}
              </CampoDato>
              <CampoDato label="Tipo de contrato">
                {selectedEmployee.tipoContrato}
              </CampoDato>
            </div>

            {(selectedEmployee.contactoEmergenciaNombre ||
              selectedEmployee.contactoEmergenciaTelefono) && (
              <div className="border-t border-slate-200 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Contacto de emergencia
                </p>
                <div className="mt-2 grid gap-4 sm:grid-cols-2">
                  <CampoDato label="Nombre">
                    {selectedEmployee.contactoEmergenciaNombre || "Sin registrar"}
                  </CampoDato>
                  <CampoDato label="Teléfono">
                    {selectedEmployee.contactoEmergenciaTelefono || "Sin registrar"}
                  </CampoDato>
                </div>
              </div>
            )}

            <div className="border-t border-slate-200 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Observaciones
              </p>
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {selectedEmployee.observaciones || "Sin observaciones registradas."}
              </p>
            </div>
          </div>
        )}
      </ModalVer>

      <Modal
        isOpen={modalMode === "status" && Boolean(selectedEmployee)}
        onClose={onClose}
        size="md"
        title={empleadoActivo ? "Desactivar empleado" : "Reactivar empleado"}
        footer={
          <>
            <Boton
              variant={empleadoActivo ? "peligro" : "principal"}
              onClick={onStatusToggle}
            >
              {empleadoActivo ? "Desactivar" : "Reactivar"}
            </Boton>
            <Boton variant="secundario" onClick={onClose}>
              Cancelar
            </Boton>
          </>
        }
      >
        {selectedEmployee && (
          <div className="space-y-3">
            <p className="text-sm leading-6 text-slate-600">
              {empleadoActivo ? "Estás a punto de desactivar a" : "Estás a punto de reactivar a"}{" "}
              <strong className="text-slate-800">{selectedEmployee.nombre}</strong>{" "}
              ({selectedEmployee.codigo}).
            </p>
            <p className="rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
              {empleadoActivo
                ? "El empleado dejará de aparecer como activo en el listado. Su historial y sus datos se conservarán."
                : "El empleado volverá a estar activo en el listado y podrá asignarse a nuevas actividades."}
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
