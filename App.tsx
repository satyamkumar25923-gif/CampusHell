import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Academics from './pages/Academics';
import Chat from './pages/Chat';
import AiTutor from './pages/AiTutor';
import { Calendar } from 'lucide-react';
import { COURSES } from './constants';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch(activePage) {
      case 'dashboard': return <Dashboard />;
      case 'academics': return <Academics />;
      case 'chat': return <Chat />;
      case 'ai-tutor': return <AiTutor />;
      case 'schedule': return <TimetablePage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          title={activePage}
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-6 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

// Simple Timetable Page Component inline for simplicity as it wasn't a core complex requirement but good for completeness
const TimetablePage: React.FC = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
    <div className="flex items-center mb-6">
      <Calendar className="mr-3 text-blue-600" size={24} />
      <h2 className="text-xl font-bold text-slate-800">Weekly Timetable</h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-slate-600">
        <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4">Time</th>
            <th className="px-6 py-4">Monday</th>
            <th className="px-6 py-4">Tuesday</th>
            <th className="px-6 py-4">Wednesday</th>
            <th className="px-6 py-4">Thursday</th>
            <th className="px-6 py-4">Friday</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM'].map((time) => (
            <tr key={time} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">{time}</td>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, idx) => {
                const course = COURSES.find(c => c.schedule.includes(day) && c.schedule.includes(time.substring(0, 2))); // Simple mock match
                return (
                  <td key={idx} className="px-6 py-4">
                    {course ? (
                      <div className="bg-blue-50 text-blue-700 p-2 rounded-lg border border-blue-100">
                        <div className="font-bold">{course.code}</div>
                        <div className="text-xs">{course.name}</div>
                      </div>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default App;