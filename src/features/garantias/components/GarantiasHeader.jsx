import React from 'react'
import Boton from '../../../shared/components/Boton'

export default function GarantiasHeader({ onCreate }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Gestión de Garantías
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitoreo y resolución de reclamaciones de servicio y repuestos.
        </p>
      </div>
      <Boton
        type="button"
        onClick={onCreate}
        className="h-11 rounded-xl bg-[#4d922f] px-5 text-sm font-bold text-white shadow-md hover:bg-[#3f7b26] focus:ring-[#4d922f]"
      >
        <span className="font-bold leading-none" aria-hidden="true">+</span>
        <span className="ml-2">Nueva Reclamación</span>
      </Boton>
    </header>
  )
}
