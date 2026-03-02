
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { users as mockUsers, admin as mockAdmin } from '../services/mockData';
import { useLoading } from './LoadingContext';

interface AuthContextType {
    currentUser: User | null;
    login: (email: string, pass: string) => Promise<boolean>;
    loginWithPhone: (phone: string) => Promise<boolean>;
    adminLogin: (user: string, pass: string) => Promise<boolean>;
    signup: (name: string, phone: string, email: string, pass: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (updatedUser: Partial<User>) => void;
    getAllUsers: () => User[];
    deleteUser: (userId: number) => void;
    toggleUserVipStatus: (userId: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    
    const [users, setUsers] = useState<User[]>(() => {
        const storedUsers = localStorage.getItem('users');
        return storedUsers ? JSON.parse(storedUsers) : mockUsers;
    });

    const { showLoading, hideLoading } = useLoading();

    React.useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    React.useEffect(() => {
        localStorage.removeItem('currentUser');
    }, []);

    const login = async (email: string, pass: string): Promise<boolean> => {
        showLoading();
        try {
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
            const user = users.find(u => u.email === email && u.password === pass);
            if (user) {
                setCurrentUser({ ...user, isAdmin: false });
                return true;
            }
            return false;
        } finally {
            hideLoading();
        }
    };

    const loginWithPhone = async (phone: string): Promise<boolean> => {
        showLoading();
        try {
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
            const user = users.find(u => u.phone === phone);
            if (user) {
                setCurrentUser({ ...user, isAdmin: false });
                return true;
            }
            return false;
        } finally {
            hideLoading();
        }
    };
    
    const adminLogin = async (user: string, pass: string): Promise<boolean> => {
        showLoading();
        try {
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
            if (user === mockAdmin.username && pass === mockAdmin.password) {
                const adminUser: User = { 
                    id: mockAdmin.id, 
                    name: 'Admin',
                    email: 'admin@stayraw.com',
                    phone: '0000000000',
                    created_at: new Date().toISOString(),
                    isAdmin: true,
                    isVip: true,
                };
                setCurrentUser(adminUser);
                return true;
            }
            return false;
        } finally {
            hideLoading();
        }
    };

    const signup = async (name: string, phone: string, email: string, pass: string): Promise<boolean> => {
        showLoading();
        try {
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
            if (users.some(u => u.email === email)) {
                return false; // User already exists
            }
            const newUser: User = {
                id: users.length + 1,
                name,
                phone,
                email,
                password: pass,
                created_at: new Date().toISOString(),
                isVip: true, // New users are now VIP by default to showcase VIP features
            };
            setUsers(prev => [...prev, newUser]);
            setCurrentUser({ ...newUser, isAdmin: false });
            return true;
        } finally {
            hideLoading();
        }
    };
    
    const updateProfile = (updatedUser: Partial<User>) => {
        setCurrentUser(prev => prev ? { ...prev, ...updatedUser } : null);
        setUsers(prev => prev.map(u => u.id === currentUser?.id ? { ...u, ...updatedUser } : u));
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const getAllUsers = () => users;

    const deleteUser = (userId: number) => {
        setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    };

    const toggleUserVipStatus = (userId: number) => {
        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === userId ? { ...user, isVip: !user.isVip } : user
            )
        );
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, loginWithPhone, adminLogin, signup, logout, updateProfile, getAllUsers, deleteUser, toggleUserVipStatus }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
