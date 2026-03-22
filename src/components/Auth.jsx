import { useState } from "react"
import {set, useForm} from "react-hook-form"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"   

import { useNavigate } from "react-router-dom"


const Auth = ()=>{

    const [mode, setMode] = useState('signup')
    const navigate = useNavigate()

    const [error, setError] = useState(null)

    const {register, handleSubmit, formState: {errors}} = useForm()

    const {signUp, user, logout, login} = useContext(AuthContext)

    function onSubmit(data){
        setError(null);
        let result;
        if (mode === 'signup') {
            result = signUp(data.email, data.password);
        } else {
            result = login(data.email, data.password);
        }

        if (!result.success) {
            setError(result.message);
        } else {
            navigate("/");
        }

        console.log(result.message);
    }

    return(
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    {user && <p>user logged in : {user.email}</p>}
                    <h1 className="page-title">
                        {mode === 'signup' ? 'Sign Up' : 'Login to Your Account'}
                    </h1>

                    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        {error && <p className="error-message">{error}</p>}
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">
                                Email
                            </label>
                            <input className="form-input" type="email" id="email" {...register("email", { required: true , minLength: { value: 2, message: "Email must be at least 2 characters" } ,maxLength:{
                                    value:100,
                                    message:"Email must be less than 100 characters"
                                } })} />
                            {errors.email && <span className="form-error">Email is required</span>}
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label" htmlFor="password">
                                password
                            </label>
                            <input className="form-input" type="password" id="password" {...register("password", { required: true, minLength: { value: 6, message: "Password must be at least 6 characters" },maxLength:{
                                    value:20,
                                    message:"Password must be less than 20 characters"
                                } }
                            )} />
                            {errors.password && <span className="form-error">Password is required</span>}
                        </div>

                        <button className="btn btn-primary" type="submit">
                            {mode === 'signup' ? 'Sign Up' : 'Login'}
                        </button>
                    </form>

                    <div className="auth-switch">
                    {mode === "signup" ? (
                        <p>
                            Already have an account?{' '}
                            <span className="auth-link" onClick={() => setMode('login')}>
                                Login
                            </span>
                        </p>
                    ) : (
                        <p>
                            Don't have an account?{' '}
                            <span className="auth-link" onClick={() => setMode('signup')}>
                                Sign Up
                            </span>
                        </p>
                    )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Auth 