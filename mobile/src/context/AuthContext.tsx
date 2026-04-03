import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { StorageKeys, storage } from "../utilities/storage";

interface AuthUser {
  name: string;
  email: string;
  phone: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  isHydrating: boolean;
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, confirmPassword: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const parseNameFromEmail = (email: string): string => {
  const local = email.split("@")[0] || "User";
  return local.charAt(0).toUpperCase() + local.slice(1);
};

export const AuthProvider = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const hydrate = async (): Promise<void> => {
      try {
        const persistedUser = await Promise.race([
          storage.getObject<AuthUser>(StorageKeys.authUser),
          wait(2000).then(() => null)
        ]);

        if (isMounted && persistedUser) {
          setUser(persistedUser);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsHydrating(false);
        }
      }
    };

    hydrate().catch(() => {
      if (isMounted) {
        setIsHydrating(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = async (email: string, password: string): Promise<void> => {
    if (!email.trim() || !password.trim()) {
      throw new Error("Email and password are required");
    }

    await wait(400);

    const signedInUser: AuthUser = {
      name: parseNameFromEmail(email.trim()),
      email: email.trim(),
      phone: "+1 234 567 8900"
    };

    setUser(signedInUser);
    try {
      await storage.setObject(StorageKeys.authUser, signedInUser);
    } catch {
      // Keep app usable even if persistence temporarily fails.
    }
  };

  const signUp = async (
    name: string,
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<void> => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      throw new Error("All fields are required");
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }

    if (password !== confirmPassword) {
      throw new Error("Passwords do not match");
    }

    await wait(500);

    const createdUser: AuthUser = {
      name: name.trim(),
      email: email.trim(),
      phone: "+1 234 567 8900"
    };

    setUser(createdUser);
    try {
      await storage.setObject(StorageKeys.authUser, createdUser);
    } catch {
      // Keep app usable even if persistence temporarily fails.
    }
  };

  const signOut = (): void => {
    setUser(null);
    storage.remove(StorageKeys.authUser).catch(() => undefined);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(user),
      isHydrating,
      user,
      signIn,
      signUp,
      signOut
    }),
    [isHydrating, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
