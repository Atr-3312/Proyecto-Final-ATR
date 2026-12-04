import { BotonCrear, Notificacion } from "../../../shared/components";
import useEntradas from "../hooks/useEntradas";
import EntradasModales from "./EntradasModales";
import EntradasTabla from "./EntradasTabla";

export default function EntradasComponent() {
  const entradas = useEntradas();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Entradas
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Consulta y da seguimiento a las entradas de repuestos, equipos y materiales.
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
          onClear={() => {
            entradas.setSearchTerm("");
            entradas.setFilterTipo("Todos");
            entradas.setFilterEstado("Todos");
          }}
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
