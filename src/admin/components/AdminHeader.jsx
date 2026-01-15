import React from 'react';
import { Menu, Search, Bell, Plus, Settings } from 'lucide-react';

const AdminHeader = ({ toggleSidebar }) => {
    return (
        <header className="admin-header">
            <div className="header-left">
                <button onClick={toggleSidebar} className="header-icon-btn">
                    <Menu size={24} />
                </button>
                <div className="search-bar">
                    <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9E9E9E' }} />
                    <input type="text" placeholder="Search..." className="search-input" />
                </div>
            </div>

            <div className="header-right">
                <button className="header-icon-btn">
                    <Plus size={24} />
                </button>
                <button className="header-icon-btn">
                    <Bell size={24} />
                    <span className="badge">3</span>
                </button>
                <button className="header-icon-btn">
                    <Settings size={24} />
                </button>
                <div className="profile-avatar">
                    <img
                        src="https://ui-avatars.com/api/?name=Admin+User&background=2E7D32&color=fff"
                        alt="Profile"
                        style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                    />
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
