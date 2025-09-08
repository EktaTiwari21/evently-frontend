'use client';
import React, { useState, useContext, createContext } from 'react';

const AppContext = createContext();

export const PAGES = {
  HOME: 'home', LOGIN: 'login', ADMIN_LOGIN: 'admin_login', DISCOVER: 'discover', EVENT_DETAILS: 'event_details',
  HISTORY: 'history', WALLET: 'wallet', PROFILE: 'profile', ORGANIZER_DASHBOARD: 'organizer_dashboard',
  ORGANIZER_EVENTS: 'organizer_events', ORGANIZER_ANALYTICS: 'organizer_analytics', ORGANIZER_PROFILE: 'organizer_profile',
  BUY_NFC_TAG: 'buy_nfc_tag', NFC_TAG_DISPLAY: 'nfc_tag_display', CREATE_EVENT: 'create_event',
};

export const AppProvider = ({ children }) => {
  const [activePage, setActivePage] = useState(PAGES.HOME);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isSuccessModalOpen, setSuccessModalOpen] = useState(false);

  const navigateTo = (page) => setActivePage(page);
  const handleLoginSuccess = () => navigateTo(PAGES.DISCOVER);
  const handleAdminLoginSuccess = () => navigateTo(PAGES.ORGANIZER_DASHBOARD);
  const handleNFCValidationSuccess = () => navigateTo(PAGES.NFC_TAG_DISPLAY);
  const handleEventClick = (eventData) => { setSelectedEvent(eventData); navigateTo(PAGES.EVENT_DETAILS); };
  const handlePublishEvent = () => setSuccessModalOpen(true);

  const value = {
    activePage, selectedEvent, isNotificationsOpen, isSuccessModalOpen,
    navigateTo, handleLoginSuccess, handleAdminLoginSuccess, handleNFCValidationSuccess,
    handleEventClick, handlePublishEvent, setNotificationsOpen, setSuccessModalOpen,
    PAGES
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);