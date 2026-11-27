import { dashboardFilterOptions } from '../../dashboard/services/dashboardService';

export const clientStatuses = ['Activo', 'Inactivo'];

export const initialClients = dashboardFilterOptions.clients.map((name, index) => ({
  id: `CLI-${String(1001 + index).padStart(4, '0')}`,
  name,
  contact: '',
  email: '',
  phone: '',
  address: '',
  status: 'Activo',
  notes: '',
}));