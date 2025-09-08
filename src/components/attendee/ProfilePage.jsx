'use client';
import React from 'react';
import { UserCircle, Link, ChevronLeft, ChevronRight } from 'lucide-react';
import { LoggedInHeader } from '../shared/LoggedInHeader';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';

export const ProfilePage = () => {
    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-8">Profile</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <div className="flex items-center space-x-4 mb-8">
                                <UserCircle className="w-16 h-16 text-gray-500" />
                                <div>
                                    <p className="font-bold text-xl">Emma Wilson</p>
                                    <p className="text-sm text-gray-400">emma.wilson@email.com</p>
                                </div>
                            </div>
                            <form className="space-y-4">
                                <input type="text" defaultValue="Emma Wilson" className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                                <input type="password" placeholder="New Password" className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                                <div className="flex space-x-4">
                                    <PrimaryButton className="w-full">Update Profile</PrimaryButton>
                                    <SecondaryButton className="w-full">Change Password</SecondaryButton>
                                </div>
                            </form>
                            <div className="mt-8">
                                <h3 className="font-bold mb-4">Linked Accounts</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center"><Link className="w-5 h-5 mr-2" /> Social Platform</span>
                                        <button className="text-blue-400 text-sm font-semibold">Connect</button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center"><Link className="w-5 h-5 mr-2" /> Another Platform</span>
                                        <button className="text-red-400 text-sm font-semibold">Disconnect</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-800/50 p-4 rounded-lg">
                            <div className="flex justify-between items-center mb-4">
                                <button className="text-gray-400 hover:text-white"><ChevronLeft/></button>
                                <h4 className="font-semibold">September 2024</h4>
                                <button className="text-gray-400 hover:text-white"><ChevronRight/></button>
                            </div>
                            <div className="grid grid-cols-7 text-center text-xs text-gray-400 mb-2">
                                <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
                            </div>
                            <div className="grid grid-cols-7 text-center text-sm gap-1">
                                {Array.from({length: 35}).map((_, i) => {
                                    const day = i - 1;
                                    const isCurrentMonth = day > 0 && day < 31;
                                    const isToday = day === 9; // Set to today's date
                                    const hasEvent = day === 15 || day === 22 || day === 28;
                                    return <div key={i} className={`p-1 rounded-full ${!isCurrentMonth ? 'text-gray-600' : ''} ${isToday ? 'bg-blue-500 text-white' : ''} ${hasEvent ? 'ring-1 ring-blue-500' : ''}`}>{isCurrentMonth ? day : ''}</div>
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};