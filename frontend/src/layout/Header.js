import React, { useState } from 'react';
import {useTranslation} from '../utils/constants';
import { Bell, LogOut, Globe, Users } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
export const Header = ({ onLogout, onTeamChatToggle }) => {
    const { t, language, setLanguage } = useTranslation();
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [langDropdownOpen, setLangDropdownOpen] = useState(false);

    return (
         <header className="bg-white shadow-sm h-16 flex items-center justify-end px-6">
            <div className="flex items-center gap-6"><div className="relative"><button onClick={() => setLangDropdownOpen(!langDropdownOpen)} 
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 flex items-center gap-2"><Globe size={20}/><span
             className='uppercase text-sm font-medium'>{language}</span></button>{langDropdownOpen && (<div className="absolute end-0 mt-2 w-28 bg-white 
                rounded-lg shadow-xl border z-10"><button onClick={() => { setLanguage('en'); setLangDropdownOpen(false); }} className="block
                 w-full text-start px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">English</button><button onClick={() => { setLanguage('ar'); setLangDropdownOpen(false); }} className="block w-full 
                 text-start px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">العربية</button><button onClick={() => { setLanguage('fr'); setLangDropdownOpen(false); }} className="block w-full 
                 text-start px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Français</button></div>)}</div><button onClick={onTeamChatToggle} className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
                    <Users size={20} /></button><div className="relative"><button onClick={() => setNotificationsOpen(!notificationsOpen)} className="p-2 rounded-full hover:bg-gray-100 text-gray-500"><Bell /><span className="absolute top-1 end-1 flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span></span></button>{notificationsOpen &&
                     (<div className="absolute end-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-10"><div className="p-3 font-semibold text-sm border-b">{t('notifications')}</div><div className="divide-y">{DATA_STORE.notifications.map(n => (<div key={n.id} className={`p-3 text-sm ${!n.read ? 'bg-blue-50' : ''}`}><p>{n.message}</p><p className="text-xs text-gray-400 mt-1">{n.time}</p></div>))}</div></div>)}</div><button onClick={onLogout} className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 text-gray-600"><LogOut size={18} /><span className="text-sm font-medium">{t('logout')}</span></button></div>
         </header>
    );
};
