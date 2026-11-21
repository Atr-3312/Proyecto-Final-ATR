import {
  FiChevronDown,
  FiEdit2,
  FiEye,
  FiLock,
  FiTrash2,
  FiUnlock,
  FiUserCheck,
} from 'react-icons/fi';
import { BiHardHat } from 'react-icons/bi';
import RolePermissions from './RolePermissions';
import {
  ROLE_STATUSES,
  getRoleActionBlockReason,
} from '../services/rolesService';

function RoleStatusSelect({ role, disabled, title, onChange }) {
  return (
    <span className="relative inline-flex shrink-0 items-center">
      <select
        value={role.status}
        onChange={(event) => onChange(role.id, event.target.value)}
        disabled={disabled}
        aria-label={`Estado de ${role.name}`}
        title={title}
        className={`cursor-pointer appearance-none rounded px-2 py-0.5 pr-5 text-[10px] font-extrabold tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-verde-oscuro focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${
          role.status === 'ACTIVO'
            ? 'bg-green-100 text-green-800'
            : 'bg-rose-100 text-rose-800'
        }`}
      >
        {ROLE_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <FiChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-1 h-3 w-3"
      />
    </span>
  );
}

export default function RoleList({
  roles,
  selectedRoleId,
  selectedRole,
  hasUnsavedChanges = false,
  onSelectRole,
  onStatusChange,
  onPermissionChange,
  onSave,
  onView,
  onEdit,
  onDelete,
  onToggleLock,
}) {
  return (
    <section
      aria-label="Roles disponibles"
      className="grid items-start gap-5 lg:grid-cols-2"
    >
      {roles.map((role) => {
        const isSelected = selectedRoleId === role.id;
        const currentRole = isSelected ? selectedRole : role;
        const isLocked = Boolean(role.locked);
        const editBlockReason = getRoleActionBlockReason(roles, role, 'edit');
        const deleteBlockReason = getRoleActionBlockReason(roles, role, 'delete');
        const statusBlockReason = getRoleActionBlockReason(roles, role, 'status');
        const RoleIcon = role.name === 'Técnico' ? BiHardHat : FiUserCheck;
        const actionButtonClassName =
          'rounded-lg p-2 text-slate-400 transition-colors hover:bg-verde-claro hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-oscuro disabled:cursor-not-allowed disabled:opacity-40';
        const deleteButtonClassName =
          'rounded-lg p-2 text-rose-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent';
        const lockButtonClassName = `rounded-lg p-2 transition-colors focus:outline-none focus:ring-2 ${
          isLocked
            ? 'text-amber-600 hover:bg-amber-50 hover:text-amber-700 focus:ring-amber-500'
            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus:ring-slate-400'
        }`;

        return (
          <article
            key={role.id}
            className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
              isSelected
                ? 'border-verde-oscuro ring-1 ring-verde-oscuro/10'
                : 'border-slate-200 hover:border-verde-oscuro/40'
            }`}
          >
            <div className="flex items-start gap-2 p-5 sm:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-verde-claro text-verde-oscuro">
                <RoleIcon className="h-5 w-5" aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectRole(role.id)}
                    aria-expanded={isSelected}
                    aria-controls={
                      isSelected ? `role-permissions-${role.id}` : undefined
                    }
                    className="flex min-w-0 items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-verde-oscuro"
                  >
                    <span className="font-bold text-slate-900">
                      {role.name}
                    </span>
                    <FiChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isSelected ? 'rotate-180 text-verde-oscuro' : ''
                      }`}
                    />
                  </button>

                  <RoleStatusSelect
                    role={role}
                    disabled={Boolean(statusBlockReason)}
                    title={
                      statusBlockReason ?? `Cambiar estado de ${role.name}`
                    }
                    onChange={onStatusChange}
                  />

                  {isSelected && hasUnsavedChanges && (
                    <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-amber-700">
                      Sin guardar
                    </span>
                  )}

                  {currentRole.locked && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-amber-800">
                      <FiLock className="h-3 w-3" aria-hidden="true" />
                      Bloqueado
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRole(role.id)}
                  aria-expanded={isSelected}
                  aria-controls={
                    isSelected ? `role-permissions-${role.id}` : undefined
                  }
                  aria-label={`Ver permisos de ${role.name}`}
                  className="mt-1 block w-full text-left text-sm leading-5 text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-verde-oscuro"
                >
                  {role.description}
                </button>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => onView(role)}
                  aria-label={`Ver ${role.name}`}
                  title={`Ver ${role.name}`}
                  className={actionButtonClassName}
                >
                  <FiEye aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(role)}
                  disabled={Boolean(editBlockReason)}
                  aria-label={`Editar ${role.name}`}
                  title={editBlockReason ?? `Editar ${role.name}`}
                  className={actionButtonClassName}
                >
                  <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLock(role.id)}
                  aria-label={
                    isLocked
                      ? `Desbloquear ${role.name}`
                      : `Bloquear ${role.name}`
                  }
                  aria-pressed={isLocked}
                  title={
                    isLocked
                      ? `Desbloquear ${role.name}`
                      : `Bloquear ${role.name}`
                  }
                  className={lockButtonClassName}
                >
                  {isLocked ? (
                    <FiLock aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <FiUnlock aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(role)}
                  disabled={Boolean(deleteBlockReason)}
                  aria-label={`Eliminar ${role.name}`}
                  title={deleteBlockReason ?? `Eliminar ${role.name}`}
                  className={deleteButtonClassName}
                >
                  <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {isSelected && (
              <div
                id={`role-permissions-${role.id}`}
                className="border-t border-slate-200"
              >
                <RolePermissions
                  role={currentRole}
                  readOnly={isLocked}
                  hasUnsavedChanges={hasUnsavedChanges}
                  onPermissionChange={onPermissionChange}
                  onSave={onSave}
                />
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
