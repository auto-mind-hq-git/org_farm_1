import React, { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import ProductForm from '../components/ProductForm';

const Products = () => {
    const { products, addProduct, deleteProduct, updateProduct } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const filteredProducts = (products || []).filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSaveProduct = (productData) => {
        if (editingProduct) {
            updateProduct({ ...editingProduct, ...productData });
        } else {
            addProduct(productData);
        }
        setIsFormOpen(false);
        setEditingProduct(null);
    };

    const handleEditClick = (product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleAddNewClick = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    return (
        <div className="admin-page">
            {isFormOpen && (
                <ProductForm
                    onClose={() => setIsFormOpen(false)}
                    onSave={handleSaveProduct}
                    initialData={editingProduct}
                />
            )}

            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Products</h1>
                    <p style={{ color: '#666' }}>Manage your product catalog</p>
                </div>
                <button
                    onClick={handleAddNewClick}
                    className="btn-primary"
                    style={{ backgroundColor: '#2E7D32', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                >
                    <Plus size={18} /> Add New Product
                </button>
            </div>

            <div className="table-controls" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', background: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <div className="search-wrapper" style={{ position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9E9E9E' }} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        style={{ padding: '0.5rem 1rem 0.5rem 2.5rem', border: '1px solid #E0E0E0', borderRadius: '4px', width: '300px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filters">
                    <button style={{ background: 'white', border: '1px solid #E0E0E0', padding: '0.5rem 1rem', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            <div className="table-container" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', width: '50px' }}><input type="checkbox" /></th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Product Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>SKU</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Price</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Stock</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #F5F5F5' }}>
                                <td style={{ padding: '1rem' }}><input type="checkbox" /></td>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        {product.image && <img src={product.image} alt="" style={{ width: '32px', height: '32px', borderRadius: '4px', objectFit: 'cover' }} />}
                                        {product.name}
                                    </div>
                                </td>
                                <td style={{ padding: '1rem', color: '#666', fontSize: '0.9rem' }}>{product.sku}</td>
                                <td style={{ padding: '1rem' }}><span style={{ background: '#E8F5E9', color: '#2E7D32', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>{product.category}</span></td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>₹{product.price}</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>{product.stock}</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        backgroundColor: product.status === 'In Stock' ? '#E8F5E9' : product.status === 'Low Stock' ? '#FFF3E0' : '#FFEBEE',
                                        color: product.status === 'In Stock' ? '#2E7D32' : product.status === 'Low Stock' ? '#EF6C00' : '#C62828'
                                    }}>
                                        {product.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => handleEditClick(product)}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => deleteProduct(product.id)}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF5350' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;
