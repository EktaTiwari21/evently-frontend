'use client';
import React from 'react';
import { CheckCircle, Copy } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { SecondaryButton } from './SecondaryButton';

export const SuccessModal = () => {
    const { isSuccessModalOpen, setSuccessModalOpen, navigateTo, PAGES } = useAppContext();
    if (!isSuccessModalOpen) return null;

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/70" onClick={() => setSuccessModalOpen(false)}></div>
            <div className="relative z-50 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Event Published!</h2>
                <p className="text-gray-400 mb-8">Your event is now live and visible to attendees on the Discover page.</p>
                <div className="space-y-4">
                    <button className="w-full flex items-center justify-center text-left p-3 bg-gray-800/60 rounded-lg hover:bg-gray-800">
                        <Copy className="w-5 h-5 mr-3 text-gray-400" />
                        <div>
                           <p className="font-semibold">Copy Sharable Link</p>
                           <p className="text-xs text-gray-500">evently.com/e/annual-tech-summit</p>
                        </div>
                    </button>
                    <SecondaryButton className="w-full" onClick={() => { setSuccessModalOpen(false); navigateTo(PAGES.ORGANIZER_EVENTS); }}>
                       Back to My Events
                    </SecondaryButton>
                </div>
            </div>
        </div>
    );
};