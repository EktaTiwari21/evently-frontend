'use client';
import React from 'react';
import { Bell, Clock, Compass, UserCircle, Wallet } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const LoggedInHeader = () => {
    const { navigateTo, activePage, setNotificationsOpen, PAGES } = useAppContext();
    const navItems = [
        { name: 'Events', page: PAGES.DISCOVER, icon: Compass },
        { name: '$Wallet', page: PAGES.WALLET, icon: Wallet },
        { name: 'History', page: PAGES.HISTORY, icon: Clock }
    ];
    return (
        <header className="bg-black py-4 px-4 md:px-8 lg:px-16 sticky top-0 z-20 border-b border-gray-800">
            <div className="container mx-auto flex justify-between items-center text-white">
                <h1 className="text-3xl font-bold tracking-wider cursor-pointer" onClick={() => navigateTo(PAGES.HOME)}>Evently</h1>
                <nav className="hidden md:flex items-center space-x-6">
                    {navItems.map(item => (
                        <button key={item.name} onClick={() => navigateTo(item.page)} className={`flex items-center transition-colors ${activePage === item.page ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                            <item.icon className="w-4 h-4 mr-2" /> {item.name}
                        </button>
                    ))}
                     <button onClick={() => setNotificationsOpen(true)} className="flex items-center text-gray-400 hover:text-white transition-colors">
                        <Bell className="w-4 h-4 mr-2" /> Notifications
                      </button>
                    <button onClick={() => navigateTo(PAGES.BUY_NFC_TAG)} className="px-4 py-2 text-sm bg-gray-800 rounded-lg hover:bg-gray-700">Buy NFC Tag</button>
                </nav>
                <div className="flex items-center space-x-4">
                    <UserCircle className="w-8 h-8 text-gray-300 cursor-pointer" onClick={() => navigateTo(PAGES.PROFILE)} />
                </div>
            </div>
        </header>
    );
};