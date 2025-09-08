'use client';
import React from 'react';
import { Ticket, Activity, BarChartHorizontal, PlusCircle } from 'lucide-react';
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

export const OrganizerDashboardPage = () => {
    const recentActivities = [
        { icon: Ticket, text: "Ticket purchased by Ethan Harper on Tech Conference 2024" },
        { icon: PlusCircle, text: "New event created: Marketing Summit 2024" },
        { icon: Ticket, text: "Ticket purchased by Emma on Tech Conference 2025" },
    ];
    return (
        <div className="bg-black min-h-screen text-white">
            <OrganizerHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold">Welcome, Jayesh Thakkar!</h2>
                    <p className="text-gray-400 mt-2">... Ready to revolutionize your events?</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <StatCard title="Total Tickets Sold" value="12,348" icon={Ticket} />
                    <StatCard title="Active Events" value="8" icon={Activity} />
                    <StatCard title="Total Revenue" value="₹30,180" icon={BarChartHorizontal} />
                </div>
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold mb-6">Recent Activities</h3>
                    <div className="space-y-4">
                        {recentActivities.map((activity, index) => {
                            const Icon = activity.icon;
                            return (
                                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg">
                                    <Icon className="w-6 h-6 text-gray-400" />
                                    <p>{activity.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
};