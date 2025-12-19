export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const getStatusColor = (status) => {
  const colors = {
    pending: '#ffc107',
    confirmed: '#28a745',
    'in-progress': '#007bff',
    completed: '#6c757d'
  };
  return colors[status] || '#6c757d';
};