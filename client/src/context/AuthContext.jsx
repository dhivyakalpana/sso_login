import React , { createContext , useState , useEffect } from "react"
import api from "../api/axios"

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user , setUser ] = useState (null);
    useEffect (() => {
        const fetchUser = async () => {
            try {
                const res = await api.get("/auth/user");
                setUser(res.data);

            }
            catch(err){
                setUser(null);

            }
        }
        fetchUser();
    }, []);

    const logout = async () => {
        await api.post ("/auth/logout");
        setUser(null);
    };


    return (
        <AuthContext.Provider value = {{ user , setUser , logout}}>
            {children}
        </AuthContext.Provider>
    )

}