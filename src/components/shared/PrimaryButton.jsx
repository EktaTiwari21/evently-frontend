'use client';
import React from 'react';

export const PrimaryButton = ({ children, className = '', onClick = () => {} }) => (
    <button onClick={onClick} className={`flex items-center justify-center px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-colors duration-300 ${className}`}>
      {children}
    </button>
);
