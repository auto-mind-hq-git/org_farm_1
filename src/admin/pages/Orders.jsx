import React from 'react';
import { Search, Eye, MoreHorizontal } from 'lucide-react';
import { mockOrders } from '../data/mockData';

const Orders = () => {
    return (
        <div className="admin-page">
            <div className="page-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Orders</h1>
            </div>

            <div className="table-container" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Order ID</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Total</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockOrders.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid #F5F5F5' }}>
                                <td style={{ padding: '1rem', fontWeight: '500', color: '#2E7D32' }}>#{order.id}</td>
                                <td style={{ padding: '1rem' }}>{order.customer}</td>
                                <td style={{ padding: '1rem', color: '#666' }}>{order.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        backgroundColor: order.status === 'Completed' ? '#E8F5E9' : order.status === 'Pending' ? '#FFF8E1' : '#F5F5F5',
                                        color: order.status === 'Completed' ? '#2E7D32' : order.status === 'Pending' ? '#F57F17' : '#666'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>₹{order.total}</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}><Eye size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
