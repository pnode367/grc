import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Eye } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
import {useTranslation} from '../utils/constants';
import { Card,Modal} from '../components/helper';
export const RiskManagementPage = () => {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCell, setSelectedCell] = useState(null);
    const [incidents, setIncidents] = useState(DATA_STORE.incidents);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [isIncidentModalOpen, setIncidentModalOpen] = useState(false);
    const [isNewIncidentModalOpen, setNewIncidentModalOpen] = useState(false);

    const riskMatrixData = useMemo(() => {
        const matrix = Array(5).fill(0).map(() => Array(5).fill(0));
        DATA_STORE.risks.forEach(risk => {
            if (risk.likelihood >= 1 && risk.likelihood <= 5 && risk.impact >= 1 && risk.impact <= 5) matrix[5 - risk.impact][risk.likelihood - 1]++;
        });
        return matrix;
    }, []);

    const filteredRisks = useMemo(() => {
        let risks = DATA_STORE.risks.filter(risk => risk.title.toLowerCase().includes(searchTerm.toLowerCase()));
        if (selectedCell) {
            const { impact, likelihood } = selectedCell;
            risks = risks.filter(risk => risk.impact === impact && risk.likelihood === likelihood);
        }
        return risks;
    }, [searchTerm, selectedCell]);
    
    const getRiskColor = (likelihood, impact) => {
        const score = likelihood * impact;
        if (score >= 15) return 'bg-red-500 hover:bg-red-600';
        if (score >= 10) return 'bg-orange-500 hover:bg-orange-600';
        if (score >= 5) return 'bg-yellow-400 hover:bg-yellow-500';
        return 'bg-green-500 hover:bg-green-600';
    };

    const handleCellClick = (impact, likelihood) => {
        if (selectedCell && selectedCell.impact === impact && selectedCell.likelihood === likelihood) setSelectedCell(null);
        else setSelectedCell({ impact, likelihood });
    };
    
    const impactLabels = [t('veryHigh'), t('high'), t('medium'), t('low'), t('veryLow')];
    const likelihoodLabels = [t('veryLow'), t('low'), t('medium'), t('high'), t('veryHigh')];

    const handleIncidentReview = (incident) => {
        setSelectedIncident(incident);
        setIncidentModalOpen(true);
    };

    const handleNewIncident = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        const newIncident = { id: `INC-2025-${incidents.length + 46}`, title: form.get('title'), severity: form.get('severity'), status: 'Open', reportedBy: 'You', reportedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') };
        setIncidents([newIncident, ...incidents]);
        setNewIncidentModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">{t('riskManagement')}</h1>
            <Card>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">{t('dynamicRiskMatrix')}</h2>
                <div className="flex items-stretch">
                     <div className="flex flex-col items-center justify-around text-sm font-medium text-gray-600 ps-4"><div className="font-bold transform -rotate-90 whitespace-nowrap">{t('impact')} →</div>{impactLabels.map((label) => <div key={label} className="flex-1 flex items-center">{label}</div>)}<div className="h-10"></div></div>
                    <div className="flex-1"><div className="grid grid-cols-5 gap-1">{riskMatrixData.map((row, rowIndex) => row.map((count, colIndex) => { const impact = 5 - rowIndex; const likelihood = colIndex + 1; const isSelected = selectedCell?.impact === impact && selectedCell?.likelihood === likelihood; return (<div key={`${rowIndex}-${colIndex}`} className={`h-16 flex items-center justify-center text-white font-bold text-2xl cursor-pointer rounded-md transition-all duration-200 ${getRiskColor(likelihood, impact)} ${isSelected ? 'ring-4 ring-indigo-500 shadow-lg' : 'ring-2 ring-transparent'}`} onClick={() => handleCellClick(impact, likelihood)}>{count}</div>)}))}</div><div className="grid grid-cols-5 text-center mt-2 text-sm font-medium text-gray-600">{likelihoodLabels.map((label, i) => <div key={i}>{label}</div>)}</div><div className="text-center mt-2 font-bold text-gray-700">{t('likelihood')} →</div></div>
                </div>
            </Card>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card><h2 className="text-xl font-semibold mb-4 text-gray-700">{t('keyRiskIndicators')}</h2><div className="space-y-4">{DATA_STORE.kris.map(kri => (<div key={kri.id} className="flex items-center justify-between"><div><p className="font-medium text-gray-800">{kri.name}</p><p className="text-sm text-gray-500">Value: {kri.value} (Threshold: {kri.threshold})</p></div><span className={`px-2 py-1 text-xs font-semibold rounded-full ${ kri.status === 'Ok' ? 'bg-green-100 text-green-800' : kri.status === 'Warning' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800' }`}>{kri.status}</span></div>))}</div></Card>
                 <Card><div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold text-gray-700">{t('incidentManagement')}</h2><button onClick={() => setNewIncidentModalOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"><Plus size={16}/> {t('newIncident')}</button></div><div className="overflow-x-auto"><table className="min-w-full text-sm"><thead><tr><th className="text-start font-medium p-2">{t('title')}</th><th className="text-start font-medium p-2">{t('status')}</th><th className="text-start font-medium p-2">{t('actions')}</th></tr></thead><tbody>{incidents.map(inc => (<tr key={inc.id} className="border-t"><td className="p-2 font-medium">{inc.title}</td><td className="p-2">{inc.status}</td><td className="p-2 flex gap-2"><button onClick={() => handleIncidentReview(inc)} className="p-1 text-gray-500 hover:text-indigo-600"><Eye size={16}/></button><button onClick={() => handleIncidentReview(inc)} className="p-1 text-gray-500 hover:text-green-600"><Edit2 size={16}/></button></td></tr>))}</tbody></table></div></Card>
            </div>

            <Card>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">{t('riskRegister')}</h2>
                 <div className="relative mb-4"><Search className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /><input type="text" placeholder={t('searchRisks')} className="ps-10 pe-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-indigo-500" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
                 <div className="overflow-x-auto"><table className="min-w-full divide-y divide-gray-200"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('riskId')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('title')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('category')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('status')}</th></tr></thead><tbody className="bg-white divide-y divide-gray-200">{filteredRisks.map(risk => (<tr key={risk.id}><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{risk.id}</td><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{risk.title}</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{risk.category}</td><td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${ risk.status === 'Open' ? 'bg-red-100 text-red-800' : risk.status === 'Mitigated' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800' }`}> {risk.status} </span></td></tr>))}</tbody></table></div>
            </Card>

            <Modal isOpen={isIncidentModalOpen} onClose={() => setIncidentModalOpen(false)} title="Review Incident" size="lg">{selectedIncident && <div className="space-y-4"><p><strong>{t('title')}:</strong> {selectedIncident.title}</p><p><strong>{t('severity')}:</strong> {selectedIncident.severity}</p><p><strong>{t('status')}:</strong> {selectedIncident.status}</p><p><strong>{t('reportedBy')}:</strong> {selectedIncident.reportedBy}</p><p><strong>{t('reportedAt')}:</strong> {selectedIncident.reportedAt}</p></div>}</Modal>
            <Modal isOpen={isNewIncidentModalOpen} onClose={() => setNewIncidentModalOpen(false)} title="Report New Incident" size="lg"><form className="space-y-4" onSubmit={handleNewIncident}><div><label className="block text-sm font-medium text-gray-700">{t('title')}</label><input name="title" type="text" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" /></div><div><label className="block text-sm font-medium text-gray-700">{t('severity')}</label><select name="severity" defaultValue="Minor" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"><option>{t('minor')}</option><option>{t('major')}</option><option>{t('critical')}</option></select></div><div className="flex justify-end gap-4 pt-4"><button type="button" onClick={() => setNewIncidentModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg">{t('close')}</button><button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg">{t('save')}</button></div></form></Modal>
        </div>
    );
};
