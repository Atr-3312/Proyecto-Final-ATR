import Sidebar from '../../../shared/components/Sidebar'
import ServiciosComponent from '../components/ServiciosComponent'
import './ServiciosPage.css'

export default function ServiciosPage() {
  return (
    <div className="servicios-layout min-h-screen md:flex">
      <Sidebar currentModule="Servicios" />
      <div className="servicios-content min-w-0 flex-1">
        <ServiciosComponent />
      </div>
    </div>
  )
}
