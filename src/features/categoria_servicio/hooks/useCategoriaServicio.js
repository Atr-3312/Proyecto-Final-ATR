import { useMemo, useState } from 'react'
import { getServicios, updateServicioRecord } from '../../servicios/services/serviciosService'
import {
  createCategoriaServicio,
  deleteCategoriaServicio,
  getCategoriasServicio,
  updateCategoriaServicio,
} from '../services/categoriaServicioService'

const PAGE_SIZES = [7, 10, 25]

const emptyForm = { nombre: '', descripcion: '', estado: 'Activo' }

export default function useCategoriaServicio() {
  const [categorias, setCategorias] = useState(getCategoriasServicio)
  const [servicios, setServicios] = useState(getServicios)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('Todos')
  const [requestedPage, setRequestedPage] = useState(1)
  const [pageSize, setPageSizeState] = useState(PAGE_SIZES[0])
  const [modalMode, setModalMode] = useState(null)
  const [selectedCategoria, setSelectedCategoria] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [notification, setNotification] = useState(null)

  const serviceCounts = useMemo(() => {
    const counts = new Map()
    servicios.forEach((servicio) => {
      counts.set(servicio.tipo, (counts.get(servicio.tipo) ?? 0) + 1)
    })
    return counts
  }, [servicios])

  const filteredCategorias = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('es')
    return categorias.filter((categoria) => (
      (!query || `${categoria.nombre} ${categoria.descripcion}`.toLocaleLowerCase('es').includes(query))
      && (filterStatus === 'Todos' || categoria.estado === filterStatus)
    ))
  }, [categorias, filterStatus, searchTerm])

  const pageCount = Math.max(1, Math.ceil(filteredCategorias.length / pageSize))
  const currentPage = Math.min(requestedPage, pageCount)
  const paginatedCategorias = filteredCategorias.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const setPageSize = (value) => {
    setPageSizeState(Number(value))
    setRequestedPage(1)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setFilterStatus('Todos')
    setRequestedPage(1)
  }

  const notify = (message, variant = 'success') => {
    setNotification({ id: Date.now(), message, variant })
  }
  const closeModal = () => {
    setModalMode(null)
    setSelectedCategoria(null)
  }
  const openCreate = () => {
    setFormData(emptyForm)
    setSelectedCategoria(null)
    setModalMode('create')
  }
  const openView = (categoria) => {
    setSelectedCategoria(categoria)
    setModalMode('view')
  }
  const openEdit = (categoria) => {
    setSelectedCategoria(categoria)
    setFormData({ nombre: categoria.nombre, descripcion: categoria.descripcion, estado: categoria.estado })
    setModalMode('edit')
  }
  const openDelete = (categoria) => {
    setSelectedCategoria(categoria)
    setModalMode('delete')
  }

  const saveCategoria = (event) => {
    event.preventDefault()
    try {
      if (modalMode === 'create') {
        const created = createCategoriaServicio(formData)
        setCategorias((current) => [created, ...current])
        setRequestedPage(1)
        notify(`Categoría "${created.nombre}" creada correctamente.`)
      } else if (modalMode === 'edit' && selectedCategoria) {
        const { updated, previousName } = updateCategoriaServicio(selectedCategoria.id, formData)
        setCategorias((current) => current.map((item) => (item.id === selectedCategoria.id ? updated : item)))

        if (previousName !== updated.nombre) {
          const renamedServices = servicios
            .filter((servicio) => servicio.tipo === previousName)
            .map((servicio) => updateServicioRecord(servicio.id, {
              ...servicio,
              tipo: updated.nombre,
              pasosProtocolo: (servicio.pasosProtocolo ?? []).join('\n'),
              herramientasRecomendadas: (servicio.herramientasRecomendadas ?? []).join('\n'),
            }))
          setServicios((current) => current.map((servicio) => (
            renamedServices.find((updatedService) => updatedService.id === servicio.id) ?? servicio
          )))
        }
        notify(`Cambios guardados para "${updated.nombre}".`)
      }
      closeModal()
    } catch (error) {
      notify(error instanceof Error ? error.message : 'No se pudo guardar la categoría.', 'error')
    }
  }

  const changeCategoriaStatus = (id, estado) => {
    try {
      const result = updateCategoriaServicio(id, { ...categorias.find((item) => item.id === id), estado })
      setCategorias((current) => current.map((item) => (item.id === id ? result.updated : item)))
      notify(`Estado actualizado a "${estado}".`)
    } catch (error) {
      notify(error instanceof Error ? error.message : 'No se pudo cambiar el estado.', 'error')
    }
  }

  const deleteCategoria = () => {
    if (!selectedCategoria) return
    const associatedCount = serviceCounts.get(selectedCategoria.nombre) ?? 0
    if (associatedCount > 0) {
      notify(`No puedes eliminar "${selectedCategoria.nombre}" porque tiene ${associatedCount} servicio(s) asociado(s).`, 'error')
      closeModal()
      return
    }
    try {
      deleteCategoriaServicio(selectedCategoria.id)
      setCategorias((current) => current.filter((item) => item.id !== selectedCategoria.id))
      notify(`Categoría "${selectedCategoria.nombre}" eliminada.`)
      closeModal()
    } catch (error) {
      notify(error instanceof Error ? error.message : 'No se pudo eliminar la categoría.', 'error')
    }
  }

  return {
    paginatedCategorias,
    filteredCategorias,
    currentPage,
    pageCount,
    pageSize,
    pageSizes: PAGE_SIZES,
    setPageSize,
    setCurrentPage: setRequestedPage,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    clearFilters,
    serviceCounts,
    modalMode,
    selectedCategoria,
    formData,
    setFormData,
    notification,
    clearNotification: () => setNotification(null),
    openCreate,
    openView,
    openEdit,
    openDelete,
    closeModal,
    saveCategoria,
    changeCategoriaStatus,
    deleteCategoria,
  }
}