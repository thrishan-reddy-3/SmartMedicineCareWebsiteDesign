import { useApp } from "../context/AppContext";
import { TrendingUp, Activity, Calendar, Award } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Analytics() {
  const { medicineLog } = useApp();

  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dateStr = date.toISOString().split('T')[0];
    const logs = medicineLog.filter(log => log.date === dateStr);
    const taken = logs.filter(log => log.status === 'taken').length;
    const total = logs.length;

    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      adherence: total > 0 ? Math.round((taken / total) * 100) : 0,
      taken,
      missed: logs.filter(log => log.status === 'missed').length,
    };
  });

  const weeklyData = Array.from({ length: 4 }, (_, i) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - ((3 - i) * 7 + 7));
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 7);

    const logs = medicineLog.filter(log => {
      const logDate = new Date(log.date);
      return logDate >= startDate && logDate < endDate;
    });

    const taken = logs.filter(log => log.status === 'taken').length;
    const total = logs.length;

    return {
      week: `Week ${i + 1}`,
      adherence: total > 0 ? Math.round((taken / total) * 100) : 0,
    };
  });

  const totalLogs = medicineLog.length;
  const totalTaken = medicineLog.filter(log => log.status === 'taken').length;
  const totalMissed = medicineLog.filter(log => log.status === 'missed').length;
  const overallAdherence = totalLogs > 0 ? Math.round((totalTaken / totalLogs) * 100) : 0;

  const statusData = [
    { name: 'Taken', value: totalTaken, color: '#10b981' },
    { name: 'Missed', value: totalMissed, color: '#ef4444' },
  ].filter(item => item.value > 0);

  const currentStreak = () => {
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const logs = medicineLog.filter(log => log.date === dateStr);

      if (logs.length === 0) continue;

      const allTaken = logs.every(log => log.status === 'taken');
      if (allTaken) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const streak = currentStreak();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl text-gray-900 mb-2">Analytics & Insights</h1>
        <p className="text-xl text-gray-600">Track your health journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-blue-600">{overallAdherence}%</span>
          </div>
          <p className="text-lg text-gray-700">Overall Adherence</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
              <Activity className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-green-600">{totalTaken}</span>
          </div>
          <p className="text-lg text-gray-700">Total Taken</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-purple-600">{totalLogs}</span>
          </div>
          <p className="text-lg text-gray-700">Total Scheduled</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center">
              <Award className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-yellow-600">{streak}</span>
          </div>
          <p className="text-lg text-gray-700">Day Streak</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-2xl text-gray-900 mb-6">30-Day Adherence Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={last30Days}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="adherence" stroke="#3b82f6" strokeWidth={3} name="Adherence %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-2xl text-gray-900 mb-6">Weekly Adherence</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="adherence" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-2xl text-gray-900 mb-6">Status Distribution</h2>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-gray-500">
              No data available
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-2xl text-gray-900 mb-6">Daily Performance (Last 30 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={last30Days}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="taken" fill="#10b981" name="Taken" radius={[8, 8, 0, 0]} />
            <Bar dataKey="missed" fill="#ef4444" name="Missed" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {streak > 0 && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-8 text-center shadow-lg">
          <h2 className="text-3xl text-white mb-3">Congratulations!</h2>
          <p className="text-2xl text-white mb-2">
            You're on a {streak}-day streak of perfect adherence!
          </p>
          <p className="text-xl text-white/90">Keep up the excellent work!</p>
        </div>
      )}
    </div>
  );
}
