import React, { createContext, useContext, useState, useCallback } from 'react';
import Toast from './Toast';

const GlobalToastContext = createContext();

export function GlobalToastProvider({ children }) {
    const [toast, setToast] = useState({ open: false, message: '', type: 'info' });

    const showToast = useCallback((message, type = 'info', duration = 3000) => {
        setToast({ open: true, message, type, duration });
    }, []);

    const handleClose = () => setToast((t) => ({ ...t, open: false }));

    return (
        <GlobalToastContext.Provider value={{ showToast }}>
            {children}
            <Toast
                open={toast.open}
                message={toast.message}
                type={toast.type}
                duration={toast.duration}
                onClose={handleClose}
            />
        </GlobalToastContext.Provider>
    );
}

export function useGlobalToast() {
    return useContext(GlobalToastContext);
} 