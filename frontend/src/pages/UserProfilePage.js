import React, { useState } from 'react';
import { DATA_STORE } from '../utils/mockData';
import {useTranslation} from '../utils/constants';
import { Card} from '../components/helper';
export const UserProfilePage = ({ user }) => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('details');
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState(user);
    const handleInputChange = (e) => { const { name, value } = e.target; setProfile(prev => ({ ...prev, [name]: value })); };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">{t('userProfile')}</h1>
            <Card>
                <div className="flex items-center space-x-6 rtl:space-x-reverse">
                    <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full" />
                    <div>
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-gray-600">{user.title}</p>
                        <p className="text-sm text-gray-500">{user.department}</p>
                    </div>
                </div>
                <div className="mt-6 border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8 rtl:space-x-reverse" aria-label="Tabs">
                        <button onClick={() => setActiveTab('details')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'details' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>{t('profileDetails')}</button>
                        <button onClick={() => setActiveTab('activity')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'activity' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>{t('activityLog')}</button>
                        <button onClick={() => setActiveTab('settings')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'settings' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>{t('settings')}</button>
                    </nav>
                </div>
                <div className="mt-6">
                    {activeTab === 'details' && (
                        <div>
                            <div className="flex justify-end mb-4"><button onClick={() => setIsEditing(!isEditing)} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">{isEditing ? 'Save Changes' : 'Edit Profile'}</button></div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div><label className="block text-sm font-medium text-gray-500">Full Name</label><input type="text" name="name" value={profile.name} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm disabled:bg-gray-50"/></div>
                                <div><label className="block text-sm font-medium text-gray-500">Email Address</label><input type="email" name="email" value={profile.email} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm disabled:bg-gray-50"/></div>
                                <div><label className="block text-sm font-medium text-gray-500">Job Title</label><input type="text" name="title" value={profile.title} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm disabled:bg-gray-50"/></div>
                                <div><label className="block text-sm font-medium text-gray-500">Department</label><input type="text" name="department" value={profile.department} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm disabled:bg-gray-50"/></div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'activity' && (
                        <ul className="space-y-4">{DATA_STORE.activityFeed.filter(i => i.user === user.name).map(item => (
                            <li key={item.id} className="flex items-center space-x-4 rtl:space-x-reverse">
                                <img src={item.avatar} alt={item.user} className="w-10 h-10 rounded-full" />
                                <div>
                                    <p className="text-sm"><span className="font-semibold">{item.user}</span> {item.action}</p>
                                    <p className="text-xs text-gray-500">{item.timestamp}</p>
                                </div>
                            </li>
                        ))}</ul>
                    )}
                    {activeTab === 'settings' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-gray-900">Change Password</h3>
                                <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                                    <input type="password" placeholder="Current Password" className="w-full border rounded-lg p-2"/>
                                    <input type="password" placeholder="New Password" className="w-full border rounded-lg p-2"/>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-gray-900">Notification Preferences</h3>
                                <div className="mt-4 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="flex-grow flex flex-col"><span className="text-sm font-medium text-gray-900">Email Notifications</span></span>
                                        <button type="button" className="bg-gray-200 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" role="switch"><span className="translate-x-0 pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"></span></button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex-grow flex flex-col"><span className="text-sm font-medium text-gray-900">In-App Notifications</span></span>
                                        <button type="button" className="bg-indigo-600 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" role="switch"><span className="translate-x-5 pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"></span></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    )
};