import DashboardHeader from "../../dashboard/components/DashboardHeader";
import Sidebar from "../../../shared/components/Sidebar";
import CategoriaRespuestoComponent from "../components/CategoriaRespuestoComponent";

export default function CategoriaRespuestoPage() {
  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Sidebar currentModule="Categoria_Repuestos" />

      <div className="min-w-0 flex-1 bg-white">
        <DashboardHeader />
        <CategoriaRespuestoComponent />
      </div>
    </div>
  );
}
