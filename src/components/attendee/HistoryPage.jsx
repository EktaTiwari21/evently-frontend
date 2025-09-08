'use client';
import React from 'react';
import { LoggedInHeader } from '../shared/LoggedInHeader';

export const HistoryPage = () => {
    const eventHistory = [
        { name: 'Tech Conference 2023', date: 'Oct 26, 2023', status: 'Attended', statusColor: 'green' },
        { name: 'Music Festival 2023', date: 'Aug 16, 2023', status: 'Cancelled', statusColor: 'red' },
        { name: 'Art Exhibition 2023', date: 'Jul 15, 2023', status: 'Ticket Sold', statusColor: 'blue' },
    ];
    const transactionHistory = [
        { date: 'Oct 20, 2023', description: 'Ticket Purchase: Tech Conference 2023', amount: -75.00 },
        { date: 'Aug 16, 2023', description: 'Refund: Music Festival 2023', amount: 120.00 },
        { date: 'Jul 15, 2023', description: 'Ticket Purchase: Art Exhibition 2023', amount: -30.00 },
    ];
    const getStatusChip = (status, color) => {
        const colors = {
            green: 'bg-green-500/20 text-green-300',
            red: 'bg-red-500/20 text-red-300',
            blue: 'bg-blue-500/20 text-blue-300',
        };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colors[color]}`}>{status}</span>;
    };
    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                        <h2 className="text-3xl font-bold mb-6">Event History</h2>
                        <div className="space-y-4">
                            {eventHistory.map((item, index) => (
                                <div key={index} className="flex justify-between items-center bg-gray-800/50 p-4 rounded-lg">
                                    <div>
                                        <p className="font-bold">{item.name}</p>
                                        <p className="text-sm text-gray-400">{item.date}</p>
                                    </div>
                                    {getStatusChip(item.status, item.statusColor)}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                        <h2 className="text-3xl font-bold mb-6">Transaction History</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-700">
                                        <th className="p-3 text-sm font-semibold text-gray-400">Date</th>
                                        <th className="p-3 text-sm font-semibold text-gray-400">Description</th>
                                        <th className="p-3 text-sm font-semibold text-gray-400 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactionHistory.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-800">
                                            <td className="p-3 text-gray-400 whitespace-nowrap">{item.date}</td>
                                            <td className="p-3">{item.description}</td>
                                            <td className={`p-3 text-right font-semibold ${item.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                {item.amount > 0 ? `+` : `-`}₹{Math.abs(item.amount).toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};