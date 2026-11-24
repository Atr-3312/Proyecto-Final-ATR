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
}) {
  const hasDetails = details.length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <Boton variant="secundario" onClick={onClose}>
          Cerrar
        </Boton>
      }
    >
      <div className="space-y-3 text-sm text-slate-700">
        {description && (
          <p className="text-sm leading-6 text-slate-600">{description}</p>
        )}

        {hasDetails && (
          <dl className="grid gap-2 sm:grid-cols-2">
            {details.map(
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
        )}

        {children}
      </div>
    </Modal>
  );
}
