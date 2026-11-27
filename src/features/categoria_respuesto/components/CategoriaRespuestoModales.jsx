import { useEffect, useRef } from "react";
import {
  ModalEliminar,
  ModalFormulario,
  ModalVer,
  StatusBadge,
} from "../../../shared/components";

function FormField({ id, label, required = false, children }) {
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
    </div>
  );
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

export default function CategoriaRespuestoModales({
  modalMode,
  selectedCategoria,
  formData,
  setFormData,
  onClose,
  onSave,
  onDelete,
}) {
  const isFormOpen = modalMode === "create" || modalMode === "edit";
  const descriptionRef = useRef(null);

  useEffect(() => {
    const textarea = descriptionRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [formData.description, modalMode]);

  return (
    <>
      <ModalFormulario
        isOpen={isFormOpen}
        onClose={onClose}
        onSubmit={onSave}
        title={
          modalMode === "create" ? "Crear categoría" : "Editar categoría"
        }
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-500">
            Los campos marcados con{" "}
            <span className="font-semibold text-rose-600">*</span> son
            obligatorios.
          </p>
          <FormField
            id="categoria-nombre"
            label="Nombre de la categoría"
            required
          >
            <input
              id="categoria-nombre"
              type="text"
              required
              aria-required="true"
              value={formData.name}
              onChange={(event) =>
                setFormData({ ...formData, name: event.target.value })
              }
              placeholder="Ej. Compresores"
              className={inputClassName}
            />
          </FormField>
          <FormField id="categoria-descripcion" label="Descripción">
            <textarea
              ref={descriptionRef}
              id="categoria-descripcion"
              rows={3}
              value={formData.description}
              onChange={(event) =>
                setFormData({ ...formData, description: event.target.value })
              }
              placeholder="Describe qué tipo de repuestos agrupa esta categoría..."
              className={`${inputClassName} min-h-[7rem] resize-none overflow-hidden`}
            />
          </FormField>
        </div>
      </ModalFormulario>

      <ModalVer
        isOpen={modalMode === "view" && Boolean(selectedCategoria)}
        onClose={onClose}
        title="Detalles de la categoría"
        details={
          selectedCategoria
            ? [
                {
                  label: "Nombre",
                  value: selectedCategoria.name,
                  valueClassName: "font-semibold",
                },
                {
                  label: "Estado",
                  value: <StatusBadge status={selectedCategoria.status} dot />,
                },
                {
                  label: "Descripción",
                  value:
                    selectedCategoria.description || "Sin descripción adicional.",
                  fullWidth: true,
                  title: selectedCategoria.description,
                },
              ]
            : []
        }
      />

      <ModalEliminar
        isOpen={modalMode === "delete" && Boolean(selectedCategoria)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar categoría?"
      >
        {selectedCategoria && (
          <p className="text-sm leading-6 text-slate-600">
            Estás a punto de eliminar la categoría{" "}
            <strong className="text-slate-800">{selectedCategoria.name}</strong>.
            Los repuestos asociados podrían quedar sin categoría. Esta acción no
            se puede deshacer.
          </p>
        )}
      </ModalEliminar>
    </>
  );
}
