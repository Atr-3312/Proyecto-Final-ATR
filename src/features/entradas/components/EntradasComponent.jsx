import { BotonCrear, Notificacion } from "../../../shared/components";
import useEntradas from "../hooks/useEntradas";
import EntradasModales from "./EntradasModales";
import EntradasTabla from "./EntradasTabla";

export default function EntradasComponent() {
  const entradas = useEntradas();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Entradas
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Registra lo que ingresa al taller, incluido el material suministrado
              por el cliente.
            </p>
          </div>
          <BotonCrear entidad="entrada" onClick={entradas.openCreate} />
        </header>

        <EntradasTabla
          entradas={entradas.paginatedEntries}
          totalEntradas={entradas.filteredEntries.length}
          currentPage={entradas.currentPage}
          pageCount={entradas.pageCount}
          pageSize={entradas.pageSize}
          pageSizes={entradas.pageSizes}
          rangeStart={entradas.rangeStart}
          rangeEnd={entradas.rangeEnd}
          onPageChange={entradas.setCurrentPage}
          onPageSizeChange={entradas.setPageSize}
          searchTerm={entradas.searchTerm}
          onSearchChange={entradas.setSearchTerm}
          filterTipo={entradas.filterTipo}
          onTipoChange={entradas.setFilterTipo}
          filterEstado={entradas.filterEstado}
          onEstadoChange={entradas.setFilterEstado}
          onView={entradas.openView}
          onEdit={entradas.openEdit}
          onStatusChange={entradas.updateEntryStatus}
        />
      </main>

      <EntradasModales
        modalMode={entradas.modalMode}
        selectedEntry={entradas.selectedEntry}
        formData={entradas.formData}
        setFormField={entradas.setFormField}
        setDetalle={entradas.setDetalle}
        agregarDetalle={entradas.agregarDetalle}
        quitarDetalle={entradas.quitarDetalle}
        onClose={entradas.closeModal}
        onSave={entradas.saveEntry}
      />

      <Notificacion
        key={entradas.notification?.id}
        message={entradas.notification?.message}
        variant={entradas.notification?.variant}
        onClose={entradas.clearNotification}
      />
    </>
  );
}
