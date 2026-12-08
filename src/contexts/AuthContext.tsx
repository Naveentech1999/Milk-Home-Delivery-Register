import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { auth } from '../lib/firebase';
type AuthValue = { user: User | null; loading: boolean; login: (email:string,password:string)=>Promise<void>; logout:()=>Promise<void> };
const AuthContext = createContext<AuthValue | null>(null);
export function AuthProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true);
 useEffect(()=>onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)}),[]);
 const value:AuthValue={user,loading,login:(e,p)=>signInWithEmailAndPassword(auth,e,p).then(()=>{}),logout:()=>signOut(auth)};
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>{const v=useContext(AuthContext);if(!v)throw new Error('AuthProvider missing');return v;};