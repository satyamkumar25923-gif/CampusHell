import React, { useState } from 'react';
import { CHAT_CHANNELS, MOCK_MESSAGES, CURRENT_USER } from '../constants';
import { ChatChannel, ChatMessage } from '../types';
import { Send, Search, MoreVertical, Phone, Video, Hash, Users, User } from 'lucide-react';

const Chat: React.FC = () => {
  const [selectedChannelId, setSelectedChannelId] = useState<string>(CHAT_CHANNELS[0].id);
  const [inputMessage, setInputMessage] = useState('');
  // Local state to store messages, initialized with mock data
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(MOCK_MESSAGES);

  const selectedChannel = CHAT_CHANNELS.find(c => c.id === selectedChannelId);
  const currentMessages = messages[selectedChannelId] || [];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: CURRENT_USER.id,
      senderName: CURRENT_USER.name,
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), newMessage]
    }));
    setInputMessage('');
  };

  const getChannelIcon = (type: ChatChannel['type']) => {
    switch(type) {
      case 'subject': return <Hash size={18} />;
      case 'class-official': return <Users size={18} />;
      case 'class-unofficial': return <Users size={18} className="text-purple-500" />;
      case 'dm': return <User size={18} />;
      default: return <Hash size={18} />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Sidebar List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50">
        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter chats..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto scrollbar-hide p-2 space-y-1">
          <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Subjects</p>
          {CHAT_CHANNELS.filter(c => c.type === 'subject').map(channel => (
             <ChannelItem 
                key={channel.id} 
                channel={channel} 
                isActive={selectedChannelId === channel.id} 
                onClick={() => setSelectedChannelId(channel.id)} 
                icon={getChannelIcon(channel.type)}
             />
          ))}

          <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider mt-2">Class Groups</p>
          {CHAT_CHANNELS.filter(c => c.type.includes('class')).map(channel => (
             <ChannelItem 
                key={channel.id} 
                channel={channel} 
                isActive={selectedChannelId === channel.id} 
                onClick={() => setSelectedChannelId(channel.id)} 
                icon={getChannelIcon(channel.type)}
             />
          ))}

          <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider mt-2">Direct Messages</p>
          {CHAT_CHANNELS.filter(c => c.type === 'dm').map(channel => (
             <ChannelItem 
                key={channel.id} 
                channel={channel} 
                isActive={selectedChannelId === channel.id} 
                onClick={() => setSelectedChannelId(channel.id)} 
                icon={getChannelIcon(channel.type)}
             />
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedChannel ? (
          <>
            {/* Chat Header */}
            <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
              <div className="flex items-center space-x-3">
                 <div className={`p-2 rounded-full ${selectedChannel.type === 'class-unofficial' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600'}`}>
                    {getChannelIcon(selectedChannel.type)}
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-800">{selectedChannel.name}</h3>
                   <p className="text-xs text-slate-500">
                     {selectedChannel.type === 'dm' ? 'Online' : '32 members • 5 online'}
                   </p>
                 </div>
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <button className="p-2 hover:bg-slate-100 rounded-full"><Phone size={20} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full"><Video size={20} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full"><MoreVertical size={20} /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
               {currentMessages.length > 0 ? (
                 currentMessages.map((msg) => (
                   <div key={msg.id} className={`flex ${msg.senderId === CURRENT_USER.id ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[70%] ${msg.senderId === CURRENT_USER.id ? 'bg-blue-500 text-white rounded-l-2xl rounded-tr-2xl' : 'bg-white border border-slate-200 text-slate-800 rounded-r-2xl rounded-tl-2xl'} p-4 shadow-sm`}>
                        {msg.senderId !== CURRENT_USER.id && (
                          <p className="text-xs font-bold text-slate-500 mb-1">{msg.senderName}</p>
                        )}
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                        <p className={`text-[10px] text-right mt-1 ${msg.senderId === CURRENT_USER.id ? 'text-blue-100' : 'text-slate-400'}`}>{msg.timestamp}</p>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="flex flex-col items-center justify-center h-full text-slate-400">
                   <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                     <MessageSquareIcon />
                   </div>
                   <p>No messages yet. Start the conversation!</p>
                 </div>
               )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-200">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                <input 
                  type="text" 
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`Message #${selectedChannel.name.split(' ')[0]}...`}
                  className="flex-1 bg-slate-100 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                <button 
                  type="submit" 
                  disabled={!inputMessage.trim()}
                  className="p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">Select a channel to chat</div>
        )}
      </div>
    </div>
  );
};

const ChannelItem: React.FC<{ channel: ChatChannel; isActive: boolean; onClick: () => void; icon: React.ReactNode }> = ({ channel, isActive, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors text-left ${
      isActive ? 'bg-white shadow-sm border border-slate-200' : 'hover:bg-slate-200/50'
    }`}
  >
    <div className={`p-1.5 rounded-md mr-3 ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-center mb-0.5">
        <span className={`text-sm font-medium truncate ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>{channel.name}</span>
        {channel.unreadCount && channel.unreadCount > 0 && (
          <span className="bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">{channel.unreadCount}</span>
        )}
      </div>
      <p className="text-xs text-slate-400 truncate">{channel.lastMessage}</p>
    </div>
  </button>
);

const MessageSquareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);

export default Chat;