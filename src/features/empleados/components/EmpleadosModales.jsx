import {
  CampoDato,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  StatusBadge,
} from "../../../shared/components";
import {
  CARGOS,
  ESTADOS_EMPLEADO,
  ROLES_USUARIO,
  formatEmployeeDate,
  getEmployeeInitials,
  getEmployeeStatusLabel,
  getRoleName,
} from "../services/empleadosService";

function FormField({ id, label, required = false, error, className = "", children }) {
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
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-[11px] font-semibold text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2";

function inputClass(error) {
  return `${inputBase} ${
    error
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
      : "border-slate-200 focus:border-verde-oscuro focus:ring-verde-oscuro/20"
  }`;
}

export default function EmpleadosModales({
  modalMode,
  selectedEmployee,
  formData,
  errores,
  setFormField,
  onClose,
  onSave,
  onDelete,
}) {
  const isFormOpen = modalMode === "create" || modalMode === "edit";
  const fieldClass = (campo) => inputClass(errores?.[campo]);

  return (
    <>
      <ModalFormulario
        isOpen={isFormOpen}
        onClose={onClose}
        onSubmit={onSave}
        noValidate
        title={modalMode === "create" ? "Registrar empleado" : "Editar empleado"}
      >
        <p className="text-sm text-slate-500">
          Completa la información del empleado. Los campos con{" "}
          <span className="font-semibold text-rose-500">*</span> son obligatorios.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="empleado-documento"
            label="Documento"
            required
            error={errores?.documento}
          >
            <input
              id="empleado-documento"
              type="text"
              required
              maxLength={30}
              value={formData.documento}
              onChange={(event) => setFormField("documento", event.target.value)}
              placeholder="Ej. 1.045.887.221"
              aria-invalid={Boolean(errores?.documento)}
              aria-describedby={errores?.documento ? "empleado-documento-error" : undefined}
              className={fieldClass("documento")}
            />
          </FormField>

          <FormField
            id="empleado-ingreso"
            label="Fecha de ingreso"
            required
            error={errores?.fechaIngreso}
          >
            <input
              id="empleado-ingreso"
              type="date"
              required
              value={formData.fechaIngreso}
              onChange={(event) => setFormField("fechaIngreso", event.target.value)}
              aria-invalid={Boolean(errores?.fechaIngreso)}
              aria-describedby={errores?.fechaIngreso ? "empleado-ingreso-error" : undefined}
              className={fieldClass("fechaIngreso")}
            />
          </FormField>

          <FormField
            id="empleado-nombre"
            label="Nombre completo"
            required
            error={errores?.nombre}
            className="sm:col-span-2"
          >
            <input
              id="empleado-nombre"
              type="text"
              required
              maxLength={150}
              autoComplete="name"
              value={formData.nombre}
              onChange={(event) => setFormField("nombre", event.target.value)}
              placeholder="Ej. Carlos Mendoza"
              aria-invalid={Boolean(errores?.nombre)}
              aria-describedby={errores?.nombre ? "empleado-nombre-error" : undefined}
              className={fieldClass("nombre")}
            />
          </FormField>

          <FormField
            id="empleado-cargo"
            label="Cargo"
            required
            error={errores?.cargoId}
          >
            <select
              id="empleado-cargo"
              value={String(formData.cargoId)}
              onChange={(event) => setFormField("cargoId", Number(event.target.value))}
              aria-invalid={Boolean(errores?.cargoId)}
              aria-describedby={errores?.cargoId ? "empleado-cargo-error" : undefined}
              className={fieldClass("cargoId")}
            >
              {CARGOS.filter((cargo) => cargo.estado).map((cargo) => (
                <option key={cargo.id} value={cargo.id}>
                  {cargo.nombre}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="empleado-rol"
            label="Rol de acceso"
            required
            error={errores?.rolId}
          >
            <select
              id="empleado-rol"
              value={String(formData.rolId)}
              onChange={(event) => setFormField("rolId", Number(event.target.value))}
              aria-invalid={Boolean(errores?.rolId)}
              aria-describedby={errores?.rolId ? "empleado-rol-error" : undefined}
              className={fieldClass("rolId")}
            >
              {ROLES_USUARIO.map((rol) => (
                <option key={rol.id} value={rol.id}>
                  {rol.nombre}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="empleado-telefono"
            label="Teléfono"
            required
            error={errores?.telefono}
          >
            <input
              id="empleado-telefono"
              type="tel"
              required
              maxLength={20}
              autoComplete="tel"
              value={formData.telefono}
              onChange={(event) => setFormField("telefono", event.target.value)}
              placeholder="Ej. +57 300 456 7890"
              aria-invalid={Boolean(errores?.telefono)}
              aria-describedby={errores?.telefono ? "empleado-telefono-error" : undefined}
              className={fieldClass("telefono")}
            />
          </FormField>

          <FormField
            id="empleado-email"
            label="Correo electrónico"
            required
            error={errores?.correo}
          >
            <input
              id="empleado-email"
              type="email"
              required
              maxLength={150}
              autoComplete="email"
              value={formData.correo}
              onChange={(event) => setFormField("correo", event.target.value)}
              placeholder="nombre@artefrio.com"
              aria-invalid={Boolean(errores?.correo)}
              aria-describedby={errores?.correo ? "empleado-email-error" : undefined}
              className={fieldClass("correo")}
            />
          </FormField>

          <FormField id="empleado-estado" label="Estado" required className="sm:col-span-2">
            <select
              id="empleado-estado"
              value={String(formData.estado)}
              onChange={(event) => setFormField("estado", event.target.value === "true")}
              className={fieldClass("estado")}
            >
              {ESTADOS_EMPLEADO.map((estado, index) => (
                <option key={estado} value={String(index === 0)}>
                  {estado}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="empleado-observaciones"
            label="Observaciones (opcional)"
            error={errores?.observaciones}
            className="sm:col-span-2"
          >
            <textarea
              id="empleado-observaciones"
              rows={3}
              maxLength={1000}
              value={formData.observaciones}
              onChange={(event) => setFormField("observaciones", event.target.value)}
              placeholder="Certificaciones, disponibilidad, condiciones especiales..."
              aria-invalid={Boolean(errores?.observaciones)}
              aria-describedby={
                errores?.observaciones ? "empleado-observaciones-error" : undefined
              }
              className={`${fieldClass("observaciones")} resize-y`}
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
                {getEmployeeInitials(selectedEmployee.usuario?.nombre)}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-slate-900">
                    {selectedEmployee.usuario?.nombre ?? "Sin usuario asignado"}
                  </p>
                  <StatusBadge
                    status={getEmployeeStatusLabel(selectedEmployee.estado)}
                    dot
                  />
                </div>
                <p className="font-mono text-xs text-slate-500">
                  {selectedEmployee.codigo}
                  {selectedEmployee.usuario?.identificador
                    ? ` · ${selectedEmployee.usuario.identificador}`
                    : ""}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {selectedEmployee.cargo?.nombre ?? "Sin cargo"}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoDato label="Documento">{selectedEmployee.documento}</CampoDato>
              <CampoDato label="Teléfono">
                {selectedEmployee.usuario?.telefono || "Sin registrar"}
              </CampoDato>
              <CampoDato label="Correo electrónico">
                <span className="break-all">
                  {selectedEmployee.usuario?.correo || "Sin registrar"}
                </span>
              </CampoDato>
              <CampoDato label="Fecha de ingreso">
                {formatEmployeeDate(selectedEmployee.fechaIngreso)}
              </CampoDato>
              <CampoDato label="Cargo">
                {selectedEmployee.cargo?.nombre ?? "Sin cargo"}
              </CampoDato>
              <CampoDato label="Rol de acceso">
                {getRoleName(selectedEmployee.usuario?.rolId)}
              </CampoDato>
              <CampoDato label="Identificador de usuario">
                {selectedEmployee.usuario?.identificador || "Sin asignar"}
              </CampoDato>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-[10px] font-bold tracking-wider text-slate-400">
                Observaciones
              </p>
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {selectedEmployee.observaciones || "Sin observaciones registradas."}
              </p>
            </div>
          </div>
        )}
      </ModalVer>

      <ModalEliminar
        isOpen={modalMode === "delete" && Boolean(selectedEmployee)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar empleado?"
      >
        {selectedEmployee && (
          <p className="text-sm leading-6 text-slate-600">
            ¿Deseas eliminar a{" "}
            <strong className="text-slate-800">
              {selectedEmployee.usuario?.nombre ?? selectedEmployee.codigo}
            </strong>{" "}
            ({selectedEmployee.codigo})? Esta acción no se puede deshacer.
          </p>
        )}
      </ModalEliminar>
    </>
  );
}
