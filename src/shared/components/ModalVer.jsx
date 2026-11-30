import Boton from './Boton';
import Modal from './Modal';

function DetailCard({
  label,
  value,
  className = '',
  valueClassName = '',
  title,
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
        {value}
      </dd>
    </div>
  );
}

export default function ModalVer({
  isOpen,
  onClose,
  title,
  description,
  details = [],
  children,
  size = "2xl",
  noScroll = false,
  className,
  bodyClassName,
  headerClassName,
  titleClassName,
  footerClassName,
  footer,
}) {
  const detailItems = Array.isArray(details) ? details : [];
  const hasDetails = detailItems.length > 0;
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      description={description}
      size={size}
      noScroll={noScroll}
      className={className}
      bodyClassName={bodyClassName}
      headerClassName={headerClassName}
      titleClassName={titleClassName}
      footerClassName={footerClassName}
      footer={
        footer || (
          <Boton variant="secundario" onClick={onClose}>
            Cerrar
          </Boton>
        )
      }
    >
      {hasDetails ? (
        <div className="space-y-3 text-sm text-slate-700">
          <dl className="grid gap-2 sm:grid-cols-2">
            {detailItems.map(
              (
                {
                  label,
                  value,
                  className = '',
                  valueClassName = '',
                  fullWidth = false,
                  title: valueTitle,
                },
                index,
              ) => (
                <DetailCard
                  key={`${label}-${index}`}
                  label={label}
                  value={value}
                  className={`${fullWidth ? 'sm:col-span-2' : ''} ${className}`}
                  valueClassName={valueClassName}
                  title={valueTitle}
                />
              ),
            )}
          </dl>
          {children}
        </div>
      ) : (
        children
      )}
    </Modal>
  );
}
