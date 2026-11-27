import { demoServices } from '../../dashboard/services/dashboardService';

export const paymentMethods = ['Transferencia', 'Efectivo', 'Tarjeta', 'Crédito'];
export const saleStatuses = ['Pagada', 'Pendiente', 'Anulada'];

export const initialSales = demoServices
  .filter((service) => service.status === 'Concluido')
  .slice(0, 18)
  .map((service, index) => ({
    id: `VTA-${String(1001 + index).padStart(4, '0')}`,
    date: service.date,
    client: service.client,
    service: service.serviceType,
    technician: service.technician,
    description: `${service.serviceType} para ${service.client}`,
    quantity: 1,
    unitPrice: service.billingAmount,
    cost: service.costAmount,
    status: index % 7 === 0 ? 'Pendiente' : 'Pagada',
    paymentMethod: paymentMethods[index % paymentMethods.length],
    notes: '',
  }));