import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  type: string;
  notes: string;
  startDate: string;
  endDate: string;
  reminderTimes: string[];
  imageUrl?: string;
  stockCount: number;
  expiryDate: string;
}

export interface MedicineLog {
  id: string;
  medicineId: string;
  medicineName: string;
  scheduledTime: string;
  takenTime?: string;
  status: 'taken' | 'missed' | 'pending';
  date: string;
  retryCount: number;
}

export interface Caregiver {
  id: string;
  name: string;
  phone: string;
  email: string;
  relationship: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  bloodGroup: string;
  profilePhoto?: string;
}

export interface AppSettings {
  language: 'english' | 'kannada' | 'hindi';
  reminderSound: string;
  voiceEnabled: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  notifications: boolean;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  medicines: Medicine[];
  addMedicine: (medicine: Omit<Medicine, 'id'>) => void;
  updateMedicine: (id: string, medicine: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  medicineLog: MedicineLog[];
  addMedicineLog: (log: Omit<MedicineLog, 'id'>) => void;
  updateMedicineLog: (id: string, log: Partial<MedicineLog>) => void;
  caregivers: Caregiver[];
  addCaregiver: (caregiver: Omit<Caregiver, 'id'>) => void;
  updateCaregiver: (id: string, caregiver: Partial<Caregiver>) => void;
  deleteCaregiver: (id: string) => void;
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  pendingReminder: MedicineLog | null;
  setPendingReminder: (reminder: MedicineLog | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const stored = localStorage.getItem('medicines');
    return stored ? JSON.parse(stored) : [];
  });

  const [medicineLog, setMedicineLog] = useState<MedicineLog[]>(() => {
    const stored = localStorage.getItem('medicineLog');
    return stored ? JSON.parse(stored) : [];
  });

  const [caregivers, setCaregivers] = useState<Caregiver[]>(() => {
    const stored = localStorage.getItem('caregivers');
    return stored ? JSON.parse(stored) : [];
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const stored = localStorage.getItem('settings');
    return stored ? JSON.parse(stored) : {
      language: 'english',
      reminderSound: 'default',
      voiceEnabled: true,
      fontSize: 'large',
      highContrast: true,
      notifications: true,
    };
  });

  const [pendingReminder, setPendingReminder] = useState<MedicineLog | null>(null);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('medicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('medicineLog', JSON.stringify(medicineLog));
  }, [medicineLog]);

  useEffect(() => {
    localStorage.setItem('caregivers', JSON.stringify(caregivers));
  }, [caregivers]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const login = async (email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      name: 'Rajesh Kumar',
      email,
      phone: '+91 9876543210',
      age: 68,
      gender: 'Male',
      bloodGroup: 'B+',
    };
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.clear();
  };

  const addMedicine = (medicine: Omit<Medicine, 'id'>) => {
    console.log("📥 Adding medicine to context:", medicine);
    const newMedicine = { ...medicine, id: `med_${Date.now()}` };
    console.log("✅ New medicine with ID:", newMedicine);

    setMedicines(prevMedicines => {
      const updated = [...prevMedicines, newMedicine];
      console.log("📋 Updated medicines list (count: " + updated.length + "):", updated);

      // Also update localStorage immediately
      try {
        localStorage.setItem('medicines', JSON.stringify(updated));
        console.log("💾 Saved to localStorage successfully");
      } catch (error) {
        console.error("❌ Error saving to localStorage:", error);
      }

      return updated;
    });
  };

  const updateMedicine = (id: string, medicine: Partial<Medicine>) => {
    console.log("📝 Updating medicine ID:", id, "with data:", medicine);
    setMedicines(prevMedicines => {
      const updated = prevMedicines.map(m => m.id === id ? { ...m, ...medicine } : m);
      console.log("✅ Medicine updated successfully");

      try {
        localStorage.setItem('medicines', JSON.stringify(updated));
        console.log("💾 Saved to localStorage");
      } catch (error) {
        console.error("❌ Error saving to localStorage:", error);
      }

      return updated;
    });
  };

  const deleteMedicine = (id: string) => {
    console.log("🗑️ Deleting medicine ID:", id);
    setMedicines(prevMedicines => {
      const updated = prevMedicines.filter(m => m.id !== id);
      console.log("✅ Medicine deleted successfully");

      try {
        localStorage.setItem('medicines', JSON.stringify(updated));
        console.log("💾 Saved to localStorage");
      } catch (error) {
        console.error("❌ Error saving to localStorage:", error);
      }

      return updated;
    });
  };

  const addMedicineLog = (log: Omit<MedicineLog, 'id'>) => {
    const newLog = { ...log, id: Date.now().toString() };
    setMedicineLog([...medicineLog, newLog]);
  };

  const updateMedicineLog = (id: string, log: Partial<MedicineLog>) => {
    setMedicineLog(medicineLog.map(l => l.id === id ? { ...l, ...log } : l));
  };

  const addCaregiver = (caregiver: Omit<Caregiver, 'id'>) => {
    const newCaregiver = { ...caregiver, id: Date.now().toString() };
    setCaregivers([...caregivers, newCaregiver]);
  };

  const updateCaregiver = (id: string, caregiver: Partial<Caregiver>) => {
    setCaregivers(caregivers.map(c => c.id === id ? { ...c, ...caregiver } : c));
  };

  const deleteCaregiver = (id: string) => {
    setCaregivers(caregivers.filter(c => c.id !== id));
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings({ ...settings, ...newSettings });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        login,
        logout,
        medicines,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        medicineLog,
        addMedicineLog,
        updateMedicineLog,
        caregivers,
        addCaregiver,
        updateCaregiver,
        deleteCaregiver,
        settings,
        updateSettings,
        pendingReminder,
        setPendingReminder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
