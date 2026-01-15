export const mockProducts = [
    { id: 1, name: 'Premium Hybrid Tomato Seeds', sku: 'SKU-001', stock: 150, price: 450, category: 'Vegetable Seeds', status: 'In Stock' },
    { id: 2, name: 'Organic Fertilizer 5kg', sku: 'SKU-002', stock: 10, price: 1200, category: 'Fertilizers', status: 'Low Stock' },
    { id: 3, name: 'Heavy Duty Garden Trowel', sku: 'SKU-003', stock: 0, price: 350, category: 'Tools', status: 'Out of Stock' },
    { id: 4, name: 'Marigold Flower Seeds', sku: 'SKU-004', stock: 300, price: 80, category: 'Flower Seeds', status: 'In Stock' },
    { id: 5, name: 'Neem Oil Spray', sku: 'SKU-005', stock: 45, price: 250, category: 'Pest Control', status: 'In Stock' },
];

export const mockOrders = [
    { id: 'ORD-1001', customer: 'John Doe', date: '2023-10-25', total: 1550, status: 'Pending', items: 3 },
    { id: 'ORD-1002', customer: 'Jane Smith', date: '2023-10-24', total: 450, status: 'Completed', items: 1 },
    { id: 'ORD-1003', customer: 'Bob Johnson', date: '2023-10-24', total: 2200, status: 'Processing', items: 5 },
    { id: 'ORD-1004', customer: 'Alice Brown', date: '2023-10-23', total: 80, status: 'Cancelled', items: 1 },
];

export const mockCustomers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', orders: 5, totalSpent: 7500, lastOrder: '2023-10-25' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 2, totalSpent: 900, lastOrder: '2023-10-24' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', orders: 12, totalSpent: 15000, lastOrder: '2023-10-24' },
];

export const mockInventory = [
    { id: 1, product: 'Premium Hybrid Tomato Seeds', sku: 'SKU-001', current: 150, reserved: 5, available: 145, reorderLevel: 20 },
    { id: 2, product: 'Organic Fertilizer 5kg', sku: 'SKU-002', current: 10, reserved: 2, available: 8, reorderLevel: 15 },
];
