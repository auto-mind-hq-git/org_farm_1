import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, cartTotal } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'black',
                            zIndex: 999
                        }}
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween' }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '100%',
                            maxWidth: '400px',
                            height: '100%',
                            background: 'white',
                            zIndex: 1000,
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-5px 0 15px rgba(0,0,0,0.1)'
                        }}
                    >
                        {/* Header */}
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ShoppingBag size={20} /> Your Cart
                            </h2>
                            <button onClick={toggleCart} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                            {cartItems.length === 0 ? (
                                <div style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
                                    <ShoppingBag size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
                                    <p>Your cart is empty</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {cartItems.map((item) => (
                                        <div key={item.id} style={{ display: 'flex', gap: '1rem' }}>
                                            <div style={{ width: '80px', height: '80px', background: '#f5f5f5', borderRadius: '8px', overflow: 'hidden' }}>
                                                {/* Placeholder image if not present */}
                                                <img
                                                    src={item.image || 'https://placehold.co/80x80'}
                                                    alt={item.name}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <h4 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.25rem' }}>{item.name}</h4>
                                                <p style={{ color: '#2E7D32', fontWeight: '600' }}>₹{item.price}</p>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #eee', borderRadius: '4px', padding: '2px 5px' }}>
                                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}><Minus size={14} /></button>
                                                        <span style={{ fontSize: '0.85rem' }}>{item.quantity}</span>
                                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}><Plus size={14} /></button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        style={{ color: '#EF5350', fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div style={{ padding: '1.5rem', borderTop: '1px solid #eee', background: '#FAFAFA' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: '600' }}>
                                <span>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <button style={{ width: '100%', padding: '1rem', background: '#2E7D32', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
