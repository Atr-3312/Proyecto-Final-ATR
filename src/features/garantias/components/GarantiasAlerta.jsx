import React from 'react'
import { FiAlertTriangle } from 'react-icons/fi'

export default function GarantiasAlerta({ overdueCount, onViewOverdue }) {
  const caseLabel = overdueCount === 1 ? 'caso supera' : 'casos superan'

  return (
    <section
      role="status"
      className="mt-1 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-700 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <p className="flex items-center gap-3 text-sm">
        <FiAlertTriangle className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        <span>
          <strong>{overdueCount} {caseLabel} los 3 días hábiles</strong> sin respuesta.
        </span>
      </p>
      <button
        type="button"
        onClick={onViewOverdue}
        className="self-start rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 sm:self-auto"
      >
        Ver vencidas
      </button>
    </section>
  )
}
