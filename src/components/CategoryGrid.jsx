import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data';
import './CategoryGrid.css';

const CategoryGrid = () => {
    return (
        <section className="category-section" id="categories">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Our Essentials</h2>
                    <p className="section-subtitle">Everything you need for a bountiful harvest</p>
                </div>

                <div className="category-grid">
                    {categories.map((category) => (
                        <a href="#shop" key={category.id} className="category-card">
                            <img src={category.image} alt={category.name} className="category-bg" />
                            <div className="category-overlay">
                                <div className="category-icon">
                                    <category.icon size={48} strokeWidth={1.5} />
                                </div>
                                <h3 className="category-name">{category.name}</h3>
                                <p className="category-desc">{category.description}</p>
                                <div className="category-cta">
                                    Explore {category.name.split(' ')[1] || category.name} <ArrowRight size={18} />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;
