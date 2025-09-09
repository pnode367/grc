
import {THEME} from '../utils/theme';

import { X } from 'lucide-react';

export const Card = ({ children, className = '' }) => (<div className={`bg-${THEME.card} rounded-xl shadow-md p-6 ${className}`}>{children}</div>);

export const KpiCard = ({ title, value, icon, change, color }) => {
    const IconComponent = icon;
    return (
        <Card>
            <div className="flex items-start justify-between">
                <div><h3 className={`text-sm font-medium text-${THEME.textSecondary} uppercase`}>{title}</h3><p className="mt-1 text-3xl font-bold text-gray-900">{value}</p></div>
                <div className={`p-3 rounded-full bg-${color}-100 text-${color}-600`}><IconComponent size={24} /></div>
            </div>
            {change && (<p className={`mt-2 text-sm font-medium text-${change > 0 ? 'green' : 'red'}-500`}>{change > 0 ? `+${change}` : change}% vs last quarter</p>)}
        </Card>
    );
};

export const Modal = ({ isOpen, onClose, title, children, size = 'xl' }) => {
    if (!isOpen) return null;
    const sizeClasses = { 'md': 'max-w-md', 'lg': 'max-w-lg', 'xl': 'max-w-xl', '2xl': 'max-w-2xl', '4xl': 'max-w-4xl', '6xl': 'max-w-6xl' };
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className={`bg-white rounded-lg shadow-2xl w-full ${sizeClasses[size]} transform transition-all duration-300 ease-in-out scale-95 animate-modal-in`}>
                <div className="flex items-center justify-between p-4 border-b"><h3 className="text-xl font-semibold text-gray-900">{title}</h3><button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button></div>
                <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

export const ToggleSwitch = ({ enabled, onChange }) => (<button type="button" className={`${enabled ? 'bg-indigo-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`} role="switch" aria-checked={enabled} onClick={onChange}><span aria-hidden="true" className={`${enabled ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`} /></button>);
