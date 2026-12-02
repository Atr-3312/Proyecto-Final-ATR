import React from 'react'
import { FiTool } from 'react-icons/fi'
import ChartCard from './ChartCard'

const barColors = ['bg-emerald-800', 'bg-emerald-700', 'bg-green-600', 'bg-lime-600']

const getTileStyle = (count, maximum) => {
  if (!count) return 'bg-emerald-50 text-emerald-300'
  const ratio = count / maximum
  if (ratio >= 0.75) return 'bg-emerald-700 text-white'
  if (ratio >= 0.5) return 'bg-emerald-300 text-emerald-950'
  return 'bg-green-100 text-green-800'
}

export default function ServiceTypeDistributionChart({ data, total }) {
  const maximumCount = Math.max(...data.map((item) => item.count), 0)

  return (
    <ChartCard
      icon={FiTool}
      title="Servicios por tipo"
      description="Frecuencia de servicios concluidos por tipo"
    >
      {total ? (
        <>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {data.map((item) => (
              <li key={item.serviceType} className="min-w-0">
                <p className="mb-1.5 truncate px-1 text-center text-xs font-medium text-slate-500">
                  {item.serviceType.replace('Mantenimiento ', '')}
                </p>
                <div
                  className={`flex h-11 items-center justify-center rounded-lg text-sm font-bold ${getTileStyle(item.count, maximumCount)}`}
                  role="img"
                  aria-label={`${item.serviceType}: ${item.count} servicios concluidos`}
                >
                  {item.count}
                </div>
              </li>
            ))}
          </ul>

          <div className="my-5 border-t border-slate-200" />
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wide text-slate-500">
            Distribución por tipo de servicio
          </h3>
          <ul className="space-y-3">
          {data.map((item, index) => {
            const barWidth = maximumCount ? (item.count / maximumCount) * 100 : 0

            return (
                <li key={item.serviceType} className="grid grid-cols-[84px_minmax(0,1fr)_36px] items-center gap-3 text-xs">
                  <span className="text-slate-600">{item.serviceType.replace('Mantenimiento ', '')}</span>
                  <div className="h-2 overflow-hidden rounded-full bg-emerald-100">
                    <div
                      className={`h-full rounded-full ${barColors[index % barColors.length]}`}
                      style={{ width: `${barWidth}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-right text-slate-500">{item.percentage}%</span>
                </li>
            )
          })}
          </ul>
        </>
      ) : (
        <p className="py-12 text-center text-sm text-slate-500">
          Sin servicios concluidos para los filtros seleccionados.
        </p>
      )}
    </ChartCard>
  )
}
