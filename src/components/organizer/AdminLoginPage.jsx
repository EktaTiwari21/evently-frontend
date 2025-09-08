'use client';
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const AdminLoginPage = () => {
    const { navigateTo, handleAdminLoginSuccess, PAGES } = useAppContext();
    return (
        <div className="relative min-h-screen bg-black flex flex-col justify-center items-center p-4">
            <div className="absolute inset-0 bg-radial-gradient(ellipse at center, rgba(128, 128, 128, 0.1) 0%, rgba(0, 0, 0, 0) 70%)"></div>
            <header className="absolute top-0 left-0 right-0 z-10 py-6 px-4 md:px-8 lg:px-16">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-white tracking-wider cursor-pointer" onClick={() => navigateTo(PAGES.HOME)}>Evently</h1>
                    <button onClick={() => navigateTo(PAGES.HOME)} className="text-gray-300 hover:text-white transition-colors"><ArrowLeft className="w-6 h-6" /></button>
                </div>
            </header>
            <div className="relative z-5 w-full max-w-md bg-gray-900/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-700/50">
                <h2 className="text-3xl font-bold text-white text-center mb-8">Admin Login</h2>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleAdminLoginSuccess(); }}>
                    <div><input type="text" placeholder="Email or Username" className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" /></div>
                    <div><input type="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" /></div>
                    <div className="text-right"><a href="#" className="text-sm text-gray-400 hover:text-white hover:underline transition-colors">Forgot Password?</a></div>
                    <div><button type="submit" className={`w-full px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-colors duration-300`}>Log In</button></div>
                </form>
            </div>
        </div>
    );
};