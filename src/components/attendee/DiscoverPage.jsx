'use client';
import React from 'react';
import { Search } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { LoggedInHeader } from '../shared/LoggedInHeader';

const EventCard = ({ imageUrl, title, description, onClick }) => (
    <div className="bg-gray-900/50 rounded-lg overflow-hidden group border border-gray-800 hover:border-gray-600 transition-all duration-300 cursor-pointer" onClick={onClick}>
        <div className="w-full h-48 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}></div>
        <div className="p-4">
            <h3 className="font-bold text-lg text-white mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
        </div>
    </div>
);

export const DiscoverPage = () => {
    const { handleEventClick } = useAppContext();
    const events = [
        { id: 1, title: 'Tech Innovators Summit', description: 'Discover the latest tech trends.', imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop', location: 'Brand Convention Center, New City', organizer: 'Tech Events Inc.', price: '₹2,500', time: '9:00 AM', duration: '8 hours', guest: 'Dr. Anya Sharma' },
        { id: 2, title: 'Live Music Festival', description: 'Experience the best live bands.', imageUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070&auto=format&fit=crop', location: 'City Open Grounds', organizer: 'Music Fest Co.', price: '₹1,500', time: '6:00 PM', duration: '5 hours', guest: 'DJ Electra' },
        { id: 3, title: 'Contemporary Art Showcase', description: 'Explore modern art from upcoming artists.', imageUrl: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2070&auto=format&fit=crop', location: 'The Modern Art Gallery', organizer: 'Art Collective', price: 'Free', time: '10:00 AM', duration: 'All Day', guest: 'N/A' }
    ];
    return (
        <div className="bg-black min-h-screen text-white">
            <LoggedInHeader />
            <main className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
                <div className="text-center my-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Discover Your Next Experience</h2>
                    <div className="relative max-w-2xl mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search for events by name, location, or organizer..." className="w-full pl-12 pr-4 py-3 bg-gray-900/60 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" />
                    </div>
                </div>
                <h3 className="text-2xl font-bold mb-8">Future Events</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => <EventCard key={event.id} {...event} onClick={() => handleEventClick(event)} />)}
                </div>
            </main>
        </div>
    );
};