import React, { useState } from 'react'
import authService from '../Appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/authSlice'
import { useDispatch } from 'react-redux'
import { Button, Input, Logo } from './index'
import { useForm } from 'react-hook-form'

function Signup() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState("");
    const { register, handleSubmit } = useForm();

    const signup = async (data) => {
        setError("");
        try {
            const userData = await authService.createAccount(data);
            if (userData) {
                const currentUser = await authService.getCurrentUser();
                if (currentUser) {
                    // FIX: Pass as an object {userData: ...}
                    dispatch(login({ userData: currentUser }));
                    navigate("/");
                }
            }
        } catch (error) {
            setError(error.message || "Signup failed. Please try again.");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#0f172a] py-8 px-4">
            <div className="mx-auto w-full max-w-lg bg-[#1e293b] rounded-2xl p-10 shadow-2xl border border-slate-700">
                
                <div className="mb-4 flex justify-center">
                    <span className="inline-block w-full max-w-25">
                        <Logo width="100%" />
                    </span>
                </div>

                <h2 className="text-center text-3xl font-extrabold leading-tight text-white">
                    Create Account
                </h2>
                
                <p className="mt-2 text-center text-base text-slate-300">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-semibold text-blue-400 transition-all duration-200 hover:text-blue-300 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>

                {error && (
                    <p className="text-red-400 mt-8 text-center bg-red-900/20 py-2 rounded-lg border border-red-800/50">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit(signup)} className="mt-8">
                    <div className="space-y-6">
                        <Input
                            label="Full Name"
                            placeholder="Enter your full name"
                            type="text"
                            className="bg-[#0f172a] border-slate-600 text-black placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 w-full"
                            {...register("name", { required: true })}
                        />
                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            className="bg-[#0f172a] border-slate-600 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 w-full"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                }
                            })}
                        />
                        <Input
                          label="Password"
                          placeholder="Enter your password"
                          type="password"
                          className="bg-[#0f172a] border-slate-600 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 w-full"
                          {...register("password",{ required: true })}
                        />
                        
                        <Button
                            type="submit"
                            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-black font-bold rounded-lg transition-all duration-300 shadow-lg active:scale-[0.98]"
                        >
                            Get Started
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Signup;