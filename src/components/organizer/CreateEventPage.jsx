'use client';
import React from 'react';
import { Feather, Tag, Home, MapPin, ImageIcon, Calendar as CalendarIcon, Ticket, Users } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { OrganizerHeader } from '../shared/OrganizerHeader';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';

const FormSection = ({ title, children }) => (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
        <h3 className="text-2xl font-bold mb-6">{title}</h3>
        <div className="space-y-4">{children}</div>
    </div>
);
const FormInput = ({ label, type = 'text', placeholder, icon: Icon }) => (
    <div>
        <label className="text-sm font-semibold text-gray-400 mb-2 block">{label}</label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                <Icon className="w-5 h-5"/>
            </div>
            <input type={type} placeholder={placeholder} className="w-full pl-10 pr-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
        </div>
    </div>
);
const FormTextarea = ({ label, placeholder }) => (
    <div>
        <label className="text-sm font-semibold text-gray-400 mb-2 block">{label}</label>
        <textarea rows="5" placeholder={placeholder} className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
    </div>
);

export const CreateEventPage = () => {
    const { navigateTo, handlePublishEvent, PAGES } = useAppContext();
    return (
        <div className="bg-black min-h-screen text-white">
            <OrganizerHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                 <div className="flex justify-between items-center mb-8">
                    <h2 className="text-4xl font-bold">Create New Event</h2>
                    <div className="flex space-x-4">
                        <SecondaryButton onClick={() => navigateTo(PAGES.ORGANIZER_EVENTS)}>Save as Draft</SecondaryButton>
                        <PrimaryButton onClick={handlePublishEvent}>Publish Event</PrimaryButton>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <FormSection title="Event Details">
                            <FormInput label="Event Title" placeholder="e.g., Annual Tech Summit 2025" icon={Feather} />
                            <FormTextarea label="Event Description" placeholder="Provide a detailed description of your event for attendees..." />
                             <FormInput label="Category" placeholder="e.g., Technology, Music, Art" icon={Tag} />
                        </FormSection>
                         <FormSection title="Event Location">
                             <FormInput label="Venue Name" placeholder="e.g., Grand Convention Center" icon={Home} />
                             <FormInput label="Address" placeholder="123 Main Street, New City, 110001" icon={MapPin} />
                        </FormSection>
                    </div>
                    <div className="space-y-8">
                        <FormSection title="Banner Image">
                             <div className="w-full h-48 bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center text-gray-500">
                                <ImageIcon className="w-12 h-12 mb-2" />
                                <p className="text-sm">Click to upload image</p>
                                <p className="text-xs">PNG, JPG, GIF up to 10MB</p>
                            </div>
                        </FormSection>
                        <FormSection title="Date & Time">
                            <FormInput label="Start Date & Time" type="datetime-local" icon={CalendarIcon} />
                            <FormInput label="End Date & Time" type="datetime-local" icon={CalendarIcon} />
                        </FormSection>
                        <FormSection title="Ticketing">
                            <FormInput label="Ticket Name" placeholder="e.g., General Admission" icon={Ticket} />
                            <div className="grid grid-cols-2 gap-4">
                               <FormInput label="Quantity" type="number" placeholder="1000" icon={Users} />
                               <FormInput label="Price (₹)" type="number" placeholder="e.g., 2500" icon={Tag} />
                            </div>
                        </FormSection>
                    </div>
                </div>
            </main>
        </div>
    );
};