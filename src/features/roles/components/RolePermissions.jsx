import { FiLock, FiSave } from 'react-icons/fi';
import { Boton } from '../../../shared/components';
import { rolePermissionGroups } from '../permissions';

export default function RolePermissions({
  role,
  readOnly = false,
  hasUnsavedChanges = false,
  onPermissionChange,
  onSave,
}) {
  return (
    <section aria-label={`Permisos de ${role.name}`} className="p-5 sm:p-6">
      {readOnly && (
        <p className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
          <FiLock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Este rol está bloqueado. Desbloquéalo desde la tarjeta para
            modificar su estado o sus permisos.
          </span>
        </p>
      )}

      <div className="grid gap-4 xl:grid-cols-2">
        {rolePermissionGroups.map((group) => (
          <section
            key={group.name}
            className="overflow-hidden rounded-xl border border-slate-200"
            aria-label={`Permisos de ${group.name}`}
          >
            <h3 className="flex items-center gap-2 border-b border-slate-200 bg-verde-claro px-4 py-3 text-xs font-bold text-verde-oscuro">
              <group.icon className="h-4 w-4" aria-hidden="true" />
              {group.name}
            </h3>
            <div className="space-y-3 p-4">
              {group.permissions.map((permission) => (
                <label
                  key={permission.key}
                  className={`flex items-center justify-between gap-3 text-sm text-slate-700 ${
                    readOnly ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <span>{permission.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(role.permissions[permission.key])}
                    onChange={() => onPermissionChange(permission.key)}
                    disabled={readOnly}
                    className="h-4 w-4 rounded border-slate-300 accent-verde-oscuro focus:ring-verde-oscuro disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>

      {!readOnly && (
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <span
            role="status"
            aria-live="polite"
            className={`text-xs font-medium ${
              hasUnsavedChanges ? 'text-amber-700' : 'text-slate-400'
            }`}
          >
            {hasUnsavedChanges
              ? 'Cambios sin guardar'
              : 'Sin cambios pendientes'}
          </span>
          <Boton
            onClick={() => onSave(role.id)}
            disabled={!hasUnsavedChanges}
          >
            <FiSave className="mr-2 h-4 w-4" aria-hidden="true" />
            Guardar permisos
          </Boton>
        </footer>
      )}
    </section>
  );
}
