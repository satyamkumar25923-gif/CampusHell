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
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      setIsLoggedIn(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-blue-500/10 border border-slate-100 p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
              <span className="text-3xl font-bold text-white">C</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">CampusSync</h1>
            <p className="text-slate-500 mt-2 text-center">Your all-in-one university companion</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">University Email</label>
              <input
                type="email"
                defaultValue="alex.rivera@university.edu"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                defaultValue="password123"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 active:scale-[0.98] transition-all"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            <p>Demo Credentials: Use pre-filled values</p>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activePage) {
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
        onLogout={handleLogout}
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