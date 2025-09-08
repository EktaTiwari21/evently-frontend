'use client';
import React from 'react';

export const SecondaryButton = ({ children, className = '', onClick = () => {} }) => (
  <button onClick={onClick} className={`flex items-center justify-center px-8 py-3 bg-transparent border border-gray-500 text-white font-semibold rounded-lg hover:bg-gray-800/60 transition-colors duration-300 ${className}`}>
    {children}
  </button>
);