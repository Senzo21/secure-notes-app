import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "./AuthContext";
import { Note, NoteInput, NotesContextType } from "../types";

const NOTES_KEY = "notes";

export const NotesContext = createContext<NotesContextType | undefined>(undefined);

interface NotesProviderProps {
  children: ReactNode;
}

const parseNotes = (value: string | null): Note[] => {
  try {
    return JSON.parse(value ?? "[]") as Note[];
  } catch {
    return [];
  }
};

export const NotesProvider = ({ children }: NotesProviderProps): JSX.Element => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);

  const loadNotes = async (): Promise<void> => {
    if (!user) {
      setNotes([]);
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem(NOTES_KEY));
    const mine = all.filter((note) => note.userEmail === user.email);
    setNotes(mine);
  };

  useEffect(() => {
    void loadNotes();
  }, [user]);

  const persistAll = async (allNotes: Note[]): Promise<void> => {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(allNotes));
  };

  const addNote = async ({ title, text, category }: NoteInput): Promise<void> => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem(NOTES_KEY));
    const note: Note = {
      id: Date.now().toString(),
      title,
      text,
      category,
      userEmail: user.email,
      createdAt: new Date().toISOString(),
    };
    all.push(note);
    await persistAll(all);
    setNotes(all.filter((currentNote) => currentNote.userEmail === user.email));
  };

  const updateNote = async (updated: Note): Promise<void> => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem(NOTES_KEY));
    const newAll = all.map((note) =>
      note.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : note
    );
    await persistAll(newAll);
    setNotes(newAll.filter((currentNote) => currentNote.userEmail === user.email));
  };

  const deleteNote = async (id: string): Promise<void> => {
    if (!user) {
      return;
    }

    const all = parseNotes(await AsyncStorage.getItem(NOTES_KEY));
    const newAll = all.filter((note) => note.id !== id);
    await persistAll(newAll);
    setNotes(newAll.filter((note) => note.userEmail === user.email));
  };

  const searchNotes = (query: string): Note[] => {
    if (!query.trim()) {
      return notes;
    }
    const words = query.toLowerCase().split(/\s+/);
    return notes.filter((note) => {
      const haystack = `${note.title ?? ""} ${note.text ?? ""}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  };

  const sortNotes = (order: "asc" | "desc" = "desc"): void => {
    const sorted = [...notes].sort((a, b) =>
      order === "asc"
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setNotes(sorted);
  };

  return (
    <NotesContext.Provider
      value={{ notes, addNote, updateNote, deleteNote, searchNotes, sortNotes, loadNotes }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = (): NotesContextType => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used within NotesProvider");
  }
  return context;
};
