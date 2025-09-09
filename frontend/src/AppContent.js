import {useTranslation} from './utils/constants';
import React, { useState,useEffect} from 'react';
import {LoginPage} from './layout/LoginPage';
import {Dashboard} from './layout/Dashboard';
export const AppContent = () => {
    const [user, setUser] = useState(null);
    const { dir, language } = useTranslation();
    useEffect(() => { document.documentElement.dir = dir; document.documentElement.lang = language; }, [dir, language]);
    const handleLogin = (loggedInUser) => setUser(loggedInUser);
    const handleLogout = () => setUser(null);
    if (!user) return <LoginPage onLogin={handleLogin} />;
    return <Dashboard user={user} onLogout={handleLogout} />;
}
