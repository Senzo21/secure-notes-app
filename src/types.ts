export type NoteCategory = "Work" | "Study" | "Personal";

export interface User {
  email: string;
  username: string;
  password: string;
}

export interface Note {
  id: string;
  title: string;
  text: string;
  category: NoteCategory;
  userEmail: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AuthPayload {
  email: string;
  username: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
}

export interface AuthContextType {
  user: User | null;
  register: (payload: AuthPayload) => Promise<AuthResult>;
  login: (payload: LoginPayload) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (payload: AuthPayload) => Promise<AuthResult>;
}

export interface NoteInput {
  title: string;
  text: string;
  category: NoteCategory;
}

export interface NotesContextType {
  notes: Note[];
  addNote: (payload: NoteInput) => Promise<void>;
  updateNote: (note: Note) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  searchNotes: (query: string) => Note[];
  sortNotes: (order?: "asc" | "desc") => void;
  loadNotes: () => Promise<void>;
}

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  AddEditNote: { note?: Note } | undefined;
  NoteDetail: { note: Note };
  Profile: undefined;
};
