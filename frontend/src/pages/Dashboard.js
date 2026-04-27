import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const API_URL = 'http://localhost:3000';

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [adminMessage, setAdminMessage] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchCart();
    fetchOrders();
    fetchRevenue();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API_URL}/cart`);
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const fetchRevenue = async () => {
    try {
      const res = await fetch(`${API_URL}/stats/revenue`);
      const data = await res.json();
      setRevenue(data);
    } catch (err) {
      console.error('Error fetching revenue:', err);
    }
  };

  const addToCart = async (productId) => {
    try {
      await fetch(`${API_URL}/cart/${productId}`, { method: 'POST' });
      fetchCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await fetch(`${API_URL}/cart/${productId}`, { method: 'DELETE' });
      fetchCart();
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  };

  const checkout = async () => {
    try {
      await fetch(`${API_URL}/orders`, { method: 'POST' });
      fetchCart();
      fetchOrders();
      fetchRevenue();
    } catch (err) {
      console.error('Error checking out:', err);
    }
  };

  const generateProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/generate`, { method: 'POST' });
      const data = await res.json();
      setAdminMessage(`Generated ${data.count} products`);
      fetchProducts();
      setTimeout(() => setAdminMessage(''), 3000);
    } catch (err) {
      setAdminMessage('Error generating products');
      setTimeout(() => setAdminMessage(''), 3000);
    }
  };

  const hardReset = async () => {
    try {
      await fetch(`${API_URL}/admin/reset`, { method: 'POST' });
      setAdminMessage('System reset complete');
      fetchProducts();
      fetchCart();
      fetchOrders();
      fetchRevenue();
      setTimeout(() => setAdminMessage(''), 3000);
    } catch (err) {
      setAdminMessage('Error resetting system');
      setTimeout(() => setAdminMessage(''), 3000);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0).toFixed(2);
  };

  const renderProducts = () => (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card glass">
          <img src={product.image} alt={product.title} />
          <div className="product-info">
            <h3>{product.title}</h3>
            <p className="author">{product.author}</p>
            <p className="price">${product.price.toFixed(2)}</p>
            <button className="add-btn btn-primary" onClick={() => addToCart(product.id)}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCart = () => (
    <div className="cart-items glass">
      {cart.length === 0 ? (
        <p className="no-data">Cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.product.id} className="cart-item">
              <div className="cart-item-info">
                <h3>{item.product.title}</h3>
                <p className="price">${item.product.price.toFixed(2)} x {item.quantity}</p>
              </div>
              <div className="cart-item-actions">
                <span className="quantity">Qty: {item.quantity}</span>
                <button className="remove-btn btn-danger" onClick={() => removeFromCart(item.product.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            Total: ${getCartTotal()}
          </div>
          <button className="checkout-btn btn-primary" onClick={checkout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );

  const renderOrders = () => (
    <div className="orders-list glass">
      {orders.length === 0 ? (
        <p className="no-data">No orders yet</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="order-item">
            <div className="order-header">
              <span className="order-id">Order #{order.id}</span>
              <span className="order-date">{new Date(order.createdAt).toLocaleString()}</span>
            </div>
            <div className="order-items-list">
              {order.items.map((item, idx) => (
                <div key={idx} className="order-item-detail">
                  <span>{item.product.title} x {item.quantity}</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              Total: ${order.total.toFixed(2)}
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderStats = () => (
    <div className="stats-container glass">
      <h2>Revenue Over Time</h2>
      {revenue.length === 0 ? (
        <p className="no-data">No revenue data yet. Create some orders!</p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={revenue}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#00c6ff" strokeWidth={3} dot={{ r: 6, fill: '#00c6ff' }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );

  const renderAdmin = () => (
    <div>
      <div className="admin-section glass">
        <h2>Admin Controls</h2>
        <div className="admin-buttons">
          <button className="admin-btn generate-btn btn-primary" onClick={generateProducts}>
            Generate Products
          </button>
          <button className="admin-btn reset-btn btn-danger" onClick={hardReset}>
            HARD RESET
          </button>
        </div>
        {adminMessage && (
          <div className={`admin-message ${adminMessage.includes('Error') ? 'error' : 'success'}`}>{adminMessage}</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      <header className="header glass" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0, marginTop: '-20px' }}>
        <h1>Bookstore Demo</h1>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="container">
        <div className="tabs glass">
          <button 
            className={`tab ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`tab ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            Cart ({cart.length})
          </button>
          <button 
            className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders ({orders.length})
          </button>
          <button 
            className={`tab ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            Stats
          </button>
          <button 
            className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveTab('admin')}
          >
            Admin
          </button>
        </div>

        {activeTab === 'products' && renderProducts()}
        {activeTab === 'cart' && renderCart()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'stats' && renderStats()}
        {activeTab === 'admin' && renderAdmin()}
      </div>
    </div>
  );
}

export default Dashboard;