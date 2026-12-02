import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  createServicioRecord,
  deleteServicioRecord,
  getServicios,
  updateServicioRecord,
} from '../services/serviciosService'
import { initialServiciosState, serviciosReducer } from '../slices/serviciosSlice'

const SERVICIOS_PER_PAGE = 5

const getErrorMessage = (error) => (
  error instanceof Error ? error.message : 'Ocurrió un error al procesar los servicios.'
)

export default function useServicios() {
  const [state, dispatch] = useReducer(serviciosReducer, initialServiciosState)
  const [search, setSearch] = useState('')
  const [tipoFilter, setTipoFilter] = useState('')
  const [requestedPage, setRequestedPage] = useState(1)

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
      && servicio.nombre.toLocaleLowerCase('es').includes(normalizedSearch)
    ))
  }, [search, state.servicios, tipoFilter])

  const pageCount = Math.max(1, Math.ceil(filteredServices.length / SERVICIOS_PER_PAGE))
  const currentPage = Math.min(requestedPage, pageCount)
  const paginatedServices = useMemo(() => {
    const startIndex = (currentPage - 1) * SERVICIOS_PER_PAGE
    return filteredServices.slice(startIndex, startIndex + SERVICIOS_PER_PAGE)
  }, [currentPage, filteredServices])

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

  const clearFilters = useCallback(() => {
    setSearch('')
    setTipoFilter('')
    setRequestedPage(1)
  }, [])

  return {
    servicios: state.servicios,
    filteredServices,
    paginatedServices,
    currentPage,
    pageCount,
    serviciosPerPage: SERVICIOS_PER_PAGE,
    setCurrentPage: setRequestedPage,
    isLoading: state.isLoading,
    error: state.error,
    notification: state.notification,
    search,
    tipoFilter,
    setSearch: setSearchFilter,
    setTipoFilter: setTypeFilter,
    clearFilters,
    createServicio,
    updateServicio,
    deleteServicio,
    clearNotification: () => dispatch({ type: 'notificationChanged', payload: null }),
  }
}
