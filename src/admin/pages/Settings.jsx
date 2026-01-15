import React, { useState } from 'react';
import { Save } from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');

    return (
        <div className="admin-page">
            <div className="page-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Settings</h1>
            </div>

            <div className="settings-container" style={{ display: 'flex', gap: '2rem' }}>
                {/* Settings Sidebar */}
                <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {['General', 'Payment', 'Shipping', 'Tax', 'Notifications'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase())}
                            style={{
                                textAlign: 'left',
                                padding: '0.75rem 1rem',
                                backgroundColor: activeTab === tab.toLowerCase() ? 'white' : 'transparent',
                                fontWeight: activeTab === tab.toLowerCase() ? '600' : 'normal',
                                borderRadius: '4px',
                                border: 'none',
                                cursor: 'pointer',
                                color: activeTab === tab.toLowerCase() ? '#2E7D32' : '#666',
                                boxShadow: activeTab === tab.toLowerCase() ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Settings Content */}
                <div style={{ flex: 1, background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    {activeTab === 'general' && (
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>General Settings</h3>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Store Name</label>
                                <input type="text" defaultValue="Farm Store" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Support Email</label>
                                <input type="email" defaultValue="support@farmstore.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            </div>
                            <button className="btn-primary" style={{ backgroundColor: '#2E7D32', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '4px', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginTop: '1rem' }}>
                                <Save size={18} /> Save Changes
                            </button>
                        </div>
                    )}
                    {activeTab !== 'general' && (
                        <div style={{ textAlign: 'center', color: '#666', padding: '3rem' }}>
                            <p>Settings for {activeTab} coming in next update.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
