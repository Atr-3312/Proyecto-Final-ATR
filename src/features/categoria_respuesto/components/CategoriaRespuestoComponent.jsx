import { BotonCrear, Notificacion } from "../../../shared/components";
import useCategoriaRespuesto from "../hooks/useCategoriaRespuesto";
import CategoriaRespuestoModales from "./CategoriaRespuestoModales";
import CategoriaRespuestoTabla from "./CategoriaRespuestoTabla";

export default function CategoriaRespuestoComponent() {
  const categorias = useCategoriaRespuesto();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Categorías de repuestos
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Organiza el catálogo de repuestos por tipo para facilitar su
              búsqueda y control.
            </p>
          </div>
          <BotonCrear
            entidad="categoría"
            onClick={categorias.openCreate}
            className="shrink-0 whitespace-nowrap"
          />
        </header>

        <CategoriaRespuestoTabla
          categorias={categorias.paginatedCategorias}
          totalCategorias={categorias.filteredCategorias.length}
          currentPage={categorias.currentPage}
          pageCount={categorias.pageCount}
          categoriasPerPage={categorias.pageSize}
          pageSizes={categorias.pageSizes}
          onPageChange={categorias.setCurrentPage}
          onPageSizeChange={categorias.setPageSize}
          searchTerm={categorias.searchTerm}
          onSearchChange={categorias.setSearchTerm}
          filterStatus={categorias.filterStatus}
          onFilterStatusChange={categorias.setFilterStatus}
          onClearFilters={categorias.clearFilters}
          onCategoriaStatusChange={categorias.changeCategoriaStatus}
          onView={categorias.openView}
          onEdit={categorias.openEdit}
          onDelete={categorias.openDelete}
        />
      </main>

      <CategoriaRespuestoModales
        modalMode={categorias.modalMode}
        selectedCategoria={categorias.selectedCategoria}
        formData={categorias.formData}
        setFormData={categorias.setFormData}
        onClose={categorias.closeModal}
        onSave={categorias.saveCategoria}
        onDelete={categorias.deleteCategoria}
      />

      <Notificacion
        key={categorias.notification?.id}
        message={categorias.notification?.message}
        variant={categorias.notification?.variant}
        onClose={categorias.clearNotification}
      />
    </>
  );
}
