import React from 'react';

const Dashboard = () => {
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Welcome to the Farm Store Admin Panel.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginTop: '20px' }}>
                <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h3>Total Revenue</h3>
                    <p style={{ fontSize: '24px', fontWeight: 'bold' }}>$12,345</p>
                </div>
                <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h3>Total Orders</h3>
                    <p style={{ fontSize: '24px', fontWeight: 'bold' }}>150</p>
                </div>
                <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h3>Pending Orders</h3>
                    <p style={{ fontSize: '24px', fontWeight: 'bold' }}>12</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
