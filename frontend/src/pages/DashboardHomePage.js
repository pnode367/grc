import React, {  } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BrainCircuit, Shield, Building, ClipboardList, SlidersHorizontal } from 'lucide-react';
import { DATA_STORE } from '../utils/mockData';
import {useTranslation} from '../utils/constants';
import { Card, KpiCard } from '../components/helper';
export const DashboardHomePage = () => {
    const { t } = useTranslation();
    const PIE_COLORS = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc'];
    const aiInsights = [
        "Risk score for 'IT' category has increased by 8% this quarter due to a rise in phishing attempts.",
        "Supplier 'Riyadh Tech Solutions' is nearing its compliance review deadline. Recommend initiating the process.",
        "A 5% decrease in carbon footprint is on track to meet the annual ESG target."
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">{t('dashboard')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <KpiCard title={t('overallCompliance')} value={`${DATA_STORE.kpis.overallCompliance}%`} icon={Shield} color="green" change={2.5} />
                 <KpiCard title={t('highRiskSuppliers')} value={DATA_STORE.kpis.highRiskSuppliers} icon={Building} color="red" change={5.1} />
                 <KpiCard title={t('openRisks')} value={DATA_STORE.kpis.openRisks} icon={SlidersHorizontal} color="orange" change={-1.5} />
                 <KpiCard title={t('auditsInProgress')} value={DATA_STORE.kpis.auditsInProgress} icon={ClipboardList} color="blue" change={1} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-3"><h2 className="text-lg font-semibold mb-4">{t('complianceTrend')}</h2><ResponsiveContainer width="100%" height={300}><LineChart data={DATA_STORE.complianceTrend}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis unit="%" /><Tooltip /><Legend /><Line type="monotone" dataKey="Compliance" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} /></LineChart></ResponsiveContainer></Card>
                <Card className="lg:col-span-2"><h2 className="text-lg font-semibold mb-4">{t('riskDistribution')}</h2><ResponsiveContainer width="100%" height={300}><PieChart><Pie data={DATA_STORE.riskDistribution} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>{DATA_STORE.riskDistribution.map((entry, index) => (<Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />))}</Pie><Tooltip /></PieChart></ResponsiveContainer></Card>
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                    <h2 className="text-lg font-semibold mb-4">{t('aiInsights')}</h2>
                    <ul className="space-y-3 list-disc list-inside">
                        {aiInsights.map((insight, i) => <li key={i} className="text-sm text-gray-700 flex items-start gap-2"><BrainCircuit className="text-indigo-500 shrink-0 mt-1" size={16} /><span>{insight}</span></li>)}
                    </ul>
                </Card>
                 <Card>
                    <h2 className="text-lg font-semibold mb-4">{t('correctiveActions')}</h2>
                     <div className="space-y-3">
                        {DATA_STORE.correctiveActions.slice(0, 3).map(ca => (
                            <div key={ca.id} className="text-sm">
                                <p className="font-medium text-gray-800">{ca.title}</p>
                                <div className="flex justify-between items-center text-xs text-gray-500 mt-1"><span>Assignee: {ca.assignee}</span><span className={`font-semibold ${ca.status === 'Open' ? 'text-red-600' : 'text-orange-500'}`}>{ca.status}</span></div>
                            </div>
                        ))}
                    </div>
                </Card>
             </div>
        </div>
    );
};