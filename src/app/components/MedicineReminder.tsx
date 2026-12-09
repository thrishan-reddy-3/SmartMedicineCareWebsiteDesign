import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { Pill, AlertCircle, CheckCircle, X, Volume2 } from "lucide-react";
import { toast } from "sonner";

export default function MedicineReminder() {
  const { pendingReminder, updateMedicineLog, setPendingReminder, settings, caregivers } = useApp();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (pendingReminder && settings.notifications) {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Medicine Reminder", {
          body: `Time to take ${pendingReminder.medicineName} - ${pendingReminder.scheduledTime}`,
          icon: "/medicine-icon.png",
        });
      }

      playReminderSound();
      speakReminder();
    }
  }, [pendingReminder]);

  const playReminderSound = () => {
    const audio = new Audio();
    audio.src = "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLXiTYIG2i76+eeTBELUKbk77ZjGwY5kdXzzHkrBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBSh+zO/ekkALGGS56OyqVxQLTKXh8bllHAU2jdXyzn0pBQ==";
    audio.play().catch(() => {});
  };

  const speakReminder = () => {
    if (settings.voiceEnabled && 'speechSynthesis' in window) {
      const text = getVoiceText();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = settings.language === 'kannada' ? 'kn-IN' : settings.language === 'hindi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const getVoiceText = () => {
    if (!pendingReminder) return '';

    const texts = {
      english: `It's time to take your medicine ${pendingReminder.medicineName}`,
      kannada: `ನಿಮ್ಮ ಔಷಧಿ ${pendingReminder.medicineName} ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯವಾಗಿದೆ`,
      hindi: `आपकी दवा ${pendingReminder.medicineName} लेने का समय हो गया है`,
    };

    return texts[settings.language] || texts.english;
  };

  const handleNotYet = () => {
    if (!pendingReminder) return;

    const newRetryCount = retryCount + 1;
    setRetryCount(newRetryCount);

    if (newRetryCount >= 3) {
      updateMedicineLog(pendingReminder.id, { status: 'missed' });

      caregivers.forEach(caregiver => {
        toast.error(`Alert sent to ${caregiver.name}: ${pendingReminder.medicineName} was missed at ${pendingReminder.scheduledTime}`, {
          duration: 5000,
        });
      });

      toast.error(`Medicine missed: ${pendingReminder.medicineName}`, {
        description: "Caregiver has been notified",
        duration: 5000,
      });

      setPendingReminder(null);
      setRetryCount(0);
    } else {
      toast.warning(`Reminder will retry in 5 minutes (Attempt ${newRetryCount}/3)`, {
        duration: 4000,
      });

      setTimeout(() => {
        if (settings.notifications) {
          playReminderSound();
          speakReminder();
        }
      }, 5 * 60 * 1000);
    }
  };

  const handleYesTook = () => {
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    if (!pendingReminder) return;

    updateMedicineLog(pendingReminder.id, {
      status: 'taken',
      takenTime: new Date().toLocaleTimeString(),
    });

    toast.success(`Great job! ${pendingReminder.medicineName} marked as taken`, {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      duration: 3000,
    });

    setPendingReminder(null);
    setShowConfirmation(false);
    setRetryCount(0);
  };

  const handleCancelConfirmation = () => {
    setShowConfirmation(false);
  };

  if (!pendingReminder) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 animate-in zoom-in duration-300">
        {!showConfirmation ? (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center animate-pulse shadow-xl">
                <Pill className="w-12 h-12 text-white" />
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mb-4">
              <Volume2 className="w-8 h-8 text-blue-500 animate-pulse" />
              <h2 className="text-4xl text-gray-900">Medicine Reminder!</h2>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 mb-6 border-2 border-blue-200">
              <p className="text-2xl text-gray-700 mb-3">Time to take your medicine:</p>
              <h3 className="text-5xl text-blue-600 mb-3">{pendingReminder.medicineName}</h3>
              <p className="text-3xl text-gray-600">Scheduled: {pendingReminder.scheduledTime}</p>
            </div>

            {retryCount > 0 && (
              <div className="bg-yellow-50 rounded-2xl p-4 mb-6 border-2 border-yellow-300">
                <div className="flex items-center justify-center gap-2 text-yellow-700">
                  <AlertCircle className="w-6 h-6" />
                  <p className="text-xl">Retry {retryCount}/3</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleYesTook}
                className="px-8 py-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl text-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <CheckCircle className="w-8 h-8" />
                YES, I TOOK IT
              </button>

              <button
                onClick={handleNotYet}
                className="px-8 py-6 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl text-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <X className="w-8 h-8" />
                NOT YET
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                <AlertCircle className="w-12 h-12 text-white" />
              </div>
            </div>

            <h2 className="text-4xl text-gray-900 mb-4">Double Check!</h2>

            <div className="bg-yellow-50 rounded-2xl p-6 mb-6 border-2 border-yellow-300">
              <p className="text-3xl text-gray-800 mb-3">Are you REALLY sure you took the correct medicine?</p>
              <p className="text-2xl text-gray-600">{pendingReminder.medicineName}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleConfirm}
                className="px-8 py-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl text-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <CheckCircle className="w-8 h-8" />
                YES, CONFIRM
              </button>

              <button
                onClick={handleCancelConfirmation}
                className="px-8 py-6 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-2xl text-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <X className="w-8 h-8" />
                CANCEL
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
