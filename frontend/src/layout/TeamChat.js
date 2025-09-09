import React, { useState } from 'react';
import {useTranslation} from '../utils/constants';
import { DATA_STORE } from '../utils/mockData';
import { X, Paperclip, Send } from 'lucide-react';

export const TeamChat = ({ user, isOpen, setIsOpen }) => {
    const { t } = useTranslation();
    const [messages, setMessages] = useState(DATA_STORE.teamMessages);
    const [input, setInput] = useState('');
    const [activeChat, setActiveChat] = useState('Dr. Noura Al-Mutairi');
    const otherUsers = Object.values(DATA_STORE.users).filter(u => u.name !== user.name);

    const handleSend = (isDoc=false) => {
        if (!input.trim() && !isDoc) return;
        const text = isDoc ? `Shared document: '${input}'` : input;
        const newMessage = { id: Date.now(), user: user.name, text, timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), avatar: user.avatar, isDoc };
        const newMessagesForUser = [...(messages[activeChat] || []), newMessage];
        setMessages({...messages, [activeChat]: newMessagesForUser });
        setInput('');
    };

    if (!isOpen) return null;
    return (
        <div className="fixed bottom-8 end-[100px] w-[50rem] h-[600px] bg-white rounded-xl shadow-2xl flex z-50 animate-chat-in">
             <div className="w-1/3 border-e flex flex-col"><div className="p-4 border-b"><input type="text" placeholder="Search team..." className="w-full p-2 border rounded-lg text-sm"/></div><div className="flex-1 overflow-y-auto">{otherUsers.map(u => <button key={u.email} onClick={() => setActiveChat(u.name)} className={`w-full text-start flex items-center gap-3 p-3 hover:bg-gray-100 ${activeChat === u.name ? 'bg-indigo-50' : ''}`}><img src={u.avatar} className="w-10 h-10 rounded-full"/><div><p className="font-semibold">{u.name}</p><p className="text-xs text-gray-500">{u.title}</p></div></button>)}</div></div>
             <div className="w-2/3 flex flex-col"><div className="p-4 bg-gray-50 border-b flex justify-between items-center"><h3 className="font-bold text-lg">{activeChat}</h3><button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-800"><X /></button></div><div className="flex-1 p-4 overflow-y-auto space-y-4">{messages[activeChat]?.map((msg) => (<div key={msg.id} className={`flex items-start gap-3 ${msg.user === user.name ? 'flex-row-reverse' : ''}`}><img src={msg.avatar} className="w-8 h-8 rounded-full"/><div className={`p-2 rounded-lg max-w-sm ${msg.user === user.name ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>{msg.isDoc ? <span className="flex items-center gap-2"><Paperclip size={16}/><em>{msg.text}</em></span> : <p className="text-sm">{msg.text}</p>}<p className={`text-xs mt-1 text-end ${msg.user === user.name ? 'text-blue-200' : 'text-gray-500'}`}>{msg.timestamp}</p></div></div>))}</div><div className="p-4 border-t flex gap-2"><button onClick={() => {setInput('Q3_Risk_Assessment.docx'); handleSend(true);}} className="p-3 border rounded-lg text-gray-600 hover:bg-gray-100"><Paperclip/></button><input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Type a message..." className="flex-1 p-2 border rounded-lg" /><button onClick={() => handleSend(false)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2"><Send size={16}/>Send</button></div></div>
        </div>
    );
};
