export const CAKE_SIZES = {
  small: { label: 'Small', multiplier: 1 },
  medium: { label: 'Medium', multiplier: 1.5 },
  large: { label: 'Large', multiplier: 2 }
};

export const ORDER_STATUS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  'in-progress': 'In Progress',
  completed: 'Completed'
};

export const API_ENDPOINTS = {
  AUTH: '/api',
  ORDERS: '/api/orders',
  DESIGNS: '/api/designs',
  FLAVORS: '/api/flavors'
};