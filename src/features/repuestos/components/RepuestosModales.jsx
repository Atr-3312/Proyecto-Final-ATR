import { useEffect, useRef } from "react";
import { FiPackage } from "react-icons/fi";
import {
  CampoDato,
  ModalEliminar,
  ModalFormulario,
  ModalVer,
} from "../../../shared/components";
import { REPUESTO_CATEGORIES } from "../services/repuestosService";

function FormField({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-verde-oscuro";

export default function RepuestosModales({
  modalMode,
  selectedRepuesto,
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
        title={modalMode === "create" ? "Agregar repuesto" : "Editar repuesto"}
      >
        <p className="text-sm text-slate-500">
          Completa la información del repuesto.
        </p>
        <FormField id="repuesto-nombre" label="Nombre del repuesto">
          <input
            id="repuesto-nombre"
            type="text"
            required
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            placeholder="Ej. Filtro deshidratador"
            className={inputClassName}
          />
        </FormField>
        <FormField id="repuesto-referencia" label="Código de referencia">
          <input
            id="repuesto-referencia"
            type="text"
            required
            value={formData.ref}
            onChange={(event) => setFormData({ ...formData, ref: event.target.value })}
            placeholder="Ej. R-204"
            className={inputClassName}
          />
        </FormField>
        <FormField id="repuesto-categoria" label="Categoría">
          <select
            id="repuesto-categoria"
            value={formData.category}
            onChange={(event) => setFormData({ ...formData, category: event.target.value })}
            className={inputClassName}
          >
            {REPUESTO_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </FormField>
        <FormField id="repuesto-descripcion" label="Descripción">
          <textarea
            ref={descriptionRef}
            id="repuesto-descripcion"
            rows={3}
            value={formData.description}
            onChange={(event) => setFormData({ ...formData, description: event.target.value })}
            placeholder="Detalles técnicos del repuesto..."
            className={`${inputClassName} min-h-[7rem] resize-none overflow-hidden`}
          />
        </FormField>
        <FormField id="repuesto-imagen" label="URL de la imagen (opcional)">
          <input
            id="repuesto-imagen"
            type="url"
            value={formData.image}
            onChange={(event) => setFormData({ ...formData, image: event.target.value })}
            placeholder="https://..."
            className={inputClassName}
          />
        </FormField>
      </ModalFormulario>

      <ModalVer
        isOpen={modalMode === "view" && Boolean(selectedRepuesto)}
        onClose={onClose}
        title="Ficha del repuesto"
      >
        {selectedRepuesto && (
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-2xl bg-verde-claro/60 p-4">
              {selectedRepuesto.image ? (
                <img
                  src={selectedRepuesto.image}
                  alt={selectedRepuesto.name}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-verde-oscuro/10 bg-white object-cover"
                />
              ) : (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verde-oscuro text-white">
                  <FiPackage aria-hidden="true" className="h-6 w-6" />
                </span>
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold text-slate-900">
                    {selectedRepuesto.name}
                  </p>
                  <span className="inline-flex rounded-full border border-verde-oscuro/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-verde-oscuro">
                    {selectedRepuesto.category}
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-500">
                  {selectedRepuesto.ref}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  Repuesto del catálogo
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CampoDato label="Código de referencia">
                <span className="font-mono">{selectedRepuesto.ref}</span>
              </CampoDato>
              <CampoDato label="Categoría">
                {selectedRepuesto.category}
              </CampoDato>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-[10px] font-bold tracking-wider text-slate-400">
                Descripción
              </p>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {selectedRepuesto.description || "Sin descripción adicional."}
              </p>
            </div>

            {selectedRepuesto.image && (
              <div className="border-t border-slate-200 pt-4">
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  Imagen del repuesto
                </p>
                <img
                  src={selectedRepuesto.image}
                  alt={selectedRepuesto.name}
                  className="mt-2 h-40 w-full rounded-xl border border-slate-100 bg-white object-contain p-2"
                />
              </div>
            )}
          </div>
        )}
      </ModalVer>

      <ModalEliminar
        isOpen={modalMode === "delete" && Boolean(selectedRepuesto)}
        onClose={onClose}
        onConfirm={onDelete}
        title="¿Eliminar repuesto?"
      >
        {selectedRepuesto && (
          <p className="text-sm leading-6 text-slate-600">
            Estás a punto de eliminar{" "}
            <strong className="text-slate-800">{selectedRepuesto.name}</strong>{" "}
            del catálogo. Esta acción no se puede deshacer.
          </p>
        )}
      </ModalEliminar>
    </>
  );
}
