import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "../lib/api";
import type { AuthUser, Plan } from "../lib/types";

type ProfileUpdate = Partial<
  Pick<AuthUser, "name" | "addressLine1" | "addressLine2" | "city" | "state" | "zip" | "country">
>;

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, plan: Plan) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: ProfileUpdate) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // On first load, check whether the auth cookie (if any) still points to a
  // valid session, so a page refresh doesn't silently log someone out.
  useEffect(() => {
    api
      .get("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function signIn(email: string, password: string) {
    const data = await api.post("/auth/sign-in", { email, password });
    setUser(data.user);
  }

  async function signUp(name: string, email: string, password: string, plan: Plan) {
    const data = await api.post("/auth/sign-up", { name, email, password, plan });
    setUser(data.user);
  }

  async function signOut() {
    await api.post("/auth/sign-out");
    setUser(null);
  }

  async function updateProfile(data: ProfileUpdate) {
    const res = await api.patch("/users/me", data);
    setUser(res.user);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
