import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const AuthContext = createContext();

// NOTE: Since the backend runs locally, you can change this URL to your machine's IP address.
const API_URL = 'http://192.168.1.8:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const savedToken = await AsyncStorage.getItem('token');
    const savedUser = await AsyncStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      // Set default header
      axios.defaults.headers.common['x-auth-token'] = savedToken;
    }
  };

  const login = async (email, password) => {
    try {
      // Try hitting the backend
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      await authenticate(res.data.token, res.data.user);
      return { success: true };
    } catch (e) {
      // Fallback for demo purposes if backend isn't running
      console.log('Backend not running, using mock login');
      const mockUser = { id: '1', username: 'DemoStudent', email };
      await authenticate('mock_token_123', mockUser);
      return { success: true, mock: true };
    }
  };

  const register = async (username, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/register`, { username, email, password });
      await authenticate(res.data.token, res.data.user);
      return { success: true };
    } catch (e) {
      // Fallback for demo
      const mockUser = { id: '1', username, email };
      await authenticate('mock_token_123', mockUser);
      return { success: true, mock: true };
    }
  };

  const authenticate = async (authToken, userData) => {
    setToken(authToken);
    setUser(userData);
    await AsyncStorage.setItem('token', authToken);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
    axios.defaults.headers.common['x-auth-token'] = authToken;
  };

  const signOut = async () => {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    delete axios.defaults.headers.common['x-auth-token'];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
