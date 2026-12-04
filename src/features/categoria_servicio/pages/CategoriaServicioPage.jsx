import DashboardHeader from '../../dashboard/components/DashboardHeader'
import Sidebar from '../../../shared/components/Sidebar'
import CategoriaServicioComponent from '../components/CategoriaServicioComponent'

export default function CategoriaServicioPage() {
  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Sidebar currentModule="Categoria_Servicios" />
      <div className="min-w-0 flex-1 bg-white">
        <DashboardHeader />
        <CategoriaServicioComponent />
      </div>
    </div>
  )
}
