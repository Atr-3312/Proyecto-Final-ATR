import { useLayoutEffect, useId, useRef } from 'react';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  headerClassName = 'border-b border-slate-200 px-6 py-5',
  titleClassName = 'text-lg font-bold text-verde-oscuro',
  footerClassName = 'flex justify-end gap-3 border-t border-slate-200 px-6 py-4',
  className = 'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50',
  bodyClassName = 'px-6 py-5',
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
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
      className={className}
    >
      <header className={headerClassName}>
        <h2 id={titleId} className={titleClassName}>
          {title}
        </h2>
      </header>

      <div className={bodyClassName}>{children}</div>

      {footer && (
        <footer className={footerClassName}>
          {footer}
        </footer>
      )}
    </dialog>
  );
}
