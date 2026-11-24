export const appointmentStatuses = ['Pendiente', 'Confirmada', 'Completada', 'Cancelada'];

export const appointmentTypes = [
  'Mantenimiento preventivo',
  'Mantenimiento correctivo',
  'Instalación',
  'Inspección',
  'Garantía',
];

export const technicians = [
  'Carlos Mendoza',
  'Laura Pérez',
  'Andrés Rodríguez',
];

export const initialAppointments = [
  {
    id: 'appointment-1',
    title: 'Mantenimiento de enfriador',
    client: 'Industria Frío Norte',
    technician: 'Carlos Mendoza',
    date: '2026-11-18',
    time: '09:00',
    type: 'Mantenimiento preventivo',
    status: 'Confirmada',
    address: 'Zona Industrial, Nave 4',
    notes: 'Revisión de compresores y filtros.',
  },
  {
    id: 'appointment-2',
    title: 'Inspección por fuga',
    client: 'Supermercado Central',
    technician: 'Laura Pérez',
    date: '2026-11-18',
    time: '14:30',
    type: 'Inspección',
    status: 'Pendiente',
    address: 'Av. Principal, Local 12',
    notes: 'Llevar detector de fugas.',
  },
  {
    id: 'appointment-3',
    title: 'Instalación de cámara fría',
    client: 'Lácteos del Valle',
    technician: 'Andrés Rodríguez',
    date: '2026-11-20',
    time: '08:00',
    type: 'Instalación',
    status: 'Confirmada',
    address: 'Parque Industrial Sur',
    notes: 'Coordinar descarga antes de las 07:30.',
  },
];