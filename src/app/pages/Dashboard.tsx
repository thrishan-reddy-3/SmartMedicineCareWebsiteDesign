import { useApp } from "../context/AppContext";
import { Pill, CheckCircle, XCircle, Clock, TrendingUp, AlertTriangle, Calendar as CalendarIcon, Plus } from "lucide-react";
import { useNavigate } from "react-router";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user, medicines, medicineLog, setPendingReminder, addMedicineLog } = useApp();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const today = now.toISOString().split('T')[0];

      medicines.forEach(medicine => {
        medicine.reminderTimes.forEach(time => {
          const [hour, minute] = time.split(':').map(Number);

          if (currentHour === hour && currentMinute === minute) {
            const existingLog = medicineLog.find(
              log => log.medicineId === medicine.id &&
                     log.scheduledTime === time &&
                     log.date === today
            );

            if (!existingLog) {
              const newLog = {
                medicineId: medicine.id,
                medicineName: medicine.name,
                scheduledTime: time,
                status: 'pending' as const,
                date: today,
                retryCount: 0,
              };
              addMedicineLog(newLog);
              setPendingReminder({...newLog, id: Date.now().toString()});
            }
          }
        });
      });
    };

    const interval = setInterval(checkReminders, 60000);
    checkReminders();

    return () => clearInterval(interval);
  }, [medicines, medicineLog]);

  const today = new Date().toISOString().split('T')[0];
  const todayLogs = medicineLog.filter(log => log.date === today);
  const takenToday = todayLogs.filter(log => log.status === 'taken').length;
  const missedToday = todayLogs.filter(log => log.status === 'missed').length;
  const pendingToday = todayLogs.filter(log => log.status === 'pending').length;

  const totalScheduled = todayLogs.length;
  const adherenceRate = totalScheduled > 0 ? Math.round((takenToday / totalScheduled) * 100) : 100;

  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    const logs = medicineLog.filter(log => log.date === dateStr);
    const taken = logs.filter(log => log.status === 'taken').length;
    const total = logs.length;

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      adherence: total > 0 ? Math.round((taken / total) * 100) : 0,
    };
  });

  const pieData = [
    { name: 'Taken', value: takenToday, color: '#10b981' },
    { name: 'Missed', value: missedToday, color: '#ef4444' },
    { name: 'Pending', value: pendingToday, color: '#f59e0b' },
  ].filter(item => item.value > 0);

  const upcomingReminders = medicines.flatMap(medicine =>
    medicine.reminderTimes.map(time => ({
      medicine: medicine.name,
      time,
      dosage: medicine.dosage,
    }))
  ).sort((a, b) => a.time.localeCompare(b.time)).slice(0, 5);

  const lowStock = medicines.filter(med => med.stockCount < 10);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-gray-900 mb-2">Dashboard</h1>
          <p className="text-xl text-gray-600">
            {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-2xl text-blue-600">{currentTime.toLocaleTimeString()}</p>
        </div>
        <button
          onClick={() => navigate('/app/medicines')}
          className="px-6 py-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Medicine
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-green-600">{takenToday}</span>
          </div>
          <p className="text-lg text-gray-700">Taken Today</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center">
              <XCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-red-600">{missedToday}</span>
          </div>
          <p className="text-lg text-gray-700">Missed Today</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-yellow-600">{pendingToday}</span>
          </div>
          <p className="text-lg text-gray-700">Pending Today</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-blue-600">{adherenceRate}%</span>
          </div>
          <p className="text-lg text-gray-700">Adherence Rate</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
            <Pill className="w-6 h-6 text-blue-600" />
            Today's Medicines
          </h2>

          {todayLogs.length === 0 ? (
            <div className="text-center py-8">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No medicines scheduled for today</p>
              <button
                onClick={() => navigate('/app/medicines')}
                className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
              >
                Add Medicine
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {todayLogs.map((log) => (
                <div
                  key={log.id}
                  className={`p-4 rounded-xl border-2 ${
                    log.status === 'taken'
                      ? 'bg-green-50 border-green-200'
                      : log.status === 'missed'
                      ? 'bg-red-50 border-red-200'
                      : 'bg-yellow-50 border-yellow-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl text-gray-900">{log.medicineName}</h3>
                      <p className="text-lg text-gray-600">Scheduled: {log.scheduledTime}</p>
                      {log.takenTime && (
                        <p className="text-sm text-gray-500">Taken at: {log.takenTime}</p>
                      )}
                    </div>
                    <div>
                      {log.status === 'taken' && <CheckCircle className="w-8 h-8 text-green-600" />}
                      {log.status === 'missed' && <XCircle className="w-8 h-8 text-red-600" />}
                      {log.status === 'pending' && <Clock className="w-8 h-8 text-yellow-600" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h2 className="text-2xl text-gray-900 mb-6">Today's Summary</h2>

          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8 text-gray-500">No data available</div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
        <h2 className="text-2xl text-gray-900 mb-6">Weekly Adherence Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="adherence" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            Upcoming Reminders
          </h2>
          <div className="space-y-3">
            {upcomingReminders.map((reminder, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div>
                  <h3 className="text-lg text-gray-900">{reminder.medicine}</h3>
                  <p className="text-base text-gray-600">{reminder.dosage}</p>
                </div>
                <div className="text-xl text-blue-600">{reminder.time}</div>
              </div>
            ))}
            {upcomingReminders.length === 0 && (
              <p className="text-center text-gray-500 py-4">No upcoming reminders</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            Alerts
          </h2>
          <div className="space-y-3">
            {lowStock.map((med) => (
              <div key={med.id} className="p-4 bg-red-50 rounded-xl border border-red-200">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg text-gray-900">Low Stock: {med.name}</h3>
                    <p className="text-base text-gray-600">Only {med.stockCount} tablets remaining</p>
                  </div>
                </div>
              </div>
            ))}
            {missedToday > 0 && (
              <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg text-gray-900">Missed Medicines Today</h3>
                    <p className="text-base text-gray-600">You have {missedToday} missed medicine(s) today</p>
                  </div>
                </div>
              </div>
            )}
            {lowStock.length === 0 && missedToday === 0 && (
              <p className="text-center text-green-600 py-4">All good! No alerts</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
