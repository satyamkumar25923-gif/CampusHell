import React from 'react';
import { COURSES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { AlertTriangle, BookOpen, GraduationCap } from 'lucide-react';

const Academics: React.FC = () => {
  const attendanceData = COURSES.map(c => ({
    name: c.code,
    attendance: c.attendance.percentage,
    fullMark: 100,
  }));

  const gradeData = COURSES.map(c => {
    let score = 0;
    switch(c.grade) {
      case 'A': score = 95; break;
      case 'A-': score = 90; break;
      case 'B+': score = 85; break;
      case 'B': score = 80; break;
      case 'C': score = 70; break;
      default: score = 60;
    }
    return { subject: c.code, A: score, fullMark: 100 };
  });

  return (
    <div className="space-y-6">
       <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
            <GraduationCap className="mr-2 text-blue-600" />
            Performance Analytics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-80">
              <h3 className="text-sm font-semibold text-slate-500 mb-4 text-center">Semester Grades Radar</h3>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={gradeData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Student" dataKey="A" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="h-80">
              <h3 className="text-sm font-semibold text-slate-500 mb-4 text-center">Attendance per Subject (%)</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#f1f5f9'}}
                  />
                  <Bar dataKey="attendance" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
       </div>

       <div className="grid grid-cols-1 gap-6">
         {COURSES.map(course => {
           const isLowAttendance = course.attendance.percentage < 75;
           const classesToAttend = Math.ceil(((0.75 * course.attendance.total) - course.attendance.attended) / 0.25);
           
           return (
             <div key={course.id} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center transition-all hover:shadow-md">
               <div className="flex-1 mb-4 md:mb-0">
                 <div className="flex items-center mb-1">
                   <h3 className="text-lg font-bold text-slate-800 mr-3">{course.name}</h3>
                   <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs font-mono">{course.code}</span>
                 </div>
                 <p className="text-slate-500 text-sm mb-2">{course.professor} • {course.credits} Credits</p>
                 <div className="flex items-center space-x-4">
                    <span className={`text-sm font-bold px-2 py-1 rounded ${
                      course.grade.startsWith('A') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      Grade: {course.grade}
                    </span>
                 </div>
               </div>

               <div className="w-full md:w-1/3 flex flex-col items-center md:items-end">
                  <div className="flex items-center mb-2">
                    <span className="text-sm text-slate-500 mr-2">Attendance</span>
                    <span className={`text-2xl font-bold ${isLowAttendance ? 'text-red-600' : 'text-slate-800'}`}>
                      {course.attendance.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2">
                    <div 
                      className={`h-2.5 rounded-full ${isLowAttendance ? 'bg-red-500' : 'bg-blue-500'}`} 
                      style={{ width: `${course.attendance.percentage}%` }}
                    ></div>
                  </div>
                  {isLowAttendance ? (
                    <div className="flex items-center text-xs text-red-600 bg-red-50 px-2 py-1 rounded-lg">
                      <AlertTriangle size={12} className="mr-1" />
                      Attend next {classesToAttend > 0 ? classesToAttend : 1} classes to reach 75%
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400">
                      {course.attendance.attended} / {course.attendance.total} classes attended
                    </div>
                  )}
               </div>
             </div>
           );
         })}
       </div>
    </div>
  );
};

export default Academics;