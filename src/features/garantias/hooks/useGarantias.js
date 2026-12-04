import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  calculateBusinessDaysSince,
  createReclamacionRecord,
  deleteReclamacionRecord,
  anularReclamacionRecord,
  getReclamaciones,
  isReclamacionAbierta,
  updateReclamacionRecord,
} from '../services/garantiasService'
import { garantiasReducer, initialGarantiasState } from '../slices/garantiasSlice'

const getErrorMessage = (error) => (
  error instanceof Error ? error.message : 'Ocurrió un error al procesar las reclamaciones.'
)

const PAGE_SIZES = [7, 10, 25]

const formatLocalDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const getDateRangeStart = (range) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (range === 'all') return ''
  if (range === 'year') return `${today.getFullYear()}-01-01`

  today.setDate(today.getDate() - (range === '90days' ? 89 : 29))
  return formatLocalDate(today)
}

export default function useGarantias() {
  const [state, dispatch] = useReducer(garantiasReducer, initialGarantiasState)
  const [filters, setFilters] = useState({
    search: '',
    status: 'Todos',
    category: 'Todas',
    dateRange: '30days',
    overdueOnly: false,
  })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0])

  useEffect(() => {
    try {
      dispatch({ type: 'loaded', payload: getReclamaciones() })
    } catch (error) {
      dispatch({ type: 'loadFailed', payload: getErrorMessage(error) })
    }
  }, [])

  const showNotification = useCallback((message, variant) => {
    dispatch({ type: 'notificationChanged', payload: { message, variant } })
  }, [])

  const clearNotification = useCallback(() => {
    dispatch({ type: 'notificationChanged', payload: null })
  }, [])

  const createReclamacion = useCallback((values) => {
    try {
      const created = createReclamacionRecord(values)
      dispatch({ type: 'created', payload: created })
      showNotification('Reclamación registrada correctamente.', 'success')
      setPage(1)
      return true
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
      return false
    }
  }, [showNotification])

  const updateReclamacion = useCallback((id, values) => {
    try {
      const updated = updateReclamacionRecord(id, values)
      dispatch({ type: 'updated', payload: updated })
      showNotification('Reclamación actualizada correctamente.', 'success')
      return true
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
      return false
    }
  }, [showNotification])

  const deleteReclamacion = useCallback((id) => {
    try {
      const deleted = deleteReclamacionRecord(id)
      dispatch({ type: 'deleted', payload: id })
      showNotification(`Se eliminó la reclamación ${deleted.idCaso}.`, 'success')
      return true
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
      return false
    }
  }, [showNotification])

  const anularReclamacion = useCallback((id, motivo) => {
    try {
      const anulada = anularReclamacionRecord(id, motivo)
      dispatch({ type: 'updated', payload: anulada })
      showNotification(`Se anuló la reclamación ${anulada.idCaso}.`, 'success')
      return true
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
      return false
    }
  }, [showNotification])

  const overdueCount = useMemo(() => (
    state.reclamaciones.filter((reclamacion) => (
      isReclamacionAbierta(reclamacion)
      && calculateBusinessDaysSince(reclamacion.fecha) > 3
    )).length
  ), [state.reclamaciones])

  const filteredReclamaciones = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLocaleLowerCase('es')
    const startDate = getDateRangeStart(filters.dateRange)

    return state.reclamaciones
      .filter((reclamacion) => {
        const matchesStatus = filters.status === 'Todos' || reclamacion.estado === filters.status
        const matchesCategory = filters.category === 'Todas' || reclamacion.categoria === filters.category
        const matchesDate = !startDate || reclamacion.fecha >= startDate
        const days = calculateBusinessDaysSince(reclamacion.fecha)
        const matchesOverdue = !filters.overdueOnly || (isReclamacionAbierta(reclamacion) && days > 3)
        const searchableText = [
          reclamacion.idCaso,
          reclamacion.cliente,
          reclamacion.sitio,
          reclamacion.equipo,
          reclamacion.serieEquipo,
          reclamacion.referenciaPrevia,
          reclamacion.tipoReferencia,
          reclamacion.motivo,
        ].join(' ').toLocaleLowerCase('es')

        return matchesStatus
          && matchesCategory
          && matchesDate
          && matchesOverdue
          && searchableText.includes(normalizedSearch)
      })
      .sort((a, b) => {
        const aOpen = isReclamacionAbierta(a)
        const bOpen = isReclamacionAbierta(b)
        if (aOpen !== bOpen) return aOpen ? -1 : 1
        if (aOpen) return calculateBusinessDaysSince(b.fecha) - calculateBusinessDaysSince(a.fecha)
        return 0
      })
  }, [filters, state.reclamaciones])

  const pageCount = Math.max(1, Math.ceil(filteredReclamaciones.length / pageSize))
  const visibleReclamaciones = filteredReclamaciones.slice((page - 1) * pageSize, page * pageSize)

  const updateFilters = (changes) => {
    setPage(1)
    setFilters((current) => ({ ...current, ...changes }))
  }

  const setPageSize = (value) => {
    setPageSizeState(Number(value))
    setPage(1)
  }

  return {
    reclamaciones: state.reclamaciones,
    filteredReclamaciones,
    visibleReclamaciones,
    filters,
    overdueCount,
    isLoading: state.isLoading,
    error: state.error,
    notification: state.notification,
    page,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    setPage,
    setPageSize,
    setSearch: (search) => updateFilters({ search }),
    setStatusFilter: (status) => updateFilters({ status, overdueOnly: false }),
    setCategoryFilter: (category) => updateFilters({ category }),
    setDateRange: (dateRange) => updateFilters({ dateRange }),
    viewOverdue: () => updateFilters({
      search: '',
      status: 'Todos',
      category: 'Todas',
      dateRange: 'all',
      overdueOnly: true,
    }),
    clearFilters: () => updateFilters({
      search: '',
      status: 'Todos',
      category: 'Todas',
      dateRange: '30days',
      overdueOnly: false,
    }),
    createReclamacion,
    updateReclamacion,
    deleteReclamacion,
    anularReclamacion,
    clearNotification,
  }
}