import React from 'react';
import { FiCheck, FiAlertCircle, FiX } from 'react-icons/fi';

export const ToastContainer = ({ toasts, onClose }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success': return <FiCheck />;
      case 'error': return <FiAlertCircle />;
      default: return <FiCheck />;
    }
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast ${toast.type}`}
          style={{ animation: 'slideInRight 0.3s ease' }}
        >
          <span style={{ width: 20, height: 20, flexShrink: 0 }}>
            {getIcon(toast.type)}
          </span>
          <span style={{ flex: 1 }}>{toast.message}</span>
          <button 
            onClick={() => onClose(toast.id)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              padding: '0 4px',
              color: 'inherit',
              opacity: 0.7
            }}
          >
            <FiX style={{ width: 16, height: 16 }} />
          </button>
        </div>
      ))}
    </div>
  );
};
