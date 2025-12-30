import React, { useEffect } from 'react';

function Toast({ open, message, type = 'info', onClose, duration = 3000 }) {
    useEffect(() => {
        if (!open) return;
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [open, duration, onClose]);

    if (!open) return null;
    return (
        <div style={{ ...styles.toast, ...styles[type] }} role="alert">
            {message}
        </div>
    );
}

const styles = {
    toast: {
        position: 'fixed',
        top: 24,
        right: 24,
        minWidth: 220,
        padding: '14px 28px',
        borderRadius: 6,
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
        zIndex: 3000,
        boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
        transition: 'opacity 0.2s',
    },
    success: {
        background: '#198754',
    },
    error: {
        background: '#dc3545',
    },
    info: {
        background: '#0d6efd',
    },
};

export default Toast; 