import React, { useState, useEffect } from 'react';
import { fetchDesigns } from '../logic/designLogic';
import { fetchFlavors } from '../logic/flavorLogic';
import { calculatePrice, submitOrder } from '../logic/orderLogic';
import { formatPrice } from '../utils/helpers';
import '../styles/components.css';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    cakeType: '',
    flavor: '',
    size: 'small',
    design: '',
    message: '',
    deliveryDate: '',
    price: 0
  });
  const [cakeDesigns, setCakeDesigns] = useState([]);
  const [cakeFlavors, setCakeFlavors] = useState([]);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchDesigns(setCakeDesigns, console.error);
    fetchFlavors(setCakeFlavors, console.error);
  }, []);

  useEffect(() => {
    const price = calculatePrice(formData, cakeDesigns, cakeFlavors);
    setFormData(prev => ({ ...prev, price }));
  }, [formData.design, formData.flavor, formData.size, cakeDesigns, cakeFlavors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitOrder(formData, setSuccess, console.error);
    if (result.success) {
      setFormData({
        cakeType: '',
        flavor: '',
        size: 'small',
        design: '',
        message: '',
        deliveryDate: '',
        price: 0
      });
    }
  };

  return (
    <div className="order-form">
      <h2>Place Your Order</h2>
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Cake Type"
          value={formData.cakeType}
          onChange={(e) => setFormData({...formData, cakeType: e.target.value})}
          required
        />
        
        <select
          value={formData.flavor}
          onChange={(e) => setFormData({...formData, flavor: e.target.value})}
          required
        >
          <option value="">Select Flavor</option>
          {cakeFlavors.map(flavor => (
            <option key={flavor._id} value={flavor.name}>{flavor.name}</option>
          ))}
        </select>

        <select
          value={formData.size}
          onChange={(e) => setFormData({...formData, size: e.target.value})}
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>

        <select
          value={formData.design}
          onChange={(e) => setFormData({...formData, design: e.target.value})}
          required
        >
          <option value="">Select Design</option>
          {cakeDesigns.map(design => (
            <option key={design._id} value={design.name}>{design.name}</option>
          ))}
        </select>

        <textarea
          placeholder="Special Message (Optional)"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        />

        <input
          type="date"
          value={formData.deliveryDate}
          onChange={(e) => setFormData({...formData, deliveryDate: e.target.value})}
          required
        />

        <div className="price-display">
          <strong>Total Price: {formatPrice(formData.price)}</strong>
        </div>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default OrderForm;