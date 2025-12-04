import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from './AuthContext';

export const NotesContext = createContext();

export const NotesProvider = ({children})=>{
  const { user } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);

  useEffect(()=>{ if(user) loadNotes(); else setNotes([]); },[user]);

  const loadNotes = async ()=>{
    const all = JSON.parse(await AsyncStorage.getItem('notes') || '[]');
    const my = all.filter(n=>n.userEmail===user.email);
    setNotes(my);
  };

  const persistAll = async (all)=>{
    await AsyncStorage.setItem('notes', JSON.stringify(all));
  };

  const addNote = async ({title, text, category})=>{
    const all = JSON.parse(await AsyncStorage.getItem('notes') || '[]');
    const note = { id: Date.now().toString(), title, text, category, userEmail:user.email, createdAt: new Date().toISOString() };
    all.push(note);
    await persistAll(all);
    setNotes(all.filter(n=>n.userEmail===user.email));
  };

  const updateNote = async (updated)=>{
    const all = JSON.parse(await AsyncStorage.getItem('notes') || '[]');
    const newAll = all.map(n=> n.id===updated.id ? {...updated, updatedAt:new Date().toISOString()} : n);
    await persistAll(newAll);
    setNotes(newAll.filter(n=>n.userEmail===user.email));
  };

  const deleteNote = async (id)=>{
    const all = JSON.parse(await AsyncStorage.getItem('notes') || '[]');
    const newAll = all.filter(n=>n.id!==id);
    await persistAll(newAll);
    setNotes(newAll.filter(n=>n.userEmail===user.email));
  };

  const searchNotes = (query)=>{
    if(!query) return notes;
    const q = query.toLowerCase().split(/\s+/);
    return notes.filter(n=>{
      const text = ((n.title||'') + ' ' + (n.text||'')).toLowerCase();
      return q.every(word=> text.includes(word));
    });
  };

  const sortNotes = (order='desc')=>{
    const s = [...notes].sort((a,b)=> order==='asc' ? new Date(a.createdAt)-new Date(b.createdAt) : new Date(b.createdAt)-new Date(a.createdAt));
    setNotes(s);
  };

  return <NotesContext.Provider value={{notes, addNote, updateNote, deleteNote, searchNotes, sortNotes, loadNotes}}>{children}</NotesContext.Provider>
}
