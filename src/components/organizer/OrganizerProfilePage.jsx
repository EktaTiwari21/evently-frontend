'use client';
import React from 'react';
import { UserCircle, Upload } from 'lucide-react';
import { OrganizerHeader } from '../shared/OrganizerHeader';
import { PrimaryButton } from '../shared/PrimaryButton';

export const OrganizerProfilePage = () => {
    return (
        <div className="bg-black min-h-screen text-white">
            <OrganizerHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <h2 className="text-4xl font-bold mb-8">Organizer Profile</h2>
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="flex flex-col items-center">
                             <UserCircle className="w-32 h-32 text-gray-600 mb-4" />
                             <button className="text-sm flex items-center bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700">
                                 <Upload className="w-4 h-4 mr-2" /> Upload Photo
                             </button>
                        </div>
                        <div className="flex-grow text-center md:text-left">
                            <form className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-400">Display Name</label>
                                    <input type="text" defaultValue="Jayesh Thakkar" className="w-full mt-1 px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg"/>
                                </div>
                                 <div>
                                    <label className="text-sm text-gray-400">Public Bio</label>
                                    <textarea rows="4" placeholder="Tell attendees about yourself or your organization..." className="w-full mt-1 px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg"></textarea>
                                </div>
                                <PrimaryButton className="w-full md:w-auto">Save Changes</PrimaryButton>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};