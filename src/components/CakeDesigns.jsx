import React, { useState, useEffect } from 'react';
import { fetchDesigns, addDesign, updateDesign, deleteDesign } from '../logic/designLogic';
import { formatPrice } from '../utils/helpers';
import '../styles/components.css';

const CakeDesigns = () => {
  const [cakeDesigns, setCakeDesigns] = useState([]);
  const [newDesign, setNewDesign] = useState({
    name: '',
    category: '',
    image: '',
    basePrice: ''
  });
  const [editingDesign, setEditingDesign] = useState(null);

  useEffect(() => {
    fetchDesigns(setCakeDesigns, console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingDesign) {
      await updateDesign(editingDesign._id, newDesign, () => {
        setNewDesign({ name: '', category: '', image: '', basePrice: '' });
        setEditingDesign(null);
        fetchDesigns(setCakeDesigns, console.error);
      }, console.error);
    } else {
      await addDesign(newDesign, () => {
        setNewDesign({ name: '', category: '', image: '', basePrice: '' });
        fetchDesigns(setCakeDesigns, console.error);
      }, console.error);
    }
  };

  const handleEdit = (design) => {
    setEditingDesign(design);
    setNewDesign({
      name: design.name,
      category: design.category,
      image: design.image,
      basePrice: design.basePrice
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this design?')) {
      await deleteDesign(id, () => {
        fetchDesigns(setCakeDesigns, console.error);
      }, console.error);
    }
  };

  const handleCancel = () => {
    setEditingDesign(null);
    setNewDesign({ name: '', category: '', image: '', basePrice: '' });
  };

  return (
    <div className="cake-designs">
      <h2>Cake Designs</h2>
      
      <div className="add-design">
        <h3>{editingDesign ? 'Edit Design' : 'Add New Design'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Design Name"
            value={newDesign.name}
            onChange={(e) => setNewDesign({...newDesign, name: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={newDesign.category}
            onChange={(e) => setNewDesign({...newDesign, category: e.target.value})}
            required
          />
          <input
            type="url"
            placeholder="Image URL"
            value={newDesign.image}
            onChange={(e) => setNewDesign({...newDesign, image: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Base Price"
            value={newDesign.basePrice}
            onChange={(e) => setNewDesign({...newDesign, basePrice: e.target.value})}
            required
          />
          <div className="form-buttons">
            <button type="submit">{editingDesign ? 'Update' : 'Add'} Design</button>
            {editingDesign && <button type="button" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="designs-grid">
        {cakeDesigns.map(design => (
          <div key={design._id} className="design-card">
            <img src={design.image} alt={design.name} />
            <div className="card-content">
              <h4>{design.name}</h4>
              <p>Category: {design.category}</p>
              <p>Base Price: {formatPrice(design.basePrice)}</p>
              <div className="card-actions">
                <button onClick={() => handleEdit(design)} className="edit-btn">Edit</button>
                <button onClick={() => handleDelete(design._id)} className="delete-btn">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CakeDesigns;