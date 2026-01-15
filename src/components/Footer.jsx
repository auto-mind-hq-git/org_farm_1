import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">

                <div className="footer-col">
                    <a href="/" className="footer-logo">
                        Farm<span>Store</span>
                    </a>
                    <p>
                        Cultivating trust since 1969. We provide premium agricultural products to help farmers and gardeners succeed.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Facebook size={18} /></a>
                        <a href="#" className="social-icon"><Instagram size={18} /></a>
                        <a href="#" className="social-icon"><Twitter size={18} /></a>
                        <a href="#" className="social-icon"><Linkedin size={18} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>Shop</h4>
                    <ul className="footer-links">
                        <li><a href="#shop">Hybrid Seeds</a></li>
                        <li><a href="#shop">Organic Fertilizers</a></li>
                        <li><a href="#shop">Garden Tools</a></li>
                        <li><a href="#shop">New Arrivals</a></li>
                        <li><a href="#shop">Bestsellers</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Support</h4>
                    <ul className="footer-links">
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Track Order</a></li>
                        <li><a href="#">Expert Advice</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Newsletter</h4>
                    <p>Subscribe for expert tips and exclusive offers.</p>
                    <form
                        className="newsletter-input-group"
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Thanks for subscribing to our newsletter!");
                            e.target.reset();
                        }}
                    >
                        <input type="email" placeholder="Your email address" className="newsletter-input" required />
                        <button type="submit" className="newsletter-btn">
                            <Send size={18} />
                        </button>
                    </form>
                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', opacity: 0.7 }}>
                        Join 27,000+ farmers in our community.
                    </p>
                </div>

            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 Farm Store | Established 1969. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
