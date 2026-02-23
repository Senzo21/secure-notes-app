import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContextType, AuthPayload, AuthResult, LoginPayload, User } from "../types";

const USERS_KEY = "users";
const USER_KEY = "user";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const parseUsers = (value: string | null): User[] => {
  try {
    return JSON.parse(value ?? "[]") as User[];
  } catch {
    return [];
  }
};

export const AuthProvider = ({ children }: AuthProviderProps): JSX.Element => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(USER_KEY);
        if (stored) {
          setUser(JSON.parse(stored) as User);
        }
      } catch {
        setUser(null);
      }
    })();
  }, []);

  const register = async ({ email, username, password }: AuthPayload): Promise<AuthResult> => {
    const users = parseUsers(await AsyncStorage.getItem(USERS_KEY));
    if (users.find((existingUser) => existingUser.email === email)) {
      return { ok: false, error: "Email exists" };
    }

    const newUser: User = { email, username, password };
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return { ok: true };
  };

  const login = async ({ email, password }: LoginPayload): Promise<AuthResult> => {
    const users = parseUsers(await AsyncStorage.getItem(USERS_KEY));
    const found = users.find(
      (existingUser) => existingUser.email === email && existingUser.password === password
    );
    if (!found) {
      return { ok: false, error: "Invalid credentials" };
    }

    await AsyncStorage.setItem(USER_KEY, JSON.stringify(found));
    setUser(found);
    return { ok: true };
  };

  const logout = async (): Promise<void> => {
    await AsyncStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const updateProfile = async ({ email, username, password }: AuthPayload): Promise<AuthResult> => {
    if (!user) {
      return { ok: false, error: "Not authenticated" };
    }

    const users = parseUsers(await AsyncStorage.getItem(USERS_KEY));
    const idx = users.findIndex((existingUser) => existingUser.email === user.email);
    const updated: User = { email, username, password };
    if (idx > -1) {
      users[idx] = updated;
    }
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(updated));
    setUser(updated);
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
