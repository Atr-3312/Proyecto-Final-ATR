import { useEffect, useId, useLayoutEffect, useRef } from 'react';

// Ancho del panel por tamaño. El valor por defecto mantiene el modal original.
const MAX_WIDTHS = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
};

const BASE_CLASS_NAME =
  'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overscroll-contain rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = '2xl',
  noScroll = false,
  contentClassName = '',
  headerClassName = 'sticky top-0 z-10 shrink-0 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 sm:py-5',
  titleClassName = 'text-lg font-bold text-verde-oscuro',
  bodyClassName = 'px-4 py-4 sm:px-6 sm:py-5',
  footerClassName = 'sticky bottom-0 z-10 flex shrink-0 justify-end gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-6 sm:py-4',
  className = '',
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const widthClassName = MAX_WIDTHS[size] ?? MAX_WIDTHS['2xl'];
  const scrollClassName = noScroll
    ? 'flex flex-col overflow-hidden'
    : 'overflow-y-auto';

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Bloquea el scroll del fondo mientras el modal está abierto.
  useEffect(() => {
    if (!isOpen) return undefined;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = anterior;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      style={!isOpen ? { display: 'none' } : undefined}
      onCancel={(event) => {
        event.preventDefault();
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      className={`${BASE_CLASS_NAME} ${widthClassName} ${scrollClassName} ${className}`.trim()}
    >
      <header className={headerClassName}>
        <h2 id={titleId} className={titleClassName}>
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs font-semibold text-slate-500">{description}</p>
        )}
      </header>

      <div
        className={`${
          noScroll ? 'min-h-0 overflow-hidden' : ''
        } ${bodyClassName} ${contentClassName}`.trim()}
      >
        {children}
      </div>

      {footer && <footer className={footerClassName}>{footer}</footer>}
    </dialog>
  );
}