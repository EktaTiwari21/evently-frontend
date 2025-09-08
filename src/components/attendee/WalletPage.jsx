'use client';
import React from 'react';
import { LoggedInHeader } from '../shared/LoggedInHeader';

const PaymentMethodIcon = ({ children }) => (
    <div className="h-12 w-20 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400">
        {children}
    </div>
);

export const WalletPage = () => {
    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12 flex items-center justify-center">
                <div className="w-full max-w-lg bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center">
                    <div className="bg-gray-800/70 rounded-xl p-6 mb-8">
                        <p className="text-gray-400 text-lg">Amount in Wallet</p>
                        <p className="text-5xl font-bold tracking-tighter mt-2">₹12,500</p>
                    </div>
                    <h3 className="text-xl font-semibold mb-6">Payment methods</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        <PaymentMethodIcon><svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5v14h18V5H3zm16 12H5V7h14v10z"/><path d="M7 9h10v2H7z"/></svg></PaymentMethodIcon>
                        <PaymentMethodIcon><svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 4h-17A1.5 1.5 0 002 5.5v13A1.5 1.5 0 003.5 20h17a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0020.5 4zM18 16H6v-2h12v2zm0-4H6v-2h12v2z"/></svg></PaymentMethodIcon>
                        <PaymentMethodIcon><p className="font-bold">G Pay</p></PaymentMethodIcon>
                        <PaymentMethodIcon><p className="font-bold">Paytm</p></PaymentMethodIcon>
                        <PaymentMethodIcon><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg></PaymentMethodIcon>
                        <PaymentMethodIcon><p className="font-bold">VISA</p></PaymentMethodIcon>
                    </div>
                </div>
            </main>
        </div>
    );
};