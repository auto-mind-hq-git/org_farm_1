import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ClipboardList,
    ShoppingCart,
    Users,
    BarChart2,
    Megaphone,
    Globe,
    Settings,
    LogOut,
    HelpCircle
} from 'lucide-react';

const AdminSidebar = ({ isCollapsed, toggleSidebar }) => {
    const navigate = useNavigate();
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
        { icon: Package, label: 'Products', path: '/admin/products' },
        { icon: ClipboardList, label: 'Inventory', path: '/admin/inventory' },
        { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
        { icon: Users, label: 'Customers', path: '/admin/customers' },
        { icon: BarChart2, label: 'Sales & Reports', path: '/admin/reports' },
        { icon: Megaphone, label: 'Marketing', path: '/admin/marketing' },
        { icon: Globe, label: 'Content', path: '/admin/content' },
        { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ];

    return (
        <aside className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                {!isCollapsed && <h3>Farm Store Admin</h3>}
                {isCollapsed && <h3>FS</h3>}
            </div>

            <ul className="sidebar-menu">
                {menuItems.map((item, index) => (
                    <li key={index}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                            end={item.path === '/admin'}
                        >
                            <item.icon className="sidebar-icon" size={20} />
                            {!isCollapsed && <span>{item.label}</span>}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <div className="sidebar-footer">
                <div className="sidebar-item">
                    <HelpCircle className="sidebar-icon" size={20} />
                    {!isCollapsed && <span>Help</span>}
                </div>
                <div className="sidebar-item" onClick={() => navigate('/')}>
                    <LogOut className="sidebar-icon" size={20} />
                    {!isCollapsed && <span>Logout</span>}
                </div>
            </div>
        </aside>
    );
};

export default AdminSidebar;
