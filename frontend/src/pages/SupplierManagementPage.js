import React, { useState } from 'react';
import { FileText, Shield, Building } from 'lucide-react';

import { DATA_STORE } from '../utils/mockData';
import {useTranslation} from '../utils/constants';
import { Card,Modal,KpiCard} from '../components/helper';
export const SupplierManagementPage = () => {
    const { t } = useTranslation();
    const [suppliers, setSuppliers] = useState(DATA_STORE.suppliers);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('details');
    
    const handleViewDetails = (supplier) => {
        setSelectedSupplier(supplier);
        setActiveTab('details');
        setDetailsModalOpen(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setSuppliers(suppliers.map(s => s.id === selectedSupplier.id ? selectedSupplier : s));
        setDetailsModalOpen(false);
    };
    
    const getStatusColor = (status) => {
        switch(status) {
            case 'Verified': return 'bg-green-100 text-green-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            case 'Missing': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    }

    return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">{t('thirdPartyRisk')}</h1>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6"><KpiCard title={t('overallCompliance')} value="85%" icon={Shield} color="green" /><KpiCard title={t('highRiskSuppliers')} value={DATA_STORE.kpis.highRiskSuppliers} icon={Building} color="red" /><KpiCard title={t('avgOnboardingTime')} value="28 Days" icon={FileText} color="blue" /></div>
        <Card><h2 className="text-xl font-semibold mb-4 text-gray-700">{t('supplierHub')}</h2><div className="overflow-x-auto"><table className="min-w-full divide-y divide-gray-200"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('supplier')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('compliance')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('riskTier')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">Assessment Score</th></tr></thead><tbody className="bg-white divide-y divide-gray-200">{suppliers.map(s => (<tr key={s.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleViewDetails(s)}><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{s.name}</td><td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${ s.compliance === 'Compliant' ? 'bg-green-100 text-green-800' : s.compliance === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800' }`}>{s.compliance}</span></td><td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">{s.riskTier}</td><td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">{s.assessmentScore}/100</td></tr>))}</tbody></table></div></Card>
        <Modal isOpen={isDetailsModalOpen} onClose={() => setDetailsModalOpen(false)} title={`${t('supplierDetails')}: ${selectedSupplier?.name}`} size="4xl">
            {selectedSupplier && (
                <div>
                     <div className="border-b border-gray-200"><nav className="-mb-px flex space-x-8" aria-label="Tabs"><button onClick={() => setActiveTab('details')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'details' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Details</button><button onClick={() => setActiveTab('checklist')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'checklist' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Compliance Checklist</button></nav></div>
                    {activeTab === 'details' && <form onSubmit={handleSave} className="space-y-4 pt-6"><div className="grid grid-cols-2 gap-6"><div><label className="block text-sm font-medium text-gray-500">Supplier Name</label><input value={selectedSupplier.name} onChange={e => setSelectedSupplier({...selectedSupplier, name: e.target.value})} className="mt-1 w-full border rounded p-2 bg-gray-50" /></div><div><label className="block text-sm font-medium text-gray-500">Service</label><input value={selectedSupplier.service} onChange={e => setSelectedSupplier({...selectedSupplier, service: e.target.value})} className="mt-1 w-full border rounded p-2 bg-gray-50" /></div><div><label className="block text-sm font-medium text-gray-500">Compliance Status</label><select value={selectedSupplier.compliance} onChange={e => setSelectedSupplier({...selectedSupplier, compliance: e.target.value})} className="mt-1 w-full border rounded p-2 bg-gray-50"><option>Compliant</option><option>Pending Review</option><option>Non-Compliant</option></select></div><div><label className="block text-sm font-medium text-gray-500">Risk Tier</label><select value={selectedSupplier.riskTier} onChange={e => setSelectedSupplier({...selectedSupplier, riskTier: e.target.value})} className="mt-1 w-full border rounded p-2 bg-gray-50"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div><div><label className="block text-sm font-medium text-gray-500">Onboarding Date</label><input type="date" value={selectedSupplier.onboardingDate} readOnly className="mt-1 w-full border rounded p-2 bg-gray-100 cursor-not-allowed" /></div><div><label className="block text-sm font-medium text-gray-500">Last Assessment</label><input type="date" value={selectedSupplier.lastAssessment} readOnly className="mt-1 w-full border rounded p-2 bg-gray-100 cursor-not-allowed" /></div></div><div className="flex justify-end gap-2 pt-4"><button type="button" onClick={() => setDetailsModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded-lg">{t('close')}</button><button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{t('save')}</button></div></form>}
                    {activeTab === 'checklist' && <div className="pt-6"><div className="overflow-x-auto"><table className="min-w-full divide-y divide-gray-200 text-sm"><thead className="bg-gray-50"><tr><th className="px-4 py-2 text-start font-medium text-gray-500 uppercase">Requirement</th><th className="px-4 py-2 text-start font-medium text-gray-500 uppercase">Status</th><th className="px-4 py-2 text-start font-medium text-gray-500 uppercase">Expiry Date</th></tr></thead><tbody className="bg-white divide-y divide-gray-200">{selectedSupplier.complianceChecklist.length > 0 ? selectedSupplier.complianceChecklist.map(item => (<tr key={item.id}><td className="px-4 py-2 font-medium">{item.item}</td><td className="px-4 py-2"><span className={`px-2 py-0.5 inline-flex text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td><td className="px-4 py-2">{item.expiry}</td></tr>)) : (<tr><td colSpan="3" className="text-center py-4 text-gray-500">No compliance items found for this supplier.</td></tr>)}</tbody></table></div></div>}
                </div>
            )}
        </Modal>
    </div>
    )
};
