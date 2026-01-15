import React from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import CategoryGrid from '../components/CategoryGrid';
import ProductCarousel from '../components/ProductCarousel';

const Home = () => {
    return (
        <>
            <Hero />
            <TrustBar />
            <CategoryGrid />
            <ProductCarousel />
        </>
    );
};

export default Home;
