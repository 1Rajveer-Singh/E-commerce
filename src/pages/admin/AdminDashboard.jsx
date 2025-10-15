import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/admin/AdminLayout';
import DashboardOverview from './DashboardOverview';
import ProductsAdmin from './ProductsAdmin';
import OrdersAdmin from './OrdersAdmin';
import CustomersAdmin from './CustomersAdmin';
import ReportsAdmin from './ReportsAdmin';
import SettingsAdmin from './SettingsAdmin';

const AdminDashboard = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Elecxo</title>
      </Helmet>
      
      <AdminLayout>
        <Routes>
          <Route index element={<DashboardOverview />} />
          <Route path="products/*" element={<ProductsAdmin />} />
          <Route path="orders/*" element={<OrdersAdmin />} />
          <Route path="customers/*" element={<CustomersAdmin />} />
          <Route path="reports/*" element={<ReportsAdmin />} />
          <Route path="settings/*" element={<SettingsAdmin />} />
        </Routes>
      </AdminLayout>
    </>
  );
};

export default AdminDashboard;