import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { quantity, toggleCart } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="navbar-container">
                    <a href="/" className="logo">
                        Farm<span>Store</span>
                    </a>

                    <div className="nav-links">
                        {['Home', 'Shop', 'About Us', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="nav-link"
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="nav-icons">
                        <button className="icon-btn" aria-label="Search" onClick={() => alert('Search functionality coming soon!')}>
                            <Search size={22} />
                        </button>
                        <button className="icon-btn" aria-label="Account" onClick={() => window.location.href = '/admin'}>
                            <User size={22} />
                        </button>
                        <button className="icon-btn cart-btn" aria-label="Cart" onClick={toggleCart}>
                            <ShoppingCart size={22} />
                            {quantity > 0 && <span className="badge">{quantity}</span>}
                        </button>
                    </div>

                    <button
                        className="mobile-toggle icon-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "tween" }}
                        className="mobile-menu"
                    >
                        {['Home', 'Shop', 'About Us', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="mobile-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
