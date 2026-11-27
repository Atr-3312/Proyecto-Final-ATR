import React, { useEffect, useState } from 'react'
import Boton from '../../../shared/components/Boton'
import Modal from '../../../shared/components/Modal'

export default function GarantiaConfirmacionEliminar({
  reclamacion,
  onClose,
  onConfirmDelete,
  onConfirmAnular,
}) {
  const [motivo, setMotivo] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (reclamacion) {
      setMotivo('')
      setError('')
    }
  }, [reclamacion])

  const handleAnular = () => {
    if (!motivo.trim()) {
      setError('Ingresa el motivo de cancelación.')
      return
    }
    onConfirmAnular(motivo)
  }

  return (
    <Modal
      isOpen={Boolean(reclamacion)}
      onClose={onClose}
      title="Eliminar o anular garantía"
      footer={
        <>
          <Boton variant="peligro" onClick={onConfirmDelete}>Eliminar definitivamente</Boton>
          <Boton variant="secundario" onClick={onClose}>Cancelar</Boton>
        </>
      }
    >
      <p className="text-sm text-slate-600">
        Solicitud <strong className="text-slate-800">{reclamacion?.idCaso}</strong>
      </p>

      <label className="mt-5 block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Motivo de anulación</span>
        <textarea
          value={motivo}
          onChange={(event) => {
            setMotivo(event.target.value)
            setError('')
          }}
          rows={3}
          maxLength={500}
          placeholder="Describe por qué se cancela la solicitud..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
        />
      </label>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>}

      <div className="mt-4 flex justify-end">
        <Boton variant="principal" onClick={handleAnular}>Anular solicitud</Boton>
      </div>
    </Modal>
  )
}
