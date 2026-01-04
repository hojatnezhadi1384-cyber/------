import { createContext, useContext, useState } from 'react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([
        { id: 1, message: 'خوش آمدید! سیستم آماده استفاده است.', type: 'info', read: false, time: 'همین الان' }
    ]);

    const addNotification = (message, type = 'info') => {
        const newNotif = {
            id: Date.now(),
            message,
            type,
            read: false,
            time: 'همین الان'
        };
        setNotifications(prev => [newNotif, ...prev]);

        // پخش صدای نوتیفیکیشن (اختیاری)
        // new Audio('/notification.mp3').play().catch(() => {});
    };

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const clearNotifications = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <NotificationContext.Provider value={{
            notifications,
            addNotification,
            markAsRead,
            markAllAsRead,
            clearNotifications,
            unreadCount
        }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within NotificationProvider');
    }
    return context;
}
