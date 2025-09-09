import React, { useState } from 'react';
import { AlertTriangle, Clock, AlertOctagon } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
import { Card,Modal,KpiCard} from '../components/helper';

export const CorrectiveActionsPage = ({t}) => {
    const [actions, setActions] = useState(DATA_STORE.correctiveActions);
    const [selectedAction, setSelectedAction] = useState(null);
    const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);

    const handleViewDetails = (action) => {
        setSelectedAction(action);
        setDetailsModalOpen(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setActions(actions.map(a => a.id === selectedAction.id ? selectedAction : a));
        setDetailsModalOpen(false);
    };

    return(
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">{t('correctiveActions')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard title="Open CAPAs" value={DATA_STORE.kpis.openCAPAs} icon={AlertOctagon} color="red" />
                <KpiCard title="Avg. Closure Time" value={DATA_STORE.kpis.avgCAPAClosure} icon={Clock} color="blue" />
                <KpiCard title="Overdue CAPAs" value={DATA_STORE.kpis.overdueCAPAs} icon={AlertTriangle} color="orange" />
            </div>
            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('title')}</th>
                                <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('status')}</th>
                                <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('assignee')}</th>
                                <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('due')}</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {actions.map(action => (
                                <tr key={action.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleViewDetails(action)}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{action.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${ action.status === 'Open' ? 'bg-red-100 text-red-800' : action.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800' }`}>{action.status}</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{action.assignee}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{action.dueDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <Modal isOpen={isDetailsModalOpen} onClose={() => setDetailsModalOpen(false)} title="Corrective Action Details" size="2xl">
                {selectedAction && <form onSubmit={handleSave} className="space-y-4">
                    <h3 className="text-lg font-bold">{selectedAction.title}</h3>
                    <p><strong>Source:</strong> {selectedAction.source}</p>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-medium">Assignee</label><input value={selectedAction.assignee} onChange={e => setSelectedAction({...selectedAction, assignee: e.target.value})} className="mt-1 w-full border rounded p-2"/></div>
                        <div><label className="block text-sm font-medium">Status</label><select value={selectedAction.status} onChange={e => setSelectedAction({...selectedAction, status: e.target.value})} className="mt-1 w-full border rounded p-2"><option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option></select></div>
                    </div>
                    <div><label className="block text-sm font-medium">Description</label><p className="text-sm p-2 bg-gray-50 rounded mt-1">{selectedAction.description}</p></div>
                    <div><label className="block text-sm font-medium">Root Cause</label><textarea rows="3" value={selectedAction.rootCause} onChange={e => setSelectedAction({...selectedAction, rootCause: e.target.value})} className="mt-1 w-full border rounded p-2"/></div>
                    <div><label className="block text-sm font-medium">Solution / Action Plan</label><textarea rows="3" value={selectedAction.solution} onChange={e => setSelectedAction({...selectedAction, solution: e.target.value})} className="mt-1 w-full border rounded p-2"/></div>
                    <div className="flex justify-end gap-2 pt-4"><button type="button" onClick={() => setDetailsModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded-lg">{t('close')}</button><button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{t('save')}</button></div>
                </form>}
            </Modal>
        </div>
    );
};
