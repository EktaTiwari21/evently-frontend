'use client';
import React from 'react';
import { User, LogIn } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const Header = () => {
    const { navigateTo, PAGES } = useAppContext();
    return (
      <header className="absolute top-0 left-0 right-0 z-10 py-6 px-4 md:px-8 lg:px-16">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white tracking-wider">Evently</h1>
          <div className="flex items-center space-x-4">
            <button onClick={() => navigateTo(PAGES.ADMIN_LOGIN)} className="flex items-center text-gray-300 hover:text-white transition-colors"><User className="w-4 h-4 mr-2" /> Admin Login</button>
            <button onClick={() => navigateTo(PAGES.LOGIN)} className="flex items-center text-gray-300 hover:text-white transition-colors"><LogIn className="w-4 h-4 mr-2" /> User Login</button>
          </div>
        </div>
      </header>
    );
};