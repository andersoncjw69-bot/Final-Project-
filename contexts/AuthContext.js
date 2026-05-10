import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const saved = await AsyncStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  };

  // ✅ TODO #3
  const signIn = async (email, password) => {
    try {
      if (!email || !password) {
        return { success: false, error: 'Missing fields' };
      }

      const userData = {
        id: '1',
        name: 'Demo User',
        email,
      };

      setUser(userData);
      await AsyncStorage.setItem('user', JSON.stringify(userData));

      return { success: true };

    } catch (e) {
      return { success: false, error: 'Login failed' };
    }
  };

  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
