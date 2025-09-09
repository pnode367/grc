import React, {  } from 'react';
import { ChevronsLeft, ChevronsRight, FileText, Shield, Building, Boxes, FileStack, ClipboardList, TrendingUp, SlidersHorizontal, Share2, Target } from 'lucide-react';
import {useTranslation} from '../utils/constants';
export const Sidebar = ({ collapsed, setCollapsed, activePage, setActivePage, user }) => {
    const { t } = useTranslation();
    const navItems = [
        { id: 'dashboard', label: t('dashboard'), icon: TrendingUp }, 
        { id: 'auditing', label: t('internalAuditing'), icon: ClipboardList }, 
        { id: 'risk', label: t('riskManagement'), icon: SlidersHorizontal }, 
        { id: 'capa', label: t('correctiveActions'), icon: Target }, 
        { id: 'iso', label: t('isoStandards'), icon: Shield }, 
        { id: 'supplier', label: t('supplierManagement'), icon: Building }, 
        { id: 'esg', label: t('esg'), icon: Boxes }, 
        { id: 'policies', label: t('policiesHub'), icon: FileStack }, 
        { id: 'reports', label: t('reports'), icon: FileText }, 
        { id: 'integrations', label: t('integrationsHub'), icon: Share2 },
    ];
    return (<div className={`bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 ease-in-out ${collapsed ? 'w-20' : 'w-64'}`}><div className="flex items-center justify-between p-4 border-b border-slate-800 h-16">{!collapsed && <h1 className="text-xl font-bold text-white">UniGRC</h1>}<button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-md hover:bg-slate-700">{collapsed ? <ChevronsRight /> : <ChevronsLeft />}</button></div><nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">{navItems.map(item => (<a key={item.id} href="#" onClick={() => setActivePage(item.id)} className={`flex items-center p-2 rounded-md text-sm font-medium transition-colors ${activePage === item.id ? 'bg-indigo-600 text-white' : 'hover:bg-slate-700 hover:text-white'} ${collapsed ? 'justify-center' : ''}`}><item.icon size={20} />{!collapsed && <span className="ms-3">{item.label}</span>}</a>))}</nav><div className="p-2 border-t border-slate-800"><a href="#" onClick={() => setActivePage('profile')} className={`flex items-center p-2 rounded-md text-sm font-medium hover:bg-slate-700 ${collapsed ? 'justify-center' : ''}`}><img src={user.avatar} alt="User Avatar" className="w-8 h-8 rounded-full" />{!collapsed && <div className="ms-3"><p className="font-semibold text-white">{user.name}</p><p className="text-xs">{t(user.role.toLowerCase().replace(' ',''))}</p></div>}</a></div></div>);
};
