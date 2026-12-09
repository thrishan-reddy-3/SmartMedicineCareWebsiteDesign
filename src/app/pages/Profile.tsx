import { useState } from "react";
import { useApp } from "../context/AppContext";
import { User, Mail, Phone, Calendar, Droplet, Edit, Save, Camera } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
  const { user, setUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    age: user?.age || 0,
    gender: user?.gender || 'Male',
    bloodGroup: user?.bloodGroup || 'O+',
  });

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        ...formData,
      });
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      age: user?.age || 0,
      gender: user?.gender || 'Male',
      bloodGroup: user?.bloodGroup || 'O+',
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-gray-900 mb-2">My Profile</h1>
          <p className="text-xl text-gray-600">Manage your personal information</p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="px-6 py-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Edit className="w-5 h-5" />
            Edit Profile
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-5xl shadow-xl">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-blue-500">
                <Camera className="w-5 h-5 text-blue-600" />
              </button>
            )}
          </div>
          <h2 className="text-3xl text-gray-900 mt-4">{user?.name}</h2>
          <p className="text-xl text-gray-600">{user?.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <User className="w-5 h-5 text-blue-600" />
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              />
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.name}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <Mail className="w-5 h-5 text-blue-600" />
              Email Address
            </label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              />
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.email}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <Phone className="w-5 h-5 text-blue-600" />
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              />
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.phone}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Age
            </label>
            {isEditing ? (
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              />
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.age} years</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <User className="w-5 h-5 text-blue-600" />
              Gender
            </label>
            {isEditing ? (
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.gender}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-lg text-gray-700 mb-2">
              <Droplet className="w-5 h-5 text-red-600" />
              Blood Group
            </label>
            {isEditing ? (
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            ) : (
              <p className="text-xl text-gray-900 px-4 py-4 bg-gray-50 rounded-xl">{user?.bloodGroup}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleSave}
              className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="px-8 py-4 bg-gray-200 text-gray-700 rounded-xl text-xl hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-8 text-white shadow-lg">
        <h2 className="text-2xl mb-4">Emergency Contact</h2>
        <p className="text-lg mb-4">
          In case of emergency, your caregivers will be notified automatically.
          Make sure to add your family members in the Caregivers section.
        </p>
        <button
          onClick={() => window.location.href = '/app/caregivers'}
          className="px-6 py-3 bg-white text-blue-600 rounded-xl text-lg hover:bg-gray-100 transition-colors"
        >
          Manage Caregivers
        </button>
      </div>
    </div>
  );
}
