import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { DataProvider } from './context/DataContext';
import Home from './pages/Home';
import MainLayout from './layout/MainLayout';
import AdminLayout from './admin/layout/AdminLayout';

import Dashboard from './admin/pages/Dashboard';
import Products from './admin/pages/Products';
import Orders from './admin/pages/Orders';
import Inventory from './admin/pages/Inventory';
import Customers from './admin/pages/Customers';
import Settings from './admin/pages/Settings';
import { Reports, Marketing, Content } from './admin/pages/Placeholders';

function App() {
  return (
    <CartProvider>
      <DataProvider>
        <Router>
          <Routes>
            {/* Public Routes with MainLayout */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
            </Route>

            {/* Admin Routes with AdminLayout */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="customers" element={<Customers />} />
              <Route path="reports" element={<Reports />} />
              <Route path="marketing" element={<Marketing />} />
              <Route path="content" element={<Content />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </CartProvider>
  );
}

export default App;
