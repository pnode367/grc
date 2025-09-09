import React, { useState } from 'react';
import { LineChart, Line, Tooltip, ResponsiveContainer} from 'recharts';
import { Plus } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
import { Card,Modal,ToggleSwitch } from '../components/helper';
export const IntegrationsPage = ({t}) => {
    const [integrations, setIntegrations] = useState(DATA_STORE.integrations);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const handleToggle = (id) => setIntegrations(integrations.map(int => int.id === id ? {...int, enabled: !int.enabled, status: !int.enabled ? 'Connected' : 'Disabled' } : int));
    const handleConnect = (newInt) => {
        const newIntegration = { ...newInt, id: `INT-0${integrations.length + 1}`, status: 'Connected', enabled: true, dataUsage: 0, lastSync: 'Just now', activity: [] };
        setIntegrations([...integrations, newIntegration]);
        setAddModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center"><h1 className="text-3xl font-bold text-gray-800">{t('integrationsHub')}</h1><button onClick={() => setAddModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={18} /> {t('addIntegration')}</button></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">{integrations.map(int => (<Card key={int.id}><div className="flex justify-between items-start"><h2 className="text-lg font-bold text-gray-800 w-3/4">{int.name}</h2><ToggleSwitch enabled={int.enabled} onChange={() => handleToggle(int.id)} /></div><div className="flex items-center gap-2 mt-1"><span className={`h-2.5 w-2.5 rounded-full ${int.enabled ? (int.status === 'Connected' ? 'bg-green-500' : 'bg-red-500') : 'bg-gray-400'}`}></span><span className="text-sm font-medium text-gray-600">{int.enabled ? int.status : 'Disabled'}</span></div><div className="mt-4 grid grid-cols-2 gap-4 border-t pt-4"><div><p className="text-xs text-gray-500">Data Usage (GB/day)</p><p className="text-xl font-semibold">{int.dataUsage}</p></div><div><p className="text-xs text-gray-500">Last Sync</p><p className="text-base font-semibold">{int.lastSync}</p></div></div><div className="mt-4 h-20"><ResponsiveContainer width="100%" height="100%"><LineChart data={int.activity} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}><Line type="monotone" dataKey="y" stroke="#4f46e5" strokeWidth={2} dot={false} /><Tooltip /></LineChart></ResponsiveContainer></div></Card>))}</div>
            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Integration" size="2xl"><div className="grid grid-cols-2 gap-4">{DATA_STORE.availableIntegrations.map(availInt => (<div key={availInt.id} className="p-4 border rounded-lg flex items-center justify-between"><div><h3 className="font-semibold">{availInt.name}</h3><p className="text-sm text-gray-500">{availInt.category}</p></div><button onClick={() => handleConnect(availInt)} className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">{t('connect')}</button></div>))}</div></Modal>
        </div>
    );
};
