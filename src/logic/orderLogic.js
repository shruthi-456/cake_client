import { orders } from '../api';

export const calculatePrice = (formData, designs, flavors) => {
  const sizeMultiplier = { small: 1, medium: 1.5, large: 2 };
  const selectedDesign = designs.find(d => d.name === formData.design);
  const selectedFlavor = flavors.find(f => f.name === formData.flavor);
  
  const basePrice = selectedDesign?.basePrice || 50;
  const flavorPrice = selectedFlavor?.additionalPrice || 0;
  return (basePrice + flavorPrice) * sizeMultiplier[formData.size];
};

export const submitOrder = async (orderData, onSuccess, onError) => {
  try {
    await orders.create(orderData);
    onSuccess('Order placed successfully!');
    return { success: true };
  } catch (error) {
    onError('Failed to place order');
    return { success: false };
  }
};

export const fetchUserOrders = async (setOrders, onError) => {
  try {
    const response = await orders.getAll();
    setOrders(response.data);
    return response.data;
  } catch (error) {
    onError('Failed to fetch orders');
    return [];
  }
};

export const updateOrder = async (id, orderData, onSuccess, onError) => {
  try {
    await orders.update(id, orderData);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to update order');
    return { success: false };
  }
};

export const deleteOrder = async (id, onSuccess, onError) => {
  try {
    await orders.delete(id);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to delete order');
    return { success: false };
  }
};