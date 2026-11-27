import React from 'react'
import { FiBell, FiUser } from 'react-icons/fi'

export default function GarantiasTopbar({ onViewOverdue }) {
  return (
    <header className="h-16 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold tracking-[0.16em] text-[#356c39]">ATR</span>
          <span className="h-5 border-l border-slate-300" aria-hidden="true" />
          <span className="text-xs font-medium text-slate-600 sm:text-sm">
            Control y Confiabilidad Industrial
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onViewOverdue}
            aria-label="Ver reclamaciones vencidas"
            title="Ver reclamaciones vencidas"
            className="flex h-9 w-9 items-center justify-center rounded-full text-amber-500 transition hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <FiBell className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-violet-900"
          >
            <FiUser className="h-4 w-4" />
          </span>
        </div>
      </div>
    </header>
  )
}
