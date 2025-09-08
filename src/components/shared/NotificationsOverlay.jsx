'use client';
import React from 'react';
import { Music, BarChart2, Tv, X } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const NotificationsOverlay = () => {
    const { isNotificationsOpen, setNotificationsOpen } = useAppContext();
    const notifications = [
        { icon: Music, title: 'Summer Beats Festival', time: '25 days remaining', status: 'Postponed due to weather', statusType: 'warning' },
        { icon: BarChart2, title: 'Modern Art Exhibition', time: '41 days remaining', status: 'New time announced: 7 PM', statusType: 'info' },
        { icon: Tv, title: 'Tech Innovators Summit', time: '79 days remaining', status: 'Tickets available now', statusType: 'success' },
        { icon: X, title: 'Indie Rock Night', time: 'Event Ended', status: 'Event cancelled', statusType: 'danger' }
    ];
    const getStatusClass = (type) => {
        switch (type) {
            case 'warning': return 'text-yellow-400';
            case 'info': return 'text-blue-400';
            case 'success': return 'text-green-400';
            case 'danger': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    return (
        <div className={`fixed inset-0 z-30 transition-opacity duration-300 ${isNotificationsOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="absolute inset-0 bg-black/60" onClick={() => setNotificationsOpen(false)}></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${isNotificationsOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-8 h-full flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-bold">Notifications</h2>
                        <button onClick={() => setNotificationsOpen(false)} className="text-gray-400 hover:text-white"><X /></button>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <button className="text-sm text-blue-400 font-semibold">Mark all as read</button>
                    </div>
                    <div className="space-y-4 overflow-y-auto flex-grow">
                        {notifications.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="flex items-start space-x-4 bg-gray-800/50 p-4 rounded-lg">
                                    <div className="mt-1"><Icon className="w-5 h-5 text-gray-400"/></div>
                                    <div>
                                        <div className="flex justify-between items-center">
                                            <p className="font-bold">{item.title}</p>
                                            <p className="text-xs text-gray-500">{item.time}</p>
                                        </div>
                                        <p className={`text-sm ${getStatusClass(item.statusType)}`}>{item.status}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};