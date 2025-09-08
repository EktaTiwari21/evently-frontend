'use client';
import React from 'react';
import { BarChartHorizontal, Ticket, Calendar as CalendarIcon } from 'lucide-react';
import { OrganizerHeader } from '../shared/OrganizerHeader';

const StatCard = ({ title, value, icon: Icon }) => (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 flex justify-between items-center">
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
        </div>
        <Icon className="w-8 h-8 text-gray-500" />
    </div>
);

export const OrganizerAnalyticsPage = () => {
    // Dummy data for charts - in a real app this would come from an API
    const topEvents = [
        { name: 'Music Festival 2023', revenue: '₹1,27,500' },
        { name: 'Tech Conference 2024', revenue: '₹87,500' },
    ];

    return (
        <div className="bg-black min-h-screen text-white">
            <OrganizerHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <h2 className="text-4xl font-bold mb-8">Analytics</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                     <StatCard title="Total Revenue" value="₹2,15,000" icon={BarChartHorizontal} />
                     <StatCard title="Total Tickets Sold" value="12,000" icon={Ticket} />
                     <StatCard title="Total Events" value="3" icon={CalendarIcon} />
                </div>
                 <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-8">
                    <h3 className="text-2xl font-bold mb-4">Revenue Over Time</h3>
                    {/* Placeholder for chart */}
                    <div className="h-64 bg-gray-800/50 rounded-lg flex items-center justify-center text-gray-500">
                       <p>Line chart for revenue would be rendered here.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                         <h3 className="text-2xl font-bold mb-4">Top Performing Events</h3>
                         <div className="space-y-4">
                             {topEvents.map(event => (
                                 <div key={event.name} className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                                     <p className="font-semibold">{event.name}</p>
                                     <p className="font-bold text-green-400">{event.revenue}</p>
                                 </div>
                             ))}
                         </div>
                    </div>
                    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold mb-4">Sales by Ticket Type</h3>
                        {/* Placeholder for pie chart */}
                        <div className="h-48 bg-gray-800/50 rounded-lg flex items-center justify-center text-gray-500">
                           <p>Pie chart for ticket sales would be here.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};