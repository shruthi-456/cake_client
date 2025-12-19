import { designs } from '../api';

export const fetchDesigns = async (setDesigns, onError) => {
  try {
    const response = await designs.getAll();
    setDesigns(response.data);
    return response.data;
  } catch (error) {
    onError('Failed to fetch designs');
    return [];
  }
};

export const addDesign = async (designData, onSuccess, onError) => {
  try {
    await designs.create(designData);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to add design');
    return { success: false };
  }
};

export const updateDesign = async (id, designData, onSuccess, onError) => {
  try {
    await designs.update(id, designData);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to update design');
    return { success: false };
  }
};

export const deleteDesign = async (id, onSuccess, onError) => {
  try {
    await designs.delete(id);
    onSuccess();
    return { success: true };
  } catch (error) {
    onError('Failed to delete design');
    return { success: false };
  }
};