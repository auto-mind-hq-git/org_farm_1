import React from 'react';
import { Search, Filter, AlertTriangle } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Inventory = () => {
    const { products } = useData();

    return (
        <div className="admin-page">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Inventory</h1>
                    <p style={{ color: '#666' }}>Track stock levels and movements</p>
                </div>
                <div className="stats" style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ background: '#FFF3E0', color: '#EF6C00', padding: '0.5rem 1rem', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertTriangle size={18} />
                        <span>Low Stock Items: {products ? products.filter(p => p.stock < 20).length : 0}</span>
                    </div>
                </div>
            </div>

            <div className="table-container" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Product Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>SKU</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Current Stock</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Reorder Level</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(products || []).map(product => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #F5F5F5' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{product.name}</td>
                                <td style={{ padding: '1rem', color: '#666' }}>{product.sku || 'N/A'}</td>
                                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>{product.stock || 0}</td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>20</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        backgroundColor: (product.stock || 0) > 20 ? '#E8F5E9' : (product.stock || 0) > 0 ? '#FFF3E0' : '#FFEBEE',
                                        color: (product.stock || 0) > 20 ? '#2E7D32' : (product.stock || 0) > 0 ? '#EF6C00' : '#C62828'
                                    }}>
                                        {(product.stock || 0) > 20 ? 'In Stock' : (product.stock || 0) > 0 ? 'Low Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Inventory;
