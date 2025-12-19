import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchUserOrders } from '../logic/orderLogic';
import { formatPrice, formatDate } from '../utils/helpers';
import '../styles/components.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [userOrders, setUserOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      try {
        await fetchUserOrders(setUserOrders, setError);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>
      
      {error && <div className="error">{error}</div>}
      
      <div className="dashboard-content">
        <div className="stats">
          <div className="stat-card">
            <h3>Total Orders</h3>
            <p>{userOrders.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <p>{userOrders.filter(order => order.status === 'pending').length}</p>
          </div>
        </div>

        <div className="recent-orders">
          <h2>Recent Orders</h2>
          {userOrders.length === 0 ? (
            <p>No orders yet. Start designing your cake!</p>
          ) : (
            <div className="orders-list">
              {userOrders.slice(0, 5).map(order => (
                <div key={order._id} className="order-item">
                  <h4>{order.cakeType}</h4>
                  <p>Flavor: {order.flavor}</p>
                  <p>Status: <span className={`status ${order.status}`}>{order.status}</span></p>
                  <p>Price: ${order.price}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;