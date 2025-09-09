import React, { useState} from 'react';
import {DashboardHomePage } from '../pages/DashboardHomePage';
import {RiskManagementPage } from '../pages/RiskManagementPage';
import {InternalAuditingPage } from '../pages/InternalAuditingPage';
import {SupplierManagementPage} from '../pages/SupplierManagementPage';
import {IsoStandardsPage} from '../pages/IsoStandardsPage';
import {EsgPage} from '../pages/EsgPage';
import {PoliciesHubPage} from '../pages/PoliciesHubPage';
import {IntegrationsPage} from '../pages/IntegrationsPage';
import {ReportsPage} from '../pages/ReportsPage';
import {CorrectiveActionsPage} from '../pages/CorrectiveActionsPage';
import {UserProfilePage} from '../pages/UserProfilePage';
import {Sidebar} from './Sidebar';
import {Header} from './Header';
import {TeamChat} from './TeamChat';
import {AiChatbot} from './AiChatbot';
import {useTranslation} from '../utils/constants';
export const Dashboard = ({ user, onLogout }) => {
    const { t } = useTranslation();
    const [collapsed, setCollapsed] = useState(false);
    const [activePage, setActivePage] = useState('dashboard');
    const [isTeamChatOpen, setIsTeamChatOpen] = useState(false);
    const pageComponents = { 
        dashboard: <DashboardHomePage />, 
        risk: <RiskManagementPage />, 
        auditing: <InternalAuditingPage />, 
        supplier: <SupplierManagementPage />, 
        iso: <IsoStandardsPage />, 
        esg: <EsgPage t={t}/>, 
        policies: <PoliciesHubPage t={t}/>, 
        integrations: <IntegrationsPage t={t}/>, 
        reports: <ReportsPage t={t}/>, 
        capa: <CorrectiveActionsPage t={t}/>, 
        profile: <UserProfilePage user={user} />, 
    };

    return (
        <div className="flex h-screen bg-slate-100 font-sans">
            <style>{`@keyframes modal-in{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}.animate-modal-in{animation:modal-in .3s ease-out forwards}@keyframes chat-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-chat-in{animation:chat-in .3s ease-out forwards}.prose{max-width:none}`}</style>
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} activePage={activePage} setActivePage={setActivePage} user={user} />
            <div className="flex-1 flex flex-col overflow-hidden"><Header onLogout={onLogout} onTeamChatToggle={() => setIsTeamChatOpen(!isTeamChatOpen)} /><main className="flex-1 overflow-x-hidden overflow-y-auto p-6">{pageComponents[activePage] || <DashboardHomePage />}</main></div>
            <TeamChat user={user} isOpen={isTeamChatOpen} setIsOpen={setIsTeamChatOpen} />
            <AiChatbot />
        </div>
    );
};