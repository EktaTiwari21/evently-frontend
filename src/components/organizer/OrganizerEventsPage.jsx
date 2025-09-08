'use client';
import React from 'react';
import { PlusCircle, Eye, Edit, Trash2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { OrganizerHeader } from '../shared/OrganizerHeader';
import { PrimaryButton } from '../shared/PrimaryButton';

export const OrganizerEventsPage = () => {
    const { navigateTo, PAGES } = useAppContext();
    const events = [
        { name: 'Tech Conference 2024', status: 'Published', ticketsSold: 3500, revenue: '₹87,500' },
        { name: 'Marketing Summit 2024', status: 'Draft', ticketsSold: 0, revenue: '₹0' },
        { name: 'Music Festival 2023', status: 'Ended', ticketsSold: 8500, revenue: '₹1,27,500' },
    ];
    const getStatusChip = (status) => {
        const colors = {
            Published: 'bg-green-500/20 text-green-300',
            Draft: 'bg-yellow-500/20 text-yellow-300',
            Ended: 'bg-gray-500/20 text-gray-300',
        };
        return <span className={`px-3 py-1 text-sm font-semibold rounded-full ${colors[status]}`}>{status}</span>;
    };
    return (
        <div className="bg-black min-h-screen text-white">
            <OrganizerHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-4xl font-bold">My Events</h2>
                    <PrimaryButton onClick={() => navigateTo(PAGES.CREATE_EVENT)}>
                        <PlusCircle className="w-5 h-5 mr-2" /> Create New Event
                    </PrimaryButton>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-700">
                                <th className="p-4 text-sm font-semibold text-gray-400">Event Name</th>
                                <th className="p-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="p-4 text-sm font-semibold text-gray-400">Tickets Sold</th>
                                <th className="p-4 text-sm font-semibold text-gray-400">Revenue</th>
                                <th className="p-4 text-sm font-semibold text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((event, index) => (
                                <tr key={index} className="border-b border-gray-800 hover:bg-gray-800/50">
                                    <td className="p-4 font-bold whitespace-nowrap">{event.name}</td>
                                    <td className="p-4">{getStatusChip(event.status)}</td>
                                    <td className="p-4">{event.ticketsSold}</td>
                                    <td className="p-4 whitespace-nowrap">{event.revenue}</td>
                                    <td className="p-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700"><Eye className="w-5 h-5"/></button>
                                            <button className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700"><Edit className="w-5 h-5"/></button>
                                            <button className="text-red-400 hover:text-red-300 p-2 rounded-full hover:bg-gray-700"><Trash2 className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};