import React from 'react';
import { Search, Mail, Phone, MapPin } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Customers = () => {
    const { customers } = useData();

    return (
        <div className="admin-page">
            <div className="page-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Customers</h1>
                <p style={{ color: '#666' }}>Manage your customer database</p>
            </div>

            <div className="table-container" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Contact</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Total Orders</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Total Spent</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Last Order</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(customers || []).map(customer => (
                            <tr key={customer.id} style={{ borderBottom: '1px solid #F5F5F5' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: '500' }}>{customer.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>ID: #{customer.id}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2px' }}><Mail size={14} color="#666" /> {customer.email}</div>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>{customer.orders}</td>
                                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold', color: '#2E7D32' }}>₹{customer.totalSpent}</td>
                                <td style={{ padding: '1rem', color: '#666' }}>{customer.lastOrder}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Customers;
