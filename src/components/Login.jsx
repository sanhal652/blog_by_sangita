import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch } from "react-redux";
import authService from "../Appwrite/auth";
import { useForm } from "react-hook-form";
function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");
    const authLogin = async (data) => {
        setError("");
        try {
            const session = await authService.login(data);
            if (session) {
                const userData = await authService.getCurrentUser();
                if (userData) {
                    dispatch(login(userData));
                    navigate("/");
                }
            }
        } catch (error) {
            setError(error.message || "Login failed. Please try again.");
        }
    }
    return (
        <div className='flex items-center justify-center min-h-screen bg-[#0f172a] py-8 px-4'>
            <div className="mx-auto w-full max-w-lg bg-[#1e293b] rounded-2xl p-10 shadow-2xl border border-slate-700">
                <div className="mb-4 flex justify-center">
                    <span className="inline-block w-full max-w-25">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-3xl font-extrabold leading-tight text-white">Sign in to your account</h2>
                <p className="mt-2 text-center text-base text-white/70">
                    Dont have any account?
                    <Link
                        to="/signup"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
                <form onSubmit={handleSubmit(authLogin)} className='mt-8'>
                    <div className='space-y-5'>
                        <Input
                            label="Email: "
                            placeholder="Enter your email"
                            className="bg-[#0f172a] border-slate-600 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 w-full"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                }
                            })}
                        />
                        <Input
                            label="Password: "
                            type="password"
                            placeholder="Enter your password"
                            className="bg-[#0f172a] border-slate-600 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 w-full"
                            {...register("password", {
                                required: true,
                            })}
                        />
                        <Button
                            type="submit"
                            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-black font-bold rounded-lg transition-all duration-300 shadow-lg active:scale-[0.98]"
                        >Sign in</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default Login;