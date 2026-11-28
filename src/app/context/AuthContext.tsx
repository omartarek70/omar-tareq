"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User } from "@/types";

interface AuthCtx { user:User|null; token:string|null; login:(t:string,u:User)=>void; logout:()=>void; isAuthenticated:boolean; }
const Ctx = createContext<AuthCtx|null>(null);

/* The API's sign-in response does not always include user._id; the JWT always carries it. */
function idFromToken(token:string):string|undefined {
  try {
    const part = token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    const payload = JSON.parse(atob(part));
    return payload.id || payload._id || payload.userId || undefined;
  } catch { return undefined; }
}

function withId(user:User|null, token:string|null):User|null {
  if(!user) return null;
  if(user._id) return user;
  const id = token ? idFromToken(token) : undefined;
  return id ? { ...user, _id: id } : user;
}

export function AuthProvider({ children }:{ children:ReactNode }) {
  const [token, setToken] = useState<string|null>(null);
  const [user, setUser] = useState<User|null>(null);
  useEffect(() => {
    const t = localStorage.getItem("token"), u = localStorage.getItem("user");
    if (t && u) {
      try {
        const parsed = withId(JSON.parse(u), t);
        setToken(t); setUser(parsed);
        localStorage.setItem("user", JSON.stringify(parsed));
      } catch {}
    }
  }, []);
  function login(t:string, u:User) {
    const full = withId(u, t) as User;
    localStorage.setItem("token",t); localStorage.setItem("user",JSON.stringify(full));
    setToken(t); setUser(full);
  }
  function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); setToken(null); setUser(null); }
  return <Ctx.Provider value={{ user, token, login, logout, isAuthenticated:!!token }}>{children}</Ctx.Provider>;
}
export function useAuth() { const c = useContext(Ctx); if(!c) throw new Error("useAuth outside provider"); return c; }
