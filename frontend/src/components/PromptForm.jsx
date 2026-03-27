import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const PromptForm = ({ onSubmit, isLoading }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (prompt.trim()) {
            onSubmit(prompt);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A futuristic desert resort with glass domes and AI concierge robots..."
                    className="w-full pl-5 pr-5 py-4 rounded-xl border border-brand-200 bg-white shadow-sm focus:border-brand-400 focus:ring focus:ring-brand-200 focus:ring-opacity-50 transition-all text-brand-800 placeholder-brand-400 outline-none text-lg"
                    disabled={isLoading}
                />
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <Sparkles className="h-5 w-5 text-brand-300" />
                </div>
            </div>
            <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="px-8 flex-shrink-0 bg-brand-800 hover:bg-brand-900 text-white font-medium rounded-xl py-4 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
            >
                {isLoading ? 'Generating Context...' : 'Generate Concept'}
            </button>
        </form>
    );
};

export default PromptForm;
