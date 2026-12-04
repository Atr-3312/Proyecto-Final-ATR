import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  availabilityStatuses,
  createServicioRecord,
  deleteServicioRecord,
  getServicios,
  updateServicioRecord,
} from '../services/serviciosService'
import { initialServiciosState, serviciosReducer } from '../slices/serviciosSlice'

const PAGE_SIZES = [7, 10, 25]

const getErrorMessage = (error) => (
  error instanceof Error ? error.message : 'Ocurrió un error al procesar los servicios.'
)

export default function useServicios() {
  const [state, dispatch] = useReducer(serviciosReducer, initialServiciosState)
  const [search, setSearch] = useState('')
  const [tipoFilter, setTipoFilter] = useState('')
  const [disponibilidadFilter, setDisponibilidadFilter] = useState('')
  const [requestedPage, setRequestedPage] = useState(1)
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0])

  useEffect(() => {
    try {
      dispatch({ type: 'loaded', payload: getServicios() })
    } catch (error) {
      dispatch({ type: 'loadFailed', payload: getErrorMessage(error) })
    }
  }, [])

  const notify = useCallback((message, variant = 'success') => {
    dispatch({ type: 'notificationChanged', payload: { message, variant } })
  }, [])

  const createServicio = useCallback((values) => {
    try {
      const created = createServicioRecord(values)
      dispatch({ type: 'created', payload: created })
      setRequestedPage(1)
      notify('Servicio guardado correctamente.')
      return true
    } catch (error) {
      notify(getErrorMessage(error), 'error')
      return false
    }
  }, [notify])

  const updateServicio = useCallback((id, values) => {
    try {
      const updated = updateServicioRecord(id, values)
      dispatch({ type: 'updated', payload: updated })
      notify('Servicio actualizado correctamente.')
      return true
    } catch (error) {
      notify(getErrorMessage(error), 'error')
      return false
    }
  }, [notify])

  const deleteServicio = useCallback((id) => {
    try {
      const deleted = deleteServicioRecord(id)
      dispatch({ type: 'deleted', payload: id })
      notify(`Servicio "${deleted.nombre}" eliminado correctamente.`)
      return true
    } catch (error) {
      notify(getErrorMessage(error), 'error')
      return false
    }
  }, [notify])

  const filteredServices = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('es')
    return state.servicios.filter((servicio) => (
      (!tipoFilter || servicio.tipo === tipoFilter)
      && (!disponibilidadFilter || servicio.disponibilidad === disponibilidadFilter)
      && servicio.nombre.toLocaleLowerCase('es').includes(normalizedSearch)
    ))
  }, [search, state.servicios, tipoFilter, disponibilidadFilter])

  const pageCount = Math.max(1, Math.ceil(filteredServices.length / pageSize))
  const currentPage = Math.min(requestedPage, pageCount)
  const paginatedServices = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return filteredServices.slice(startIndex, startIndex + pageSize)
  }, [currentPage, filteredServices, pageSize])

  useEffect(() => {
    if (requestedPage !== currentPage) setRequestedPage(currentPage)
  }, [requestedPage, currentPage])

  const setSearchFilter = useCallback((value) => {
    setSearch(value)
    setRequestedPage(1)
  }, [])

  const setTypeFilter = useCallback((value) => {
    setTipoFilter(value)
    setRequestedPage(1)
  }, [])

  const setDisponibilidadFilterValue = useCallback((value) => {
    setDisponibilidadFilter(value)
    setRequestedPage(1)
  }, [])

  const setPageSize = useCallback((value) => {
    setPageSizeState(Number(value))
    setRequestedPage(1)
  }, [])

  const clearFilters = useCallback(() => {
    setSearch('')
    setTipoFilter('')
    setDisponibilidadFilter('')
    setRequestedPage(1)
  }, [])

  const changeServiceAvailability = useCallback((servicio, status) => {
    if (
      !servicio
      || !availabilityStatuses.includes(status)
      || servicio.disponibilidad === status
    ) {
      return
    }

    try {
      const updated = updateServicioRecord(servicio.id, {
        ...servicio,
        disponibilidad: status,
      })
      dispatch({ type: 'updated', payload: updated })
      notify(`Disponibilidad de "${servicio.nombre}" actualizada a ${status.toLowerCase()}.`)
    } catch (error) {
      notify(getErrorMessage(error), 'error')
    }
  }, [notify])

  return {
    servicios: state.servicios,
    filteredServices,
    paginatedServices,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    serviciosPerPage: pageSize,
    setCurrentPage: setRequestedPage,
    setPageSize,
    isLoading: state.isLoading,
    error: state.error,
    notification: state.notification,
    search,
    tipoFilter,
    disponibilidadFilter,
    setSearch: setSearchFilter,
    setTipoFilter: setTypeFilter,
    setDisponibilidadFilter: setDisponibilidadFilterValue,
    clearFilters,
    createServicio,
    updateServicio,
    deleteServicio,
    changeServiceAvailability,
    clearNotification: () => dispatch({ type: 'notificationChanged', payload: null }),
  }
}
