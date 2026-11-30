import { useId } from 'react';
import Boton from './Boton';
import Modal from './Modal';

export default function ModalFormulario({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  isSaving = false,
  noValidate = false,
  className,
  bodyClassName,
  headerClassName,
  titleClassName,
  footerClassName,
}) {
  const formId = useId();

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(event);
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      className={className}
      bodyClassName={bodyClassName}
      headerClassName={headerClassName}
      titleClassName={titleClassName}
      footerClassName={footerClassName}
      footer={
        <>
          <Boton type="submit" form={formId} disabled={isSaving}>
            {isSaving ? 'Guardando...' : 'Guardar'}
          </Boton>
          <Boton
            variant="secundario"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancelar
          </Boton>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} noValidate={noValidate} className="flex h-full min-h-0 flex-col">
        {children}
      </form>
    </Modal>
  );
}