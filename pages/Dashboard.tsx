import React from 'react';
import { COURSES, ASSIGNMENTS, NOTICES } from '../constants';
import { CalendarClock, AlertCircle, Book, CheckCircle, TrendingUp, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Dashboard: React.FC = () => {
  // Calculate aggregate stats
  const totalClasses = COURSES.reduce((acc, curr) => acc + curr.attendance.total, 0);
  const attendedClasses = COURSES.reduce((acc, curr) => acc + curr.attendance.attended, 0);
  const overallAttendance = Math.round((attendedClasses / totalClasses) * 100);
  const lowAttendanceCourses = COURSES.filter(c => c.attendance.percentage < 75);

  const pendingAssignments = ASSIGNMENTS.filter(a => a.status === 'pending');

  const data = [
    { name: 'Attended', value: attendedClasses },
    { name: 'Missed', value: totalClasses - attendedClasses },
  ];
  const COLORS = ['#3b82f6', '#e2e8f0'];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
        <div>
          <h2 className="text-2xl font-bold mb-2">Welcome back, Alex! 👋</h2>
          <p className="text-blue-100">You have <span className="font-semibold text-white">{pendingAssignments.length} pending assignments</span> and <span className="font-semibold text-white">2 classes</span> today.</p>
        </div>
        <div className="mt-4 md:mt-0 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
          <span className="text-sm font-medium">Current Semester: 5</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Overall Attendance</p>
              <h3 className={`text-3xl font-bold mt-1 ${overallAttendance < 75 ? 'text-red-500' : 'text-slate-800'}`}>
                {overallAttendance}%
              </h3>
            </div>
            <div className={`p-2 rounded-lg ${overallAttendance < 75 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="mt-4 h-16 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="100%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={30}
                    outerRadius={45}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Pending Tasks</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">{pendingAssignments.length}</h3>
            </div>
            <div className="p-2 bg-orange-50 text-orange-500 rounded-lg">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">2 due tomorrow</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">CGPA</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">3.8</h3>
            </div>
            <div className="p-2 bg-purple-50 text-purple-500 rounded-lg">
              <Book size={20} />
            </div>
          </div>
          <p className="text-xs text-green-500 mt-4 flex items-center">
            <TrendingUp size={12} className="mr-1" /> +0.2 from last sem
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
           <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium">Alerts</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">{lowAttendanceCourses.length}</h3>
            </div>
            <div className="p-2 bg-red-50 text-red-500 rounded-lg">
              <AlertCircle size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Courses below 75%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <CalendarClock className="mr-2 text-blue-500" size={20} />
              Today's Schedule
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View Full Timetable</button>
          </div>
          <div className="space-y-4">
            {COURSES.slice(0, 3).map((course, idx) => (
              <div key={course.id} className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors border border-slate-100">
                <div className="w-16 flex flex-col items-center justify-center border-r border-slate-200 pr-4">
                  <span className="text-sm font-bold text-slate-700">{['10:00', '13:00', '15:00'][idx]}</span>
                  <span className="text-xs text-slate-500">AM</span>
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="font-semibold text-slate-800">{course.name}</h4>
                  <p className="text-sm text-slate-500">{course.code} • {course.professor}</p>
                </div>
                <div className="px-3 py-1 bg-white rounded-full border border-slate-200 text-xs font-medium text-slate-600">
                  Room 30{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notices */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <AlertCircle className="mr-2 text-blue-500" size={20} />
            Notice Board
          </h3>
          <div className="space-y-4">
            {NOTICES.map((notice) => (
              <div key={notice.id} className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                    ${notice.category === 'academic' ? 'bg-blue-100 text-blue-600' : 
                      notice.category === 'event' ? 'bg-purple-100 text-purple-600' : 
                      'bg-orange-100 text-orange-600'}`}>
                    {notice.category}
                  </span>
                  <span className="text-xs text-slate-400">{notice.date}</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800 mb-1">{notice.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{notice.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;