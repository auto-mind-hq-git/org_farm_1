import React from 'react';
import './TrustBar.css';

const TrustBar = () => {
    const items = [
        "Established 1969 - 55+ Years of Excellence",
        "International Shipping Available",
        "Millions of Satisfied Customers",
        "Certified Quality Seeds & Products",
        "Expert Agricultural Support"
    ];

    return (
        <div className="trust-bar">
            <div className="trust-content">
                {/* Render twice for seamless loop */}
                {items.map((item, index) => (
                    <div key={`a-${index}`} className="trust-item">
                        <span>✓</span> {item}
                    </div>
                ))}
                {items.map((item, index) => (
                    <div key={`b-${index}`} className="trust-item">
                        <span>✓</span> {item}
                    </div>
                ))}
                {items.map((item, index) => (
                    <div key={`c-${index}`} className="trust-item">
                        <span>✓</span> {item}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrustBar;
