import React, { useState, useEffect } from 'react';
import { FiMenu, FiPhone, FiClock, FiBell } from 'react-icons/fi';

export const Header = ({ onMenuToggle, onSearch }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="header">
      <div className="header__left">
        <div className="mobile-menu-toggle" onClick={onMenuToggle}>
          <FiMenu />
        </div>
        <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>
          Library Management System
        </span>
      </div>
      
      <div className="header__right">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '16px', 
          fontSize: '0.9rem', 
          color: 'var(--text-muted)' 
        }}>
          <div>
            <FiPhone style={{ width: 16, height: 16, marginRight: 6 }} />
            +91 88244 95969
          </div>
          <div>
            <FiClock style={{ width: 16, height: 16, marginRight: 6 }} />
            {currentTime.toLocaleTimeString('en-IN', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
        
        <div className="header__notification has-notification">
          <FiBell />
          <span className="badge">5</span>
        </div>
        
        <div className="header__profile">
          <img 
            src="https://ui-avatars.com/api/?name=Admin&size=32&background=2563eb&color=fff" 
            alt="Admin" 
          />
          <span style={{ fontWeight: 500 }}>Admin</span>
        </div>
      </div>
    </header>
  );
};
