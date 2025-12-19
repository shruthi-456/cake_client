import { flavors } from '../api';

export const fetchFlavors = async (setFlavors, onError) => {
  try {
    const response = await flavors.getAll();
    setFlavors(response.data);
    return response.data;
  } catch (error) {
    onError('Failed to fetch flavors');
    return [];
  }
};

export const addFlavor = async (flavorData, onSuccess, onError) => {
  try {
    await flavors.create(flavorData);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to add flavor');
    return { success: false };
  }
};

export const updateFlavor = async (id, flavorData, onSuccess, onError) => {
  try {
    await flavors.update(id, flavorData);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to update flavor');
    return { success: false };
  }
};

export const deleteFlavor = async (id, onSuccess, onError) => {
  try {
    await flavors.delete(id);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to delete flavor');
    return { success: false };
  }
};