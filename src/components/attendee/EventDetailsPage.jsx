'use client';
import React from 'react';
import { ArrowLeft, MapPin, User } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { LoggedInHeader } from '../shared/LoggedInHeader';
import { PrimaryButton } from '../shared/PrimaryButton';

const InfoCard = ({ label, value }) => (
    <div className="text-center md:text-left">
        <p className="text-sm text-gray-400 mb-1">{label}</p>
        <p className="text-xl font-bold text-white">{value}</p>
    </div>
);

export const EventDetailsPage = () => {
    const { selectedEvent, navigateTo, PAGES } = useAppContext();
    if (!selectedEvent) return null; // A safeguard in case no event is selected

    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <button onClick={() => navigateTo(PAGES.DISCOVER)} className="flex items-center text-gray-300 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Events
                </button>
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">{selectedEvent.title}</h1>
                        <div className="flex justify-center items-center text-gray-400 space-x-4">
                            <span className="flex items-center"><MapPin className="w-4 h-4 mr-2"/> {selectedEvent.location}</span>
                            <span className="flex items-center"><User className="w-4 h-4 mr-2"/> Organized by {selectedEvent.organizer}</span>
                        </div>
                    </div>
                    <div className="border-t border-b border-gray-700 my-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                        <InfoCard label="Ticket Price" value={selectedEvent.price} />
                        <InfoCard label="Reporting Time" value={selectedEvent.time} />
                        <InfoCard label="Duration" value={selectedEvent.duration} />
                        <InfoCard label="Chief Guest" value={selectedEvent.guest} />
                    </div>
                    <div className="text-center mt-10">
                        <PrimaryButton className="w-full max-w-xs mx-auto">Buy Ticket</PrimaryButton>
                    </div>
                </div>
            </main>
        </div>
    );
};