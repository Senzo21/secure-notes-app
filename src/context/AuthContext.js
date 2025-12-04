import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
  const [user, setUser] = useState(null);

  useEffect(()=>{ (async ()=>{
    try{
      const u = await AsyncStorage.getItem('user');
      if(u) setUser(JSON.parse(u));
    }catch(e){}
  })(); },[]);

  const register = async ({email, username, password})=>{
    const users = JSON.parse(await AsyncStorage.getItem('users') || '[]');
    if(users.find(u=>u.email===email)) return {ok:false, error:'Email exists'};
    const newUser = {email, username, password};
    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return {ok:true};
  };

  const login = async ({email,password})=>{
    const users = JSON.parse(await AsyncStorage.getItem('users') || '[]');
    const found = users.find(u=>u.email===email && u.password===password);
    if(!found) return {ok:false, error:'Invalid credentials'};
    await AsyncStorage.setItem('user', JSON.stringify(found));
    setUser(found);
    return {ok:true};
  };

  const logout = async ()=>{
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  const updateProfile = async ({email, username, password})=>{
    const users = JSON.parse(await AsyncStorage.getItem('users') || '[]');
    const idx = users.findIndex(u=>u.email===user.email);
    const updated = {email, username, password};
    if(idx>-1) users[idx]=updated;
    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('user', JSON.stringify(updated));
    setUser(updated);
    return {ok:true};
  };

  return <AuthContext.Provider value={{user, register, login, logout, updateProfile}}>{children}</AuthContext.Provider>
}
