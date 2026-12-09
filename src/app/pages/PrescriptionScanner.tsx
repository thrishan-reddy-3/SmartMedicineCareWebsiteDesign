import { useState } from "react";
import { useNavigate } from "react-router";
import { ScanLine, Upload, Camera, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function PrescriptionScanner() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);

    setTimeout(() => {
      const mockData = {
        medicines: [
          {
            name: 'Metformin',
            dosage: '500mg',
            type: 'Tablet',
            frequency: 'Twice daily',
            duration: '30 days',
            notes: 'Take with meals'
          },
          {
            name: 'Amlodipine',
            dosage: '5mg',
            type: 'Tablet',
            frequency: 'Once daily',
            duration: '30 days',
            notes: 'Take in the morning'
          },
        ],
        doctorName: 'Dr. Sharma',
        date: new Date().toLocaleDateString(),
      };

      setScannedData(mockData);
      setScanning(false);
      toast.success('Prescription scanned successfully!');
    }, 2000);
  };

  const handleAddToMedicines = () => {
    toast.success('Medicines added successfully!');
    navigate('/app/medicines');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl text-gray-900 mb-2">AI Prescription Scanner</h1>
        <p className="text-xl text-gray-600">Upload your prescription for automatic medicine entry</p>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center flex-shrink-0">
            <ScanLine className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl mb-3">How It Works</h2>
            <ul className="space-y-2 text-lg">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                Upload a photo of your prescription
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                AI scans and extracts medicine details
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                Review and confirm the information
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                Medicines are automatically added to your list
              </li>
            </ul>
          </div>
        </div>
      </div>

      {!scannedData && !scanning && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Upload className="w-12 h-12 text-purple-600" />
            </div>

            <h2 className="text-3xl text-gray-900 mb-4">Upload Prescription</h2>
            <p className="text-xl text-gray-600 mb-8">
              Take a clear photo of your prescription or upload an existing image
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <label className="px-8 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-3">
                <Upload className="w-6 h-6" />
                Upload Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <label className="px-8 py-5 bg-white border-2 border-purple-500 text-purple-600 rounded-xl text-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-3">
                <Camera className="w-6 h-6" />
                Take Photo
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-xl text-gray-900 mb-3">Tips for Best Results</h3>
              <ul className="space-y-2 text-lg text-gray-700 text-left max-w-2xl mx-auto">
                <li>• Ensure good lighting and clear image quality</li>
                <li>• Place prescription on a flat surface</li>
                <li>• Avoid shadows and glare</li>
                <li>• Make sure all text is visible and readable</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {scanning && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <ScanLine className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl text-gray-900 mb-4">Scanning Prescription...</h2>
            <p className="text-xl text-gray-600">AI is analyzing your prescription</p>
            <div className="mt-8">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full animate-pulse" style={{ width: '70%' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {scannedData && (
        <div className="space-y-6">
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl text-green-900">Scan Complete!</h2>
            </div>
            <p className="text-lg text-gray-700">
              Found {scannedData.medicines.length} medicine(s) in your prescription.
              Please review and confirm the details below.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="mb-6">
              <h3 className="text-xl text-gray-600">Prescribed by</h3>
              <p className="text-2xl text-gray-900">{scannedData.doctorName}</p>
              <p className="text-lg text-gray-600">Date: {scannedData.date}</p>
            </div>

            <h3 className="text-2xl text-gray-900 mb-4">Scanned Medicines</h3>
            <div className="space-y-4">
              {scannedData.medicines.map((med: any, index: number) => (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-2xl text-gray-900 mb-2">{med.name}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-gray-500">Dosage</p>
                          <p className="text-lg text-gray-900">{med.dosage}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Type</p>
                          <p className="text-lg text-gray-900">{med.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Frequency</p>
                          <p className="text-lg text-gray-900">{med.frequency}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Duration</p>
                          <p className="text-lg text-gray-900">{med.duration}</p>
                        </div>
                      </div>
                      {med.notes && (
                        <div className="mt-3 bg-blue-50 rounded-lg p-3">
                          <p className="text-sm text-gray-500">Notes</p>
                          <p className="text-base text-gray-900">{med.notes}</p>
                        </div>
                      )}
                    </div>
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Please Review Carefully</h3>
                <p className="text-lg text-gray-700">
                  AI scanning is not 100% accurate. Please verify all medicine details match your prescription
                  before confirming. You can edit the details in the Medicine Management section after adding.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToMedicines}
              className="flex-1 py-5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-6 h-6" />
              Confirm & Add Medicines
            </button>
            <button
              onClick={() => setScannedData(null)}
              className="px-8 py-5 bg-gray-200 text-gray-700 rounded-xl text-xl hover:bg-gray-300 transition-colors"
            >
              Scan Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
