import { BotonCrear, Notificacion } from "../../../shared/components";
import useEmpleados from "../hooks/useEmpleados";
import EmpleadosModales from "./EmpleadosModales";
import EmpleadosTabla from "./EmpleadosTabla";

export default function EmpleadosComponent() {
  const empleados = useEmpleados();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-4 px-4 py-4 md:px-8 md:py-5">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Gestión de empleados
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Consulta el cargo, el estado y la información de contacto del personal.
            </p>
          </div>
          <BotonCrear entidad="empleado" onClick={empleados.openCreate} />
        </header>

        <EmpleadosTabla
          empleados={empleados.paginatedEmployees}
          totalEmpleados={empleados.filteredEmployees.length}
          currentPage={empleados.currentPage}
          pageCount={empleados.pageCount}
          pageSize={empleados.pageSize}
          pageSizes={empleados.pageSizes}
          rangeStart={empleados.rangeStart}
          rangeEnd={empleados.rangeEnd}
          onPageChange={empleados.setCurrentPage}
          onPageSizeChange={empleados.setPageSize}
          searchTerm={empleados.searchTerm}
          onSearchChange={empleados.setSearchTerm}
          filterCargo={empleados.filterCargo}
          onCargoChange={empleados.setFilterCargo}
          filterStatus={empleados.filterStatus}
          onFilterStatusChange={empleados.setFilterStatus}
          onClear={() => {
            empleados.setSearchTerm("");
            empleados.setFilterCargo("Todos");
            empleados.setFilterStatus("Todos");
          }}
          onView={empleados.openView}
          onEdit={empleados.openEdit}
          onStatusChange={empleados.updateEmployeeStatus}
          onDelete={empleados.openDelete}
        />
      </main>

      <EmpleadosModales
        modalMode={empleados.modalMode}
        selectedEmployee={empleados.selectedEmployee}
        formData={empleados.formData}
        errores={empleados.errores}
        setFormField={empleados.setFormField}
        onClose={empleados.closeModal}
        onSave={empleados.saveEmployee}
        onDelete={empleados.deleteEmployee}
      />

      <Notificacion
        key={empleados.notification?.id}
        message={empleados.notification?.message}
        variant={empleados.notification?.variant}
        onClose={empleados.clearNotification}
      />
    </>
  );
}
