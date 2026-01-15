import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-background">
                <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"
                    alt="Lush green fields"
                    className="hero-image"
                />
            </div>
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <motion.div
                    className="glass-container"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="hero-h1"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Cultivating Excellence Since 1969
                    </motion.h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        Premium Hybrid Seeds • Professional Fertilizers • Quality Garden Tools
                    </motion.p>

                    <motion.div
                        className="cta-group"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                    >
                        <a href="#shop" className="btn-primary">Shop Our Collection</a>
                        <a href="#reviews" className="btn-secondary">View Field Reviews</a>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className="trust-badge"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
            >
                <CheckCircle color="var(--color-primary)" size={32} />
                <div>
                    <div className="trust-text">27.1K+ Happy Farmers</div>
                    <div className="trust-sub">Trust Farm Store</div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
