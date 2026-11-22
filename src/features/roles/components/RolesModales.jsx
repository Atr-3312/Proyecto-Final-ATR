import { FiLock } from 'react-icons/fi';
import {
  Boton,
  Modal,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
} from '../../../shared/components';
import {
  countGrantedPermissions,
  getTotalPermissions,
} from '../permissions';
import { ROLE_STATUSES, isSystemRole } from '../services/rolesService';

const inputClassName =
  'w-full rounded-xl border px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2';
const inputIdleClassName = 'border-slate-200 focus:ring-verde-oscuro';
const inputErrorClassName = 'border-rose-400 focus:ring-rose-500';

function FormField({ id, label, required = false, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-rose-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-xs font-medium text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function DetailCard({
  label,
  valueClassName = '',
  className = '',
  title,
  children,
}) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm ${className}`}
    >
      <dt className="text-sm font-semibold text-slate-700">{label}</dt>
      <dd
        title={title}
        className={`mt-1 text-sm text-slate-800 ${valueClassName}`}
      >
        {children}
      </dd>
    </div>
  );
}

function RoleViewDetails({ role }) {
  const isSystem = isSystemRole(role);
  const isLocked = Boolean(role.locked);
  const grantedPermissions = countGrantedPermissions(role.permissions);
  const totalPermissions = getTotalPermissions();

  return (
    <div className="space-y-2.5 text-sm text-slate-700">
      <dl className="grid grid-cols-2 gap-2">
        <DetailCard label="Nombre" valueClassName="font-semibold">
          {role.name}
        </DetailCard>
        <DetailCard label="Estado">{role.status}</DetailCard>
        <DetailCard label="Tipo">
          {isSystem ? 'Del sistema' : 'Personalizado'}
        </DetailCard>
        <DetailCard label="Permisos">
          <span className="font-semibold">{grantedPermissions}</span> de{' '}
          {totalPermissions} asignados
        </DetailCard>
        <DetailCard
          label="Descripción"
          className="col-span-2"
          valueClassName="leading-5 line-clamp-2"
          title={role.description || undefined}
        >
          {role.description || 'Sin descripción.'}
        </DetailCard>
      </dl>

      {isLocked && (
        <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] leading-4 text-amber-800">
          <FiLock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Rol bloqueado: solo lectura. Desbloquéalo desde la tarjeta para
            editarlo.
          </span>
        </p>
      )}
    </div>
  );
}

export default function RolesModales({
  modalMode,
  selectedRole,
  formData,
  formErrors = {},
  pendingPermissionChange,
  onFieldChange,
  onClose,
  onSave,
  onDelete,
  onConfirmDiscard,
  onCancelDiscard,
}) {
  const isFormOpen = modalMode === 'create' || modalMode === 'edit';

  return (
    <>
      <ModalFormulario
        isOpen={isFormOpen}
        onClose={onClose}
        onSubmit={onSave}
        title={modalMode === 'create' ? 'Crear rol' : 'Editar rol'}
      >
        <FormField
          id="rol-nombre"
          label="Nombre del rol"
          required
          error={formErrors.name}
        >
          <input
            id="rol-nombre"
            type="text"
            aria-required="true"
            aria-invalid={Boolean(formErrors.name)}
            aria-describedby={formErrors.name ? 'rol-nombre-error' : undefined}
            maxLength={60}
            value={formData.name}
            onChange={(event) => onFieldChange('name', event.target.value)}
            placeholder="Ej. Supervisor de taller"
            className={`${inputClassName} ${
              formErrors.name ? inputErrorClassName : inputIdleClassName
            }`}
          />
        </FormField>

        <FormField
          id="rol-descripcion"
          label="Descripción"
          error={formErrors.description}
        >
          <textarea
            id="rol-descripcion"
            rows={2}
            aria-invalid={Boolean(formErrors.description)}
            aria-describedby={
              formErrors.description ? 'rol-descripcion-error' : undefined
            }
            maxLength={200}
            value={formData.description}
            onChange={(event) =>
              onFieldChange('description', event.target.value)
            }
            placeholder="Responsabilidades o alcance del rol..."
            className={`${inputClassName} resize-none ${
              formErrors.description
                ? inputErrorClassName
                : inputIdleClassName
            }`}
          />
        </FormField>

        <FormField
          id="rol-estado"
          label="Estado"
          required
          error={formErrors.status}
        >
          <select
            id="rol-estado"
            aria-required="true"
            aria-invalid={Boolean(formErrors.status)}
            aria-describedby={formErrors.status ? 'rol-estado-error' : undefined}
            value={formData.status}
            onChange={(event) => onFieldChange('status', event.target.value)}
            className={`${inputClassName} ${
              formErrors.status ? inputErrorClassName : inputIdleClassName
            }`}
          >
            {ROLE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </FormField>
      </ModalFormulario>

      <ModalVer
        isOpen={modalMode === 'view' && Boolean(selectedRole)}
        onClose={onClose}
        title="Detalles del rol"
      >
        {selectedRole && <RoleViewDetails role={selectedRole} />}
      </ModalVer>

      <ModalEliminar
        isOpen={modalMode === 'delete' && Boolean(selectedRole)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar rol?"
      >
        {selectedRole && (
          <p className="text-sm leading-6 text-slate-600">
            Estás a punto de eliminar el rol{' '}
            <strong className="text-slate-800">{selectedRole.name}</strong>. Los
            usuarios que lo tengan asignado perderán estos permisos. Esta acción
            no se puede deshacer.
          </p>
        )}
      </ModalEliminar>

      <Modal
        isOpen={Boolean(pendingPermissionChange)}
        onClose={onCancelDiscard}
        title="Cambios sin guardar"
        footer={
          <>
            <Boton variant="secundario" onClick={onCancelDiscard}>
              Seguir editando
            </Boton>
            <Boton
              variant="peligro"
              onClick={onConfirmDiscard}
              title="Descartar cambios"
            >
              Descartar
            </Boton>
          </>
        }
      >
        {pendingPermissionChange && (
          <p className="text-sm leading-6 text-slate-600">
            Tienes cambios de permisos sin guardar en{' '}
            <strong className="text-slate-800">
              {pendingPermissionChange.roleName}
            </strong>
            .{' '}
            {pendingPermissionChange.type === 'select'
              ? pendingPermissionChange.targetRoleName
                ? `Si cambias al rol «${pendingPermissionChange.targetRoleName}», esos cambios se perderán.`
                : 'Si cambias de rol, esos cambios se perderán.'
              : pendingPermissionChange.type === 'lock'
                ? 'Si bloqueas el rol, esos cambios se perderán.'
                : 'Si cierras el panel, esos cambios se perderán.'}{' '}
            Para conservarlos, elige «Seguir editando» y pulsa «Guardar
            permisos».
          </p>
        )}
      </Modal>
    </>
  );
}
