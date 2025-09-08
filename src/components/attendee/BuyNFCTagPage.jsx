'use client';
import React, { useState } from 'react';
import { Wifi } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { LoggedInHeader } from '../shared/LoggedInHeader';
import { PrimaryButton } from '../shared/PrimaryButton';

export const BuyNFCTagPage = () => {
    const { handleNFCValidationSuccess } = useAppContext();
    const [validationCode, setValidationCode] = useState('');
    const [validationStatus, setValidationStatus] = useState('idle');

    const handleValidation = (e) => {
        e.preventDefault();
        // This is a test simulation. We only accept 'VALID' as the correct code.
        if (validationCode === 'VALID') {
            handleNFCValidationSuccess();
        } else {
            setValidationStatus('error');
        }
    };

    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12 flex items-center justify-center">
                <div className="w-full max-w-lg bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center">
                    <Wifi className="w-16 h-16 mx-auto text-blue-400 mb-4" />
                    <h2 className="text-3xl font-bold mb-2">Get Your Evently NFC Tag</h2>
                    <p className="text-gray-400 mb-8">Enter your validation code to claim your NFC tag for seamless event check-ins.</p>
                    <form onSubmit={handleValidation} className="space-y-4">
                        <input
                            type="text"
                            placeholder="Enter Validation Code"
                            value={validationCode}
                            onChange={(e) => setValidationCode(e.target.value.toUpperCase())}
                            className="w-full text-center tracking-widest font-mono px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                        {validationStatus === 'error' && (
                            <p className="text-red-400 text-sm">Invalid code. Please check the code and try again.</p>
                        )}
                        <PrimaryButton type="submit" className="w-full">
                            Verify & Claim Tag
                        </PrimaryButton>
                    </form>
                </div>
            </main>
        </div>
    );
};