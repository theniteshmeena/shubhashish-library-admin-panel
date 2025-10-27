import React from 'react';
import { 
  FiHome, 
  FiGrid, 
  FiUsers, 
  FiUserPlus,
  FiDollarSign,
  FiCalendar,
  FiBarChart2,
  FiSettings,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';

export const Sidebar = ({ collapsed, onToggle, currentView, setView }) => {
  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: <FiHome /> },
    { key: 'seatmanagement', label: 'Seat Management', icon: <FiGrid /> },
    { key: 'students', label: 'Students', icon: <FiUsers /> },
    { key: 'admissions', label: 'Admissions', icon: <FiUserPlus /> },
    { key: 'payments', label: 'Payments', icon: <FiDollarSign /> },
    { key: 'subscriptions', label: 'Subscriptions', icon: <FiCalendar /> },
    { key: 'reports', label: 'Reports', icon: <FiBarChart2 /> },
    { key: 'settings', label: 'Settings', icon: <FiSettings /> }
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className={`sidebar__brand ${collapsed ? '' : ''}`}>
        {collapsed ? 'SL' : 'Shubhashish Library'}
        {!collapsed && <span>With You In Every Step Of Success</span>}
      </div>
      
      <nav className="sidebar__nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.key}>
              <a
                href="#"
                className={item.key === currentView ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  setView(item.key);
                }}
              >
                <span style={{ width: 20, height: 20 }}>{item.icon}</span>
                {!collapsed && item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar__toggle" onClick={onToggle}>
        {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        {!collapsed && ' Collapse'}
      </div>
    </aside>
  );
};
