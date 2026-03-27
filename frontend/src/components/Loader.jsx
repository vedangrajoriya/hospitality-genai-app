import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 shadow-sm border border-brand-100 rounded-2xl bg-white/50 backdrop-blur-sm">
            <Loader2 className="h-10 w-10 text-brand-500 animate-spin mb-4" />
            <p className="text-brand-600 font-medium text-lg animate-pulse">{message || 'Generating concept...'}</p>
            <p className="text-brand-400 text-sm mt-1">This might take a few seconds as our AI works its magic.</p>
        </div>
    );
};

export default Loader;
