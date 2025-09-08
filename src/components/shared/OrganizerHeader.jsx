'use client';
import React from 'react';
import { Home, Calendar as CalendarIcon, PieChart, UserCircle, LogIn } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const OrganizerHeader = () => {
    const { navigateTo, activePage, PAGES } = useAppContext();
    const navItems = [
        { name: 'Dashboard', page: PAGES.ORGANIZER_DASHBOARD, icon: Home },
        { name: 'Events', page: PAGES.ORGANIZER_EVENTS, icon: CalendarIcon },
        { name: 'Analytics', page: PAGES.ORGANIZER_ANALYTICS, icon: PieChart }
    ];
    return (
        <header className="bg-black py-4 px-4 md:px-8 lg:px-16 sticky top-0 z-20 border-b border-gray-800">
            <div className="container mx-auto flex justify-between items-center text-white">
                <h1 className="text-3xl font-bold tracking-wider cursor-pointer" onClick={() => navigateTo(PAGES.HOME)}>Evently</h1>
                <nav className="hidden md:flex items-center space-x-8">
                    {navItems.map(item => (
                        <button key={item.name} onClick={() => navigateTo(item.page)} className={`flex items-center transition-colors ${activePage === item.page ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                            <item.icon className="w-5 h-5 mr-2" />{item.name}
                        </button>
                    ))}
                </nav>
                <div className="flex items-center space-x-4">
                    <UserCircle className="w-8 h-8 text-gray-300 cursor-pointer" onClick={() => navigateTo(PAGES.ORGANIZER_PROFILE)} />
                    <button onClick={() => navigateTo(PAGES.HOME)} className="text-gray-300 hover:text-white">
                        <LogIn className="w-6 h-6 transform rotate-180" />
                    </button>
                </div>
            </div>
        </header>
    );
};