import { useApp } from "../context/AppContext";
import { Package, AlertTriangle, TrendingDown, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Inventory() {
  const { medicines, updateMedicine } = useApp();

  const lowStock = medicines.filter(med => med.stockCount < 10);
  const expiringSoon = medicines.filter(med => {
    if (!med.expiryDate) return false;
    const daysUntilExpiry = Math.floor(
      (new Date(med.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiry <= 30 && daysUntilExpiry >= 0;
  });

  const expired = medicines.filter(med => {
    if (!med.expiryDate) return false;
    return new Date(med.expiryDate) < new Date();
  });

  const stockData = medicines.map(med => ({
    name: med.name.substring(0, 10),
    stock: med.stockCount,
  })).sort((a, b) => a.stock - b.stock);

  const handleUpdateStock = (id: string, newStock: number) => {
    if (newStock >= 0) {
      updateMedicine(id, { stockCount: newStock });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-xl text-gray-600">Track your medicine stock and expiry dates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-yellow-600">{lowStock.length}</span>
          </div>
          <p className="text-lg text-gray-700">Low Stock Items</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-orange-600">{expiringSoon.length}</span>
          </div>
          <p className="text-lg text-gray-700">Expiring Soon</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl text-red-600">{expired.length}</span>
          </div>
          <p className="text-lg text-gray-700">Expired</p>
        </div>
      </div>

      {(lowStock.length > 0 || expiringSoon.length > 0 || expired.length > 0) && (
        <div className="space-y-4">
          {expired.length > 0 && (
            <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-6">
              <h2 className="text-2xl text-red-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Expired Medicines - Dispose Safely
              </h2>
              <div className="space-y-3">
                {expired.map(med => (
                  <div key={med.id} className="bg-white rounded-xl p-4 border border-red-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl text-gray-900">{med.name}</h3>
                        <p className="text-lg text-gray-600">Expired on: {new Date(med.expiryDate).toLocaleDateString()}</p>
                      </div>
                      <span className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-base">EXPIRED</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {expiringSoon.length > 0 && (
            <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-6">
              <h2 className="text-2xl text-orange-900 mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6" />
                Expiring Soon (Within 30 Days)
              </h2>
              <div className="space-y-3">
                {expiringSoon.map(med => {
                  const daysUntilExpiry = Math.floor(
                    (new Date(med.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                  );
                  return (
                    <div key={med.id} className="bg-white rounded-xl p-4 border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl text-gray-900">{med.name}</h3>
                          <p className="text-lg text-gray-600">
                            Expires on: {new Date(med.expiryDate).toLocaleDateString()} ({daysUntilExpiry} days)
                          </p>
                        </div>
                        <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg text-base">
                          {daysUntilExpiry} DAYS
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {lowStock.length > 0 && (
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-6">
              <h2 className="text-2xl text-yellow-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Low Stock - Reorder Soon
              </h2>
              <div className="space-y-3">
                {lowStock.map(med => (
                  <div key={med.id} className="bg-white rounded-xl p-4 border border-yellow-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl text-gray-900">{med.name}</h3>
                        <p className="text-lg text-gray-600">Current stock: {med.stockCount} {med.type.toLowerCase()}(s)</p>
                      </div>
                      <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg text-base">LOW STOCK</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-2xl text-gray-900 mb-6">Stock Levels</h2>
        {stockData.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="stock" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-8 text-gray-500">No medicines in inventory</div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-2xl text-gray-900 mb-6">All Medicines</h2>
        <div className="space-y-4">
          {medicines.map(med => (
            <div key={med.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl text-gray-900 mb-2">{med.name}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <p className="text-sm text-gray-500">Current Stock</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateStock(med.id, med.stockCount - 1)}
                          className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors text-lg"
                        >
                          -
                        </button>
                        <span className="text-lg text-gray-900 min-w-[3rem] text-center">{med.stockCount}</span>
                        <button
                          onClick={() => handleUpdateStock(med.id, med.stockCount + 1)}
                          className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors text-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <p className="text-lg text-gray-900">{med.type}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Expiry Date</p>
                      <p className="text-lg text-gray-900">
                        {med.expiryDate ? new Date(med.expiryDate).toLocaleDateString() : 'Not set'}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  {med.stockCount < 10 && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm">Low Stock</span>
                  )}
                  {med.expiryDate && new Date(med.expiryDate) < new Date() && (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm">Expired</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {medicines.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No medicines in inventory</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
