
import React from 'react';
import { Page } from '../types';
import { PawPrintIcon } from './icons/PawPrintIcon';

interface HeaderProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
    const navLinkClasses = (page: Page) => 
        `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
            currentPage === page 
                ? 'bg-sky-600 text-white' 
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
        }`;

    return (
        <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <PawPrintIcon className="h-8 w-8 text-sky-400 mr-3" />
                        <span className="text-xl font-bold text-white">AI Animal Identifier</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setCurrentPage('home')} className={navLinkClasses('home')}>
                            Home
                        </button>
                        <button onClick={() => setCurrentPage('about')} className={navLinkClasses('about')}>
                            About
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
};
