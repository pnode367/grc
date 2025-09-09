import React, { useState } from 'react';
import { BrainCircuit, TrendingUp, Star, ArrowUp, ArrowDown, AlertTriangle } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
import { Card,Modal,KpiCard} from '../components/helper';
export const EsgPage = ({t}) => {
    const [wizard, setWizard] = useState({ isOpen: false, framework: null, step: 1, data: {} });
    const startAssessment = (framework) => setWizard({ isOpen: true, framework, step: 1, data: {} });
    const TrendArrow = ({ trend }) => { if (trend > 0) return <ArrowUp size={16} className="text-green-500" />; if (trend < 0) return <ArrowDown size={16} className="text-red-500" />; return null; };
    const dummyQuestions = { GRI: ['GRI 201: Economic Performance Value', 'GRI 302: Energy Consumption (GJ)'], SASB: ['Student Graduation Rate (%)', 'Instructional Staff to Student Ratio'], TCFD: ['Climate-related risks identified (Yes/No)', 'GHG Emissions Scope 1 (tCO2e)']};
    
    const WizardContent = () => {
        switch (wizard.step) {
            case 1: return <div><h3 className="text-lg font-semibold">Step 1: Scope & Objectives</h3><p>Define the scope for your {wizard.framework} report.</p><div className="mt-4 space-y-4"><label>Reporting Period:</label><input type="date" className="w-full border p-2 rounded"/></div></div>;
            case 2: return <div><h3 className="text-lg font-semibold">Step 2: Data Collection</h3>{dummyQuestions[wizard.framework].map(q => <div key={q} className="mt-4"><label>{q}</label><input className="w-full border p-2 rounded mt-1"/></div>)}</div>;
            case 3: return <div><h3 className="text-lg font-semibold">Step 3: AI Analysis</h3><p className="flex items-center gap-2 text-gray-600"><BrainCircuit size={20} className="animate-pulse text-indigo-500"/>Analyzing data... please wait.</p><div className="mt-4 p-4 bg-gray-50 rounded">AI Insights will be shown here.</div></div>;
            case 4: return <div><h3 className="text-lg font-semibold">Step 4: Review & Generate</h3><p>Review the summary of your assessment before generating the final report.</p></div>;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">{t('esg')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard title="Overall ESG Score" value="82 / 100" icon={Star} color="green" />
                <KpiCard title="Positive Trends" value="4" icon={TrendingUp} color="blue" />
                <KpiCard title="Negative Trends" value="1" icon={AlertTriangle} color="orange" />
            </div>
            <Card><h2 className="text-xl font-semibold mb-4 text-gray-700">{t('kpis')}</h2><div className="overflow-x-auto"><table className="min-w-full divide-y divide-gray-200"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('indicator')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('currentValue')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('trend')}</th><th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">{t('target')}</th></tr></thead><tbody className="bg-white divide-y divide-gray-200">{DATA_STORE.esgKpis.map(item => (<tr key={item.id}><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.kpi}</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.value}</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"><div className="flex items-center gap-1"><TrendArrow trend={item.trend} /><span>{item.trend}%</span></div></td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.target}</td></tr>))}</tbody></table></div></Card>
            <Card><h2 className="text-xl font-semibold text-gray-700 mb-4">{t('assessmentFrameworks')}</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><button onClick={() => startAssessment('GRI')} className="p-4 border rounded-lg hover:bg-gray-50 text-start"><h3 className="font-bold text-gray-800">GRI Standards</h3><p className="text-sm text-gray-500">Global standards for sustainability reporting.</p></button><button onClick={() => startAssessment('SASB')} className="p-4 border rounded-lg hover:bg-gray-50 text-start"><h3 className="font-bold text-gray-800">SASB Standards</h3><p className="text-sm text-gray-500">Industry-specific sustainability disclosure standards.</p></button><button onClick={() => startAssessment('TCFD')} className="p-4 border rounded-lg hover:bg-gray-50 text-start"><h3 className="font-bold text-gray-800">TCFD Framework</h3><p className="text-sm text-gray-500">Climate-related financial risk disclosures.</p></button></div></Card>
            <Modal isOpen={wizard.isOpen} onClose={() => setWizard(w=>({...w, isOpen: false}))} title={`${wizard.framework} Assessment Wizard`} size="4xl"><WizardContent /><div className="flex justify-between mt-8"><button onClick={() => setWizard(w => ({...w, step: Math.max(1, w.step-1)}))} disabled={wizard.step === 1} className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50">Back</button>{wizard.step < 4 ? (<button onClick={() => setWizard(w => ({...w, step: Math.min(4, w.step+1)}))} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Next</button>) : (<button onClick={() => setWizard(w=>({...w, isOpen: false}))} className="px-4 py-2 bg-green-600 text-white rounded-lg">Finish</button>)}</div></Modal>
        </div>
    );
};