import EntradaDetalleModal from "./EntradaDetalleModal";
import EntradasFormularioModal from "./EntradasFormularioModal";

// Compone los modales del módulo: formulario por pasos y detalle por pestañas.
export default function EntradasModales({
  modalMode,
  selectedEntry,
  formData,
  setFormField,
  setDetalle,
  agregarDetalle,
  quitarDetalle,
  onClose,
  onSave,
}) {
  return (
    <>
      <EntradasFormularioModal
        modalMode={modalMode}
        formData={formData}
        setFormField={setFormField}
        setDetalle={setDetalle}
        agregarDetalle={agregarDetalle}
        quitarDetalle={quitarDetalle}
        onClose={onClose}
        onSave={onSave}
      />

      <EntradaDetalleModal
        isOpen={modalMode === "view" && Boolean(selectedEntry)}
        entrada={selectedEntry}
        onClose={onClose}
      />
    </>
  );
}
