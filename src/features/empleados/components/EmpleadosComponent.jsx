import { BotonCrear, Notificacion } from "../../../shared/components";
import useEmpleados from "../hooks/useEmpleados";
import EmpleadosModales from "./EmpleadosModales";
import EmpleadosTabla from "./EmpleadosTabla";

export default function EmpleadosComponent() {
  const empleados = useEmpleados();

  return (
    <>
      <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-6 md:px-8 md:py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Gestión de empleados
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Administra el personal técnico y administrativo de ATR.
            </p>
          </div>
          <BotonCrear entidad="empleado" onClick={empleados.openCreate} />
        </header>

        <EmpleadosTabla
          empleados={empleados.paginatedEmployees}
          totalEmpleados={empleados.filteredEmployees.length}
          currentPage={empleados.currentPage}
          pageCount={empleados.pageCount}
          empleadosPerPage={empleados.empleadosPerPage}
          onPageChange={empleados.setCurrentPage}
          searchTerm={empleados.searchTerm}
          onSearchChange={empleados.setSearchTerm}
          filterArea={empleados.filterArea}
          onAreaChange={empleados.setFilterArea}
          filterCargo={empleados.filterCargo}
          onCargoChange={empleados.setFilterCargo}
          filterStatus={empleados.filterStatus}
          onStatusChange={empleados.setFilterStatus}
          onView={empleados.openView}
          onEdit={empleados.openEdit}
          onStatusToggle={empleados.openStatusChange}
        />
      </main>

      <EmpleadosModales
        modalMode={empleados.modalMode}
        selectedEmployee={empleados.selectedEmployee}
        formData={empleados.formData}
        setFormField={empleados.setFormField}
        onClose={empleados.closeModal}
        onSave={empleados.saveEmployee}
        onStatusToggle={empleados.toggleEmployeeStatus}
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
