'use client';
import React from 'react';
import { AppProvider, useAppContext } from '../context/AppContext';

// Import all the page components we created
import { Homepage } from '../components/attendee/Homepage';
import { LoginPage } from '../components/attendee/LoginPage';
import { DiscoverPage } from '../components/attendee/DiscoverPage';
import { EventDetailsPage } from '../components/attendee/EventDetailsPage';
import { HistoryPage } from '../components/attendee/HistoryPage';
import { WalletPage } from '../components/attendee/WalletPage';
import { ProfilePage } from '../components/attendee/ProfilePage';
import { BuyNFCTagPage } from '../components/attendee/BuyNFCTagPage';
import { NFCTagDisplayPage } from '../components/attendee/NFCTagDisplayPage';
import { AdminLoginPage } from '../components/organizer/AdminLoginPage';
import { OrganizerDashboardPage } from '../components/organizer/OrganizerDashboardPage';
import { OrganizerEventsPage } from '../components/organizer/OrganizerEventsPage';
import { OrganizerAnalyticsPage } from '../components/organizer/OrganizerAnalyticsPage';
import { OrganizerProfilePage } from '../components/organizer/OrganizerProfilePage';
import { CreateEventPage } from '../components/organizer/CreateEventPage';

// Import the shared overlay components
import { NotificationsOverlay } from '../components/shared/NotificationsOverlay';
import { SuccessModal } from '../components/shared/SuccessModal';

// This is our main router component. It decides which page to show.
const PageRenderer = () => {
    const { activePage, PAGES } = useAppContext();

    switch (activePage) {
      case PAGES.LOGIN: return <LoginPage />;
      case PAGES.ADMIN_LOGIN: return <AdminLoginPage />;
      case PAGES.DISCOVER: return <DiscoverPage />;
      case PAGES.EVENT_DETAILS: return <EventDetailsPage />;
      case PAGES.HISTORY: return <HistoryPage />;
      case PAGES.WALLET: return <WalletPage />;
      case PAGES.PROFILE: return <ProfilePage />;
      case PAGES.ORGANIZER_DASHBOARD: return <OrganizerDashboardPage />;
      case PAGES.ORGANIZER_EVENTS: return <OrganizerEventsPage />;
      case PAGES.ORGANIZER_ANALYTICS: return <OrganizerAnalyticsPage />;
      case PAGES.ORGANIZER_PROFILE: return <OrganizerProfilePage />;
      case PAGES.BUY_NFC_TAG: return <BuyNFCTagPage />;
      case PAGES.NFC_TAG_DISPLAY: return <NFCTagDisplayPage />;
      case PAGES.CREATE_EVENT: return <CreateEventPage />;
      case PAGES.HOME:
      default: return <Homepage />;
    }
};

// This is the main component for our application.
export default function Home() {
  return (
    // The AppProvider wraps everything, making the global state available to all components.
    <AppProvider>
      <div className="bg-black min-h-screen">
        {/* The PageRenderer component will display the correct page */}
        <PageRenderer />

        {/* The overlay components are placed here so they can appear on top of any page */}
        <NotificationsOverlay />
        <SuccessModal />
      </div>
    </AppProvider>
  );
}