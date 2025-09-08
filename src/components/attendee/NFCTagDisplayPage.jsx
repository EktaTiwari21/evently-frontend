'use client';
import React from 'react';
import { Wifi } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { LoggedInHeader } from '../shared/LoggedInHeader';
import { SecondaryButton } from '../shared/SecondaryButton';

export const NFCTagDisplayPage = () => {
    const { navigateTo, PAGES } = useAppContext();
    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12 flex items-center justify-center">
                <div className="w-full max-w-lg bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center">
                    <h2 className="text-3xl font-bold mb-4 text-green-400">Validation Successful!</h2>
                    <p className="text-gray-400 mb-8">Here is your unique Evently NFC Tag. Keep it safe!</p>
                    <div className="bg-gray-800/50 p-6 rounded-xl border border-dashed border-gray-600 flex flex-col items-center">
                        <p className="font-mono text-sm text-gray-400 mb-2">EVENTLY-NFC-ID</p>
                        <p className="font-mono text-2xl tracking-widest">A8B2-C4D6-E8F0</p>
                        <Wifi className="w-12 h-12 mx-auto text-gray-500 my-4" />
                        <p className="text-xs text-gray-500">Tap at event entry for instant check-in</p>
                    </div>
                    <p className="text-sm text-gray-500 mt-8">Your physical tag will be shipped to your registered address within 5-7 business days.</p>
                    <div className="mt-8">
                        <SecondaryButton onClick={() => navigateTo(PAGES.DISCOVER)}>Back to Events</SecondaryButton>
                    </div>
                </div>
            </main>
        </div>
    );
};