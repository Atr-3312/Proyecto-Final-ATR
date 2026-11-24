export const initialGarantiasState = {
  reclamaciones: [],
  isLoading: true,
  error: null,
  notification: null,
}

export function garantiasReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, reclamaciones: action.payload, isLoading: false, error: null }
    case 'loadFailed':
      return { ...state, isLoading: false, error: action.payload }
    case 'created':
      return { ...state, reclamaciones: [action.payload, ...state.reclamaciones] }
    case 'updated':
      return {
        ...state,
        reclamaciones: state.reclamaciones.map((reclamacion) => (
          reclamacion.id === action.payload.id ? action.payload : reclamacion
        )),
      }
    case 'deleted':
      return {
        ...state,
        reclamaciones: state.reclamaciones.filter((reclamacion) => reclamacion.id !== action.payload),
      }
    case 'notificationChanged':
      return { ...state, notification: action.payload }
    default:
      return state
  }
}