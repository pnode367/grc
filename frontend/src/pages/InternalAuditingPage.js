import React, { useState } from 'react';
import { Plus, X, BrainCircuit } from 'lucide-react';

import { DATA_STORE } from '../utils/mockData';
import {useTranslation} from '../utils/constants';
import { Card,Modal} from '../components/helper';
export const InternalAuditingPage = () => {
    const { t } = useTranslation();
    const [audits, setAudits] = useState(DATA_STORE.audits);
    const [selectedAudit, setSelectedAudit] = useState(null);
    const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
    const [isNewAuditModalOpen, setIsNewAuditModalOpen] = useState(false);
    const [newTaskText, setNewTaskText] = useState("");

    const [newAuditTasks, setNewAuditTasks] = useState([]);
    const [newAuditTaskInput, setNewAuditTaskInput] = useState('');

    const auditStages = [t('planning'), t('fieldwork'), t('reporting'), t('followup')];
    const originalStages = ['Planning', 'Fieldwork', 'Reporting', 'Follow-up'];

    const handleViewDetails = (audit) => setSelectedAudit(audit);
    
    const handleAddNewAuditTask = () => {
        if (!newAuditTaskInput.trim()) return;
        const newTask = { id: Date.now(), text: newAuditTaskInput, done: false };
        setNewAuditTasks([...newAuditTasks, newTask]);
        setNewAuditTaskInput('');
    };

    const handleRemoveNewAuditTask = (taskId) => {
        setNewAuditTasks(newAuditTasks.filter(task => task.id !== taskId));
    };
    
    const handleNewAudit = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        const newAudit = { 
            id: `AUD-0${audits.length + 1}`, 
            title: form.get('title'), 
            stage: form.get('stage'), 
            progress: 0, 
            assignee: form.get('assignee'), 
            dueDate: form.get('dueDate'), 
            tasks: newAuditTasks,
        };
        setAudits([...audits, newAudit]);
        setIsNewAuditModalOpen(false);
        setNewAuditTasks([]);
        setNewAuditTaskInput('');
    };

    const handleTaskToggle = (taskId) => {
        const updatedAudit = { ...selectedAudit };
        const task = updatedAudit.tasks.find(t => t.id === taskId);
        if(task) task.done = !task.done;
        
        const doneTasks = updatedAudit.tasks.filter(t => t.done).length;
        updatedAudit.progress = updatedAudit.tasks.length > 0 ? Math.round((doneTasks / updatedAudit.tasks.length) * 100) : 0;
        updateAuditState(updatedAudit);
    };

    const handleAddTask = () => {
        if (!newTaskText.trim()) return;
        const newTask = { id: Date.now(), text: newTaskText, done: false };
        const updatedAudit = { ...selectedAudit, tasks: [...selectedAudit.tasks, newTask] };
        
        const doneTasks = updatedAudit.tasks.filter(t => t.done).length;
        updatedAudit.progress = updatedAudit.tasks.length > 0 ? Math.round((doneTasks / updatedAudit.tasks.length) * 100) : 0;
        
        updateAuditState(updatedAudit);
        setNewTaskText("");
    };
    
    const updateAuditState = (updatedAudit) => {
        setSelectedAudit(updatedAudit);
        setAudits(audits.map(a => a.id === updatedAudit.id ? updatedAudit : a));
    };

    const handleCloseNewAuditModal = () => {
        setIsNewAuditModalOpen(false);
        setNewAuditTasks([]);
        setNewAuditTaskInput('');
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{t('internalAuditing')}</h1>
                <div className="flex gap-4"><button onClick={() => setIsNewAuditModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"><Plus size={18} /> {t('newAudit')}</button><button onClick={() => setIsSummaryModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"><BrainCircuit size={18} /> {t('generateAISummary')}</button></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {auditStages.map((stage, index) => (<div key={stage} className="bg-gray-100 rounded-lg p-4"><h2 className="font-bold text-lg mb-4 text-gray-700">{stage} ({audits.filter(a => a.stage === originalStages[index]).length})</h2><div className="space-y-4 min-h-[100px]">{audits.filter(a => a.stage === originalStages[index]).map(audit => (<Card key={audit.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleViewDetails(audit)}><h3 className="font-semibold">{audit.title}</h3><p className="text-sm text-gray-500 mt-1">{t('assignee')}: {audit.assignee}</p><div className="mt-4"><div className="flex justify-between text-sm font-medium text-gray-600"><span>{t('progress')} ({audit.tasks.filter(t=>t.done).length}/{audit.tasks.length})</span><span>{audit.progress}%</span></div><div className="w-full bg-gray-200 rounded-full h-2 mt-1"><div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${audit.progress}%` }}></div></div></div><p className="text-xs text-gray-400 mt-2">{t('due')}: {audit.dueDate}</p></Card>))}</div></div>))}
            </div>
            
            <Modal isOpen={!!selectedAudit} onClose={() => setSelectedAudit(null)} title={selectedAudit?.title} size="2xl">
                 <div className="space-y-4"><p><span className="font-semibold">{t('status')}:</span> {t(selectedAudit?.stage.toLowerCase())}</p><p><span className="font-semibold">{t('assignee')}:</span> {selectedAudit?.assignee}</p><p><span className="font-semibold">{t('due')}:</span> {selectedAudit?.dueDate}</p><h4 className="font-semibold text-lg pt-4 border-t">{t('tasks')}</h4><ul className="space-y-2">{selectedAudit?.tasks.map(task => (<li key={task.id} className="flex items-center"><input type="checkbox" checked={task.done} onChange={() => handleTaskToggle(task.id)} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" /><label className={`ms-3 text-sm ${task.done ? 'line-through text-gray-500' : 'text-gray-700'}`}>{task.text}</label></li>))}</ul><div className="flex gap-2 pt-2"><input type="text" value={newTaskText} onChange={e => setNewTaskText(e.target.value)} placeholder={t('addTask')} className="flex-grow p-2 border rounded-lg" /><button onClick={handleAddTask} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={18} /></button></div></div>
            </Modal>
            
            <Modal isOpen={isSummaryModalOpen} onClose={() => setIsSummaryModalOpen(false)} title={t('aiGeneratedSummary')} size="2xl"><div className="space-y-4"><p className="text-sm text-gray-600">Based on the current audit data, here is a concise analysis:</p><div className="p-4 bg-gray-50 rounded-lg space-y-3"><h4 className="font-semibold text-indigo-700">{t('executiveSummary')}</h4><p className="text-sm">The Q3 audit cycle shows positive momentum. However, there is a notable bottleneck in the <strong>Fieldwork stage</strong>, requiring attention. The upcoming <strong>IT Security audit (AUD-02)</strong> is critical and currently on track.</p><h4 className="font-semibold text-green-700">{t('strengths')}</h4><p className="text-sm">The Reporting and Follow-up stages are efficient, indicating a strong process for finalizing audits.</p><h4 className="font-semibold text-orange-700">{t('areasForImprovement')}</h4><p className="text-sm">The <strong>Planning stage</strong> for new audits is lagging. Resources may need to be reallocated to expedite planning.</p><h4 className="font-semibold text-blue-700">{t('actionableRecommendations')}</h4><ul className="list-disc list-inside space-y-1 text-sm"><li>Allocate additional analyst time to AUD-02 to ensure fieldwork completion by the deadline.</li><li>Hold a kickoff meeting for new audits within 3 business days to accelerate planning.</li></ul></div></div></Modal>

            <Modal isOpen={isNewAuditModalOpen} onClose={handleCloseNewAuditModal} title="Create New Audit" size="2xl">
                <form className="space-y-4" onSubmit={handleNewAudit}>
                    <div><label className="block text-sm font-medium">Title</label><input name="title" required className="mt-1 w-full border rounded-md p-2" /></div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-medium">Assignee</label><input name="assignee" required className="mt-1 w-full border rounded-md p-2" /></div>
                        <div><label className="block text-sm font-medium">Due Date</label><input type="date" name="dueDate" required className="mt-1 w-full border rounded-md p-2" /></div>
                    </div>
                    <div><label className="block text-sm font-medium">Stage</label><select name="stage" className="mt-1 w-full border rounded-md p-2">{originalStages.map(s => <option key={s}>{s}</option>)}</select></div>
                    <div>
                        <label className="block text-sm font-medium">Initial Checklist/Tasks</label>
                        <div className="flex gap-2 mt-1">
                            <input type="text" value={newAuditTaskInput} onChange={(e) => setNewAuditTaskInput(e.target.value)} placeholder="Add a task" className="flex-grow p-2 border rounded-md" />
                            <button type="button" onClick={handleAddNewAuditTask} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={18} /></button>
                        </div>
                        <ul className="mt-2 space-y-2 list-disc list-inside bg-gray-50 p-3 rounded-md min-h-[50px]">
                            {newAuditTasks.map(task => (<li key={task.id} className="text-sm flex justify-between items-center"><span>{task.text}</span><button type="button" onClick={() => handleRemoveNewAuditTask(task.id)} className="text-red-500 hover:text-red-700"><X size={16} /></button></li>))}
                        </ul>
                    </div>
                    <div className="flex justify-end gap-2 pt-4"><button type="button" onClick={handleCloseNewAuditModal} className="px-4 py-2 bg-gray-200 rounded-lg">{t('close')}</button><button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{t('save')}</button></div>
                </form>
            </Modal>
        </div>
    );
};
