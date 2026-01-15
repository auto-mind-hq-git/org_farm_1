import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data';
import { mockOrders, mockCustomers, mockInventory } from '../admin/data/mockData';

const DataContext = createContext();

export const useData = () => {
    return useContext(DataContext);
};

export const DataProvider = ({ children }) => {
    // Initialize state from localStorage or fallback to initial data
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem('farm_products');
        return savedProducts ? JSON.parse(savedProducts) : initialProducts;
    });

    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem('farm_orders');
        return savedOrders ? JSON.parse(savedOrders) : mockOrders;
    });

    const [customers, setCustomers] = useState(() => {
        const savedCustomers = localStorage.getItem('farm_customers');
        return savedCustomers ? JSON.parse(savedCustomers) : mockCustomers;
    });

    // Safe localStorage saving
    const saveToLocalStorage = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error saving to localStorage for key "${key}":`, error);
            if (error.name === 'QuotaExceededError') {
                alert('Storage limit exceeded! Image might be too large. Try a smaller image.');
            }
        }
    };

    // Save to localStorage whenever state changes
    useEffect(() => {
        saveToLocalStorage('farm_products', products);
    }, [products]);

    useEffect(() => {
        saveToLocalStorage('farm_orders', orders);
    }, [orders]);

    useEffect(() => {
        saveToLocalStorage('farm_customers', customers);
    }, [customers]);

    // Product Actions
    // Product Actions
    const addProduct = (newProduct) => {
        const productWithId = {
            ...newProduct,
            id: Date.now(),
            rating: 0,
            reviews: 0,
            price: Number(newProduct.price),
            stock: Number(newProduct.stock)
        };
        setProducts(prev => [productWithId, ...prev]);
    };

    const updateProduct = (updatedProduct) => {
        setProducts(prev => prev.map(p =>
            p.id === updatedProduct.id
                ? { ...updatedProduct, price: Number(updatedProduct.price), stock: Number(updatedProduct.stock) }
                : p
        ));
    };

    const deleteProduct = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const value = {
        products,
        orders,
        customers,
        addProduct,
        updateProduct,
        deleteProduct
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
