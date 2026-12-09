import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Plus, Pill, Edit, Trash2, X, Calendar, Clock, FileText, Package } from "lucide-react";
import { toast } from "sonner";
import { t } from "../translations";

export default function MedicineManagement() {
  const { medicines, addMedicine, updateMedicine, deleteMedicine, settings } = useApp();
  const lang = settings.language;

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [type, setType] = useState('Tablet');
  const [notes, setNotes] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [reminderTimes, setReminderTimes] = useState<string[]>(['09:00']);
  const [stockCount, setStockCount] = useState(30);
  const [expiryDate, setExpiryDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const medicineData = {
      name,
      dosage,
      type,
      notes,
      startDate,
      endDate,
      reminderTimes,
      stockCount,
      expiryDate,
    };

    console.log("📝 Submitting medicine:", medicineData);

    if (editingId) {
      updateMedicine(editingId, medicineData);
      toast.success('✅ Medicine updated successfully!', { duration: 3000 });
    } else {
      addMedicine(medicineData);
      toast.success('✅ Medicine added successfully!', { duration: 3000 });
    }

    resetForm();
  };

  const handleEdit = (medicine: typeof medicines[0]) => {
    console.log("✏️ Editing medicine:", medicine);
    setEditingId(medicine.id);
    setName(medicine.name);
    setDosage(medicine.dosage);
    setType(medicine.type);
    setNotes(medicine.notes);
    setStartDate(medicine.startDate);
    setEndDate(medicine.endDate);
    setReminderTimes(medicine.reminderTimes);
    setStockCount(medicine.stockCount);
    setExpiryDate(medicine.expiryDate);
    setShowForm(true);
  };

  const handleDelete = (id: string, medicineName: string) => {
    if (confirm(`Are you sure you want to delete ${medicineName}?`)) {
      deleteMedicine(id);
      toast.success('🗑️ Medicine deleted successfully!');
    }
  };

  const resetForm = () => {
    setName('');
    setDosage('');
    setType('Tablet');
    setNotes('');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate('');
    setReminderTimes(['09:00']);
    setStockCount(30);
    setExpiryDate('');
    setEditingId(null);
    setShowForm(false);
  };

  const addReminderTime = () => {
    setReminderTimes([...reminderTimes, '12:00']);
  };

  const updateReminderTime = (index: number, value: string) => {
    const newTimes = [...reminderTimes];
    newTimes[index] = value;
    setReminderTimes(newTimes);
  };

  const removeReminderTime = (index: number) => {
    if (reminderTimes.length > 1) {
      setReminderTimes(reminderTimes.filter((_, i) => i !== index));
    }
  };

  const loadDemoData = () => {
    console.log("🎯 Loading demo data...");

    const demoMedicines = [
      {
        name: 'Aspirin',
        dosage: '100mg',
        type: 'Tablet',
        notes: 'Take with food',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        reminderTimes: ['08:00', '20:00'],
        stockCount: 50,
        expiryDate: '2025-12-31',
      },
      {
        name: 'Metformin',
        dosage: '500mg',
        type: 'Tablet',
        notes: 'For diabetes',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        reminderTimes: ['09:00', '21:00'],
        stockCount: 30,
        expiryDate: '2025-10-15',
      },
      {
        name: 'Vitamin D',
        dosage: '1000 IU',
        type: 'Capsule',
        notes: 'Take in morning',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        reminderTimes: ['08:30'],
        stockCount: 60,
        expiryDate: '2026-03-20',
      },
    ];

    demoMedicines.forEach((med, index) => {
      setTimeout(() => {
        addMedicine(med);
      }, index * 100);
    });

    toast.success('🎉 Demo medicines added successfully!', { duration: 3000 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-gray-900 mb-2">{t(lang, "medicineManagement")}</h1>
          <p className="text-xl text-gray-600">{t(lang, "manageMedicines")}</p>
        </div>
        <div className="flex gap-3">
          {medicines.length === 0 && (
            <button
              onClick={loadDemoData}
              className="px-6 py-4 bg-purple-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 hover:bg-purple-600"
            >
              <Pill className="w-5 h-5" />
              Load Demo Data
            </button>
          )}
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            {t(lang, "addMedicine")}
          </button>
        </div>
      </div>

      {medicines.length === 0 && !showForm && (
        <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 rounded-2xl p-8">
          <div className="text-center">
            <Pill className="w-20 h-20 text-blue-500 mx-auto mb-4" />
            <h3 className="text-3xl text-gray-900 mb-4">🏥 Welcome to Medicine Management!</h3>
            <p className="text-xl text-gray-700 mb-6">
              This is where you manage all your medicines. Click "Add Medicine" to get started, or try the demo data to see how it works.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="bg-white rounded-xl p-4 border border-blue-200">
                <p className="text-lg text-gray-700">✅ Add medicine name, dosage, and type</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-blue-200">
                <p className="text-lg text-gray-700">✅ Set multiple reminder times per day</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-blue-200">
                <p className="text-lg text-gray-700">✅ Track stock count and expiry dates</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-blue-200">
                <p className="text-lg text-gray-700">✅ Get automatic reminders at scheduled times</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl text-gray-900">
                {editingId ? `${t(lang, "edit")} ${t(lang, "medicines")}` : t(lang, "addMedicine")}
              </h2>
              <button
                onClick={resetForm}
                type="button"
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xl text-gray-900 mb-3">{t(lang, "medicineName")} *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aspirin"
                  className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "dosage")} *</label>
                  <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="e.g., 100mg"
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "type")} *</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Tablet">Tablet</option>
                    <option value="Capsule">Capsule</option>
                    <option value="Syrup">Syrup</option>
                    <option value="Injection">Injection</option>
                    <option value="Drops">Drops</option>
                    <option value="Inhaler">Inhaler</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "stockCount")}</label>
                  <input
                    type="number"
                    value={stockCount}
                    onChange={(e) => setStockCount(parseInt(e.target.value) || 0)}
                    placeholder="30"
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "expiryDate")}</label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "startDate")} *</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xl text-gray-900 mb-3">{t(lang, "endDate")}</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xl text-gray-900 mb-3">{t(lang, "reminderTimes")} *</label>
                <div className="space-y-3">
                  {reminderTimes.map((time, index) => (
                    <div key={index} className="flex gap-3">
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => updateReminderTime(index, e.target.value)}
                        className="flex-1 px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none"
                        required
                      />
                      {reminderTimes.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeReminderTime(index)}
                          className="px-6 py-5 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-6 h-6" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addReminderTime}
                    className="px-6 py-4 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors text-lg flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    {t(lang, "addReminderTime")}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xl text-gray-900 mb-3">{t(lang, "notes")}</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special instructions..."
                  rows={4}
                  className="w-full px-6 py-5 border-2 border-gray-300 rounded-xl text-xl focus:border-blue-500 focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-6 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-2xl text-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  💾 {editingId ? `${t(lang, "save")} ${t(lang, "medicines")}` : t(lang, "addMedicine")}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-10 py-6 bg-gray-200 text-gray-700 rounded-2xl text-2xl hover:bg-gray-300 transition-colors"
                >
                  {t(lang, "cancel")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {medicines.length === 0 && !showForm ? null : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicines.map((medicine) => (
            <div key={medicine.id} className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                  <Pill className="w-7 h-7 text-white" />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(medicine)}
                    className="p-3 hover:bg-blue-100 rounded-xl transition-colors"
                  >
                    <Edit className="w-6 h-6 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(medicine.id, medicine.name)}
                    className="p-3 hover:bg-red-100 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-6 h-6 text-red-600" />
                  </button>
                </div>
              </div>

              <h3 className="text-2xl text-gray-900 mb-2">{medicine.name}</h3>
              <p className="text-xl text-gray-600 mb-4">{medicine.dosage} - {medicine.type}</p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <span className="text-lg">
                    {medicine.reminderTimes.length} reminder(s): {medicine.reminderTimes.join(', ')}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Package className="w-6 h-6 text-green-600" />
                  <span className="text-lg">
                    Stock: {medicine.stockCount}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="w-6 h-6 text-purple-600" />
                  <span className="text-lg">
                    {medicine.startDate}
                  </span>
                </div>

                {medicine.notes && (
                  <div className="flex items-start gap-3 text-gray-700">
                    <FileText className="w-6 h-6 text-gray-600 flex-shrink-0 mt-1" />
                    <span className="text-lg">{medicine.notes}</span>
                  </div>
                )}

                {medicine.stockCount < 10 && (
                  <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
                    <p className="text-lg text-red-700">⚠️ Low stock! Only {medicine.stockCount} remaining</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
