import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Volume2, Bell, Globe, Type, Eye, Save } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const { settings, updateSettings } = useApp();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(localSettings);
    toast.success('Settings saved successfully!');
  };

  const testReminder = () => {
    const audio = new Audio();
    audio.src = "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLXiTYIG2i76+eeTBELUKbk77ZjGwY5kdXzzHkrBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBQ==";
    audio.play().catch(() => {});
    toast.success('Reminder sound played!');
  };

  const testVoice = () => {
    if ('speechSynthesis' in window) {
      const texts = {
        english: "It's time to take your medicine",
        kannada: "ನಿಮ್ಮ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯವಾಗಿದೆ",
        hindi: "आपकी दवा लेने का समय हो गया है",
      };

      const text = texts[localSettings.language];
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = localSettings.language === 'kannada' ? 'kn-IN' : localSettings.language === 'hindi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
      toast.success('Voice reminder played!');
    } else {
      toast.error('Voice synthesis not supported on this device');
    }
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          toast.success('Notification permission granted!');
          new Notification('Smart Medicine Care', {
            body: 'You will now receive medicine reminders',
          });
        } else {
          toast.error('Notification permission denied');
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl text-gray-900 mb-2">Settings</h1>
        <p className="text-xl text-gray-600">Customize your experience</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Globe className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-2xl text-gray-900">Language & Voice</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg text-gray-700 mb-3">Language</label>
            <select
              value={localSettings.language}
              onChange={(e) => setLocalSettings({ ...localSettings, language: e.target.value as any })}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
            >
              <option value="english">English</option>
              <option value="kannada">ಕನ್ನಡ (Kannada)</option>
              <option value="hindi">हिंदी (Hindi)</option>
            </select>
            <p className="mt-2 text-base text-gray-500">
              Voice reminders will be in the selected language
            </p>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">Voice Reminders</h3>
              <p className="text-base text-gray-600">Enable voice announcements for medicine reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.voiceEnabled}
                onChange={(e) => setLocalSettings({ ...localSettings, voiceEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <button
            onClick={testVoice}
            className="w-full py-4 bg-blue-100 text-blue-600 rounded-xl text-lg hover:bg-blue-200 transition-colors flex items-center justify-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            Test Voice Reminder
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Bell className="w-6 h-6 text-green-600" />
          </div>
          <h2 className="text-2xl text-gray-900">Notifications</h2>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">Push Notifications</h3>
              <p className="text-base text-gray-600">Receive browser notifications for medicine reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.notifications}
                onChange={(e) => setLocalSettings({ ...localSettings, notifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <button
            onClick={requestNotificationPermission}
            className="w-full py-4 bg-green-100 text-green-600 rounded-xl text-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2"
          >
            <Bell className="w-5 h-5" />
            Enable Browser Notifications
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
            <Volume2 className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-2xl text-gray-900">Sound</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg text-gray-700 mb-3">Reminder Sound</label>
            <select
              value={localSettings.reminderSound}
              onChange={(e) => setLocalSettings({ ...localSettings, reminderSound: e.target.value })}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none"
            >
              <option value="default">Default Bell</option>
              <option value="chime">Gentle Chime</option>
              <option value="beep">Simple Beep</option>
              <option value="melody">Soft Melody</option>
            </select>
          </div>

          <button
            onClick={testReminder}
            className="w-full py-4 bg-purple-100 text-purple-600 rounded-xl text-lg hover:bg-purple-200 transition-colors flex items-center justify-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            Test Reminder Sound
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Eye className="w-6 h-6 text-orange-600" />
          </div>
          <h2 className="text-2xl text-gray-900">Accessibility</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg text-gray-700 mb-3">Font Size</label>
            <div className="grid grid-cols-3 gap-3">
              {(['normal', 'large', 'xlarge'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setLocalSettings({ ...localSettings, fontSize: size })}
                  className={`py-4 rounded-xl text-lg transition-all ${
                    localSettings.fontSize === size
                      ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {size === 'normal' && 'Normal'}
                  {size === 'large' && 'Large'}
                  {size === 'xlarge' && 'X-Large'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">High Contrast Mode</h3>
              <p className="text-base text-gray-600">Increase contrast for better visibility</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localSettings.highContrast}
                onChange={(e) => setLocalSettings({ ...localSettings, highContrast: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="w-full py-5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
      >
        <Save className="w-6 h-6" />
        Save Settings
      </button>
    </div>
  );
}
