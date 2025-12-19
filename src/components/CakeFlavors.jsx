import React, { useState, useEffect } from 'react';
import { fetchFlavors, addFlavor, updateFlavor, deleteFlavor } from '../logic/flavorLogic';
import { formatPrice } from '../utils/helpers';
import '../styles/components.css';

const CakeFlavors = () => {
  const [cakeFlavors, setCakeFlavors] = useState([]);
  const [newFlavor, setNewFlavor] = useState({
    name: '',
    description: '',
    additionalPrice: ''
  });
  const [editingFlavor, setEditingFlavor] = useState(null);

  useEffect(() => {
    fetchFlavors(setCakeFlavors, console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingFlavor) {
      await updateFlavor(editingFlavor._id, newFlavor, () => {
        setNewFlavor({ name: '', description: '', additionalPrice: '' });
        setEditingFlavor(null);
        fetchFlavors(setCakeFlavors, console.error);
      }, console.error);
    } else {
      await addFlavor(newFlavor, () => {
        setNewFlavor({ name: '', description: '', additionalPrice: '' });
        fetchFlavors(setCakeFlavors, console.error);
      }, console.error);
    }
  };

  const handleEdit = (flavor) => {
    setEditingFlavor(flavor);
    setNewFlavor({
      name: flavor.name,
      description: flavor.description,
      additionalPrice: flavor.additionalPrice
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this flavor?')) {
      await deleteFlavor(id, () => {
        fetchFlavors(setCakeFlavors, console.error);
      }, console.error);
    }
  };

  const handleCancel = () => {
    setEditingFlavor(null);
    setNewFlavor({ name: '', description: '', additionalPrice: '' });
  };

  return (
    <div className="cake-flavors">
      <h2>Cake Flavors</h2>
      
      <div className="add-flavor">
        <h3>{editingFlavor ? 'Edit Flavor' : 'Add New Flavor'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Flavor Name"
            value={newFlavor.name}
            onChange={(e) => setNewFlavor({...newFlavor, name: e.target.value})}
            required
          />
          <textarea
            placeholder="Description"
            value={newFlavor.description}
            onChange={(e) => setNewFlavor({...newFlavor, description: e.target.value})}
          />
          <input
            type="number"
            placeholder="Additional Price"
            value={newFlavor.additionalPrice}
            onChange={(e) => setNewFlavor({...newFlavor, additionalPrice: e.target.value})}
            required
          />
          <div className="form-buttons">
            <button type="submit">{editingFlavor ? 'Update' : 'Add'} Flavor</button>
            {editingFlavor && <button type="button" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="flavors-list">
        {cakeFlavors.map(flavor => (
          <div key={flavor._id} className="flavor-card">
            <h4>{flavor.name}</h4>
            <p>{flavor.description}</p>
            <p>Additional Price: {formatPrice(flavor.additionalPrice)}</p>
            <div className="card-actions">
              <button onClick={() => handleEdit(flavor)} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(flavor._id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CakeFlavors;