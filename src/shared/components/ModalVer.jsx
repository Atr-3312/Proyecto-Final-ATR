import Boton from './Boton';
import Modal from './Modal';

export default function ModalVer({
  isOpen,
  onClose,
  title,
  children,
  className,
  bodyClassName,
  headerClassName,
  titleClassName,
  footerClassName,
  footer,
}) {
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
      footer={footer || (
        <Boton variant="secundario" onClick={onClose}>
          Cerrar
        </Boton>
      )}
    >
      {children}
    </Modal>
  );
}
