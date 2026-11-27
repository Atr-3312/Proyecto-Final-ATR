import React from 'react'
import Sidebar from '../../../shared/components/Sidebar'
import GarantiasComponent from '../components/GarantiasComponent'

const GarantiasPage = () => {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar currentModule="garantias" />
      <GarantiasComponent />
    </div>
  )
}

export default GarantiasPage
