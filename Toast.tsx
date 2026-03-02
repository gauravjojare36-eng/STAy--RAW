import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error' | 'info';
    onClose: () => void;
    duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose, duration = 5000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
    };

    return (
        <div className={`fixed top-4 right-4 z-50 flex items-center w-full max-w-xs p-4 text-white rounded-lg shadow-lg ${bgColors[type]} transition-all duration-300 transform translate-y-0 opacity-100`}>
            <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 bg-white bg-opacity-20 rounded-lg">
                {type === 'success' && <i className="fas fa-check"></i>}
                {type === 'error' && <i className="fas fa-exclamation-circle"></i>}
                {type === 'info' && <i className="fas fa-info-circle"></i>}
            </div>
            <div className="ml-3 text-sm font-normal">{message}</div>
            <button type="button" onClick={onClose} className="ml-auto -mx-1.5 -my-1.5 bg-transparent text-white hover:text-gray-200 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 inline-flex h-8 w-8 items-center justify-center">
                <span className="sr-only">Close</span>
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};

export default Toast;
