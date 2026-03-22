import {createContext, use} from 'react'
import { useState } from 'react'

export const AuthContext = createContext(null);



export default function AuthProvider({children}){
    const [user, setUser] =useState(localStorage.getItem("currentUser") ? {email: localStorage.getItem("currentUser")} : null)

    function signUp(email, password){
            const users = localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [];

            if (users.find((u) => u.email === email)) {
                return {success: false, message: "Email already exists"};
            }

            const newUser = {email, password}

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users))
            localStorage.setItem("currentUser", email)

            setUser({email})

            return {success: true, message: "User registered successfully"}
    }

    function login(email, password){
        const users = localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [];
        const user = users.find((u) => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem("currentUser", email);
            setUser({email});
            return {success: true, message: "Login successful"};
        }
        return {success: false, message: "Invalid email or password"};
    }

    function logout(){
        localStorage.removeItem("currentUser")
        setUser(null);
    }
             return( 
                <AuthContext.Provider value={{signUp, user, logout, login}}>
                    {children}
                </AuthContext.Provider>
            )
}