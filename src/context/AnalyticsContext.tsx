import React, { createContext, useContext, useState, useEffect } from 'react';

export interface PasswordRecord {
  id: string;
  timestamp: string;
  length: number;
  score: number;
  entropy: number;
  label: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  isBreached: boolean;
  breachCount: number;
  policiesPassed: number;
  totalPolicies: number;
}

interface AnalyticsContextType {
  history: PasswordRecord[];
  personalInfo: string[];
  addRecord: (record: Omit<PasswordRecord, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  updatePersonalInfo: (info: string[]) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};

export const AnalyticsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<PasswordRecord[]>([]);
  const [personalInfo, setPersonalInfo] = useState<string[]>([]);

  // Load initial state from localStorage
  useEffect(() => {
    const storedHistory = localStorage.getItem('guardian_history');
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }

    const storedInfo = localStorage.getItem('guardian_personal_info');
    if (storedInfo) {
      try {
        setPersonalInfo(JSON.parse(storedInfo));
      } catch (e) {
        console.error('Failed to parse personal info from localStorage', e);
      }
    }
  }, []);

  const addRecord = (record: Omit<PasswordRecord, 'id' | 'timestamp'>) => {
    const newRecord: PasswordRecord = {
      ...record,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString()
    };

    setHistory((prevHistory) => {
      // Keep only last 100 entries to prevent localStorage bloat
      const updatedHistory = [newRecord, ...prevHistory].slice(0, 100);
      localStorage.setItem('guardian_history', JSON.stringify(updatedHistory));
      return updatedHistory;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('guardian_history');
  };

  const updatePersonalInfo = (info: string[]) => {
    setPersonalInfo(info);
    localStorage.setItem('guardian_personal_info', JSON.stringify(info));
  };

  return (
    <AnalyticsContext.Provider value={{
      history,
      personalInfo,
      addRecord,
      clearHistory,
      updatePersonalInfo
    }}>
      {children}
    </AnalyticsContext.Provider>
  );
};
