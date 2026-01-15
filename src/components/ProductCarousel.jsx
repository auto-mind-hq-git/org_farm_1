import React, { useRef, useState } from 'react';
import { Star, ShoppingCart, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import './ProductCarousel.css';

const ProductCarousel = () => {
    const scrollRef = useRef(null);
    const { addToCart } = useCart();
    const { products } = useData();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showToast, setShowToast] = useState(false);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 350;
            if (direction === 'left') {
                current.scrollLeft -= scrollAmount;
            } else {
                current.scrollLeft += scrollAmount;
            }
        }
    };

    const handleAddToCart = (e, product) => {
        e.stopPropagation(); // Prevent opening modal if clicking add to cart
        addToCart(product);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    };

    return (
        <section className="product-section" id="shop">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Fresh from the Field</h2>
                    <p className="section-subtitle">Our most popular agricultural products</p>
                </div>

                <div className="carousel-container">
                    <button className="nav-arrow left" onClick={() => scroll('left')} aria-label="Scroll left">
                        <ChevronLeft size={24} />
                    </button>

                    <div className="product-track" ref={scrollRef}>
                        {products.map((product) => (
                            <div key={product.id} className="product-card" onClick={() => setSelectedProduct(product)}>
                                {/* Tag */}
                                {product.tag && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '12px',
                                        left: '12px',
                                        background: 'var(--color-accent)',
                                        color: 'black',
                                        padding: '4px 12px',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        fontWeight: '700',
                                        zIndex: 2
                                    }}>
                                        {product.tag}
                                    </div>
                                )}

                                <div className="product-image-container">
                                    <img src={product.image} alt={product.name} className="product-image" />
                                    <div className="product-overlay">
                                        <button
                                            className="quick-view-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedProduct(product);
                                            }}
                                        >
                                            Quick View
                                        </button>
                                    </div>
                                </div>

                                <div className="product-details">
                                    <div className="product-category">{product.category}</div>
                                    <h3 className="product-title">{product.name}</h3>
                                    <div className="rating">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                size={14}
                                                fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                                                strokeWidth={2}
                                            />
                                        ))}
                                        <span>({product.reviews})</span>
                                    </div>

                                    <div className="product-footer">
                                        <div className="price">${Number(product.price).toFixed(2)}</div>
                                        <button
                                            className="add-btn"
                                            aria-label="Add to cart"
                                            onClick={(e) => handleAddToCart(e, product)}
                                        >
                                            <ShoppingCart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="nav-arrow right" onClick={() => scroll('right')} aria-label="Scroll right">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            {/* Quick View Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setSelectedProduct(null)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
                        >
                            <button
                                className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white"
                                onClick={() => setSelectedProduct(null)}
                            >
                                <X size={24} />
                            </button>

                            <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100">
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="w-full md:w-1/2 p-8 flex flex-col">
                                <div className="mb-auto">
                                    <span className="text-primary font-bold text-sm tracking-uppercase mb-2 block">
                                        {selectedProduct.category}
                                    </span>
                                    <h2 className="text-3xl font-heading font-bold mb-4">{selectedProduct.name}</h2>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="flex text-accent">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={20}
                                                    fill={i < Math.floor(selectedProduct.rating) ? "currentColor" : "none"}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-gray-500 text-sm">{selectedProduct.reviews} reviews</span>
                                    </div>

                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        Experience premium quality with our {selectedProduct.name}.
                                        Perfect for professional farmers and home gardeners alike.
                                        Certified organic and sustainably sourced.
                                    </p>

                                    <div className="text-3xl font-bold text-primary-dark mb-8">
                                        ${Number(selectedProduct.price).toFixed(2)}
                                    </div>
                                </div>

                                <button
                                    className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                                    onClick={(e) => {
                                        handleAddToCart(e, selectedProduct);
                                        setSelectedProduct(null);
                                    }}
                                >
                                    <ShoppingCart size={20} />
                                    Add to Cart
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Toast Notification */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-8 right-8 bg-black text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
                    >
                        <ShoppingCart size={18} className="text-primary" />
                        <span>Added to cart!</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default ProductCarousel;
