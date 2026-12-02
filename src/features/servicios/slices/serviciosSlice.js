export const initialServiciosState = {
  servicios: [],
  isLoading: true,
  error: null,
  notification: null,
}

export function serviciosReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, servicios: action.payload, isLoading: false, error: null }
    case 'loadFailed':
      return { ...state, isLoading: false, error: action.payload }
    case 'created':
      return { ...state, servicios: [action.payload, ...state.servicios] }
    case 'updated':
      return {
        ...state,
        servicios: state.servicios.map((servicio) => (
          servicio.id === action.payload.id ? action.payload : servicio
        )),
      }
    case 'deleted':
      return {
        ...state,
        servicios: state.servicios.filter((servicio) => servicio.id !== action.payload),
      }
    case 'notificationChanged':
      return { ...state, notification: action.payload }
    default:
      return state
  }
}
