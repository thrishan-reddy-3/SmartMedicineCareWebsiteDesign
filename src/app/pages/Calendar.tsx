import { useState } from "react";
import { useApp } from "../context/AppContext";
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, Clock } from "lucide-react";

export default function Calendar() {
  const { medicineLog } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const getDateLogs = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      .toISOString()
      .split('T')[0];
    return medicineLog.filter(log => log.date === dateStr);
  };

  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const selectedLogs = selectedDay ? getDateLogs(selectedDay) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-gray-900 mb-2">Medicine Calendar</h1>
          <p className="text-xl text-gray-600">Track your medicine history</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={previousMonth}
            className="p-3 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <h2 className="text-3xl text-gray-900">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>

          <button
            onClick={nextMonth}
            className="p-3 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-lg text-gray-600 p-3">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: startingDayOfWeek }, (_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const logs = getDateLogs(day);
            const taken = logs.filter(log => log.status === 'taken').length;
            const missed = logs.filter(log => log.status === 'missed').length;
            const pending = logs.filter(log => log.status === 'pending').length;

            const isToday = day === new Date().getDate() &&
              currentDate.getMonth() === new Date().getMonth() &&
              currentDate.getFullYear() === new Date().getFullYear();

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`aspect-square p-2 rounded-xl border-2 transition-all hover:shadow-lg ${
                  isToday
                    ? 'border-blue-500 bg-blue-50'
                    : selectedDay === day
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-lg text-gray-900 mb-1">{day}</div>
                <div className="flex flex-col gap-0.5">
                  {taken > 0 && (
                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-600">{taken}</span>
                    </div>
                  )}
                  {missed > 0 && (
                    <div className="flex items-center justify-center gap-1">
                      <XCircle className="w-3 h-3 text-red-600" />
                      <span className="text-xs text-red-600">{missed}</span>
                    </div>
                  )}
                  {pending > 0 && (
                    <div className="flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3 text-yellow-600" />
                      <span className="text-xs text-yellow-600">{pending}</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedDay && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-2xl text-gray-900 mb-6">
            Details for {currentDate.toLocaleDateString('en-US', { month: 'long' })} {selectedDay}
          </h2>

          {selectedLogs.length === 0 ? (
            <p className="text-center text-xl text-gray-500 py-8">No medicines scheduled for this day</p>
          ) : (
            <div className="space-y-4">
              {selectedLogs.map(log => (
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
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl text-gray-900 mb-1">{log.medicineName}</h3>
                      <p className="text-lg text-gray-600">Scheduled: {log.scheduledTime}</p>
                      {log.takenTime && (
                        <p className="text-base text-gray-500">Taken at: {log.takenTime}</p>
                      )}
                      {log.retryCount > 0 && (
                        <p className="text-base text-gray-500">Retry attempts: {log.retryCount}</p>
                      )}
                    </div>
                    <div>
                      {log.status === 'taken' && (
                        <div className="flex flex-col items-center">
                          <CheckCircle className="w-8 h-8 text-green-600" />
                          <span className="text-sm text-green-600 mt-1">Taken</span>
                        </div>
                      )}
                      {log.status === 'missed' && (
                        <div className="flex flex-col items-center">
                          <XCircle className="w-8 h-8 text-red-600" />
                          <span className="text-sm text-red-600 mt-1">Missed</span>
                        </div>
                      )}
                      {log.status === 'pending' && (
                        <div className="flex flex-col items-center">
                          <Clock className="w-8 h-8 text-yellow-600" />
                          <span className="text-sm text-yellow-600 mt-1">Pending</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-2xl text-gray-900 mb-4">Legend</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="text-lg text-gray-700">Taken</span>
          </div>
          <div className="flex items-center gap-3">
            <XCircle className="w-6 h-6 text-red-600" />
            <span className="text-lg text-gray-700">Missed</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-yellow-600" />
            <span className="text-lg text-gray-700">Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
}
