import React from 'react';
import { Download, Building, ImageIcon } from 'lucide-react';

const ResultDisplay = ({ description, imageUrl }) => {
    return (
        <div className="w-full mt-8 bg-white rounded-3xl shadow-xl border border-brand-100 overflow-hidden transform transition-all duration-500 opacity-100 translate-y-0">

            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Narrative Side */}
                <div className="p-8 lg:p-10 flex flex-col h-full border-b lg:border-b-0 lg:border-r border-brand-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-brand-100 p-2 text-brand-600 rounded-lg">
                            <Building className="h-5 w-5" />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight text-brand-900">Architectural Narrative</h2>
                    </div>
                    <div className="prose prose-brand text-brand-700 leading-relaxed font-serif flex-grow whitespace-pre-line">
                        {description}
                    </div>
                </div>

                {/* Image Side */}
                <div className="p-8 lg:p-10 flex flex-col h-full bg-brand-50">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-white p-2 text-brand-600 rounded-lg shadow-sm">
                                <ImageIcon className="h-5 w-5" />
                            </div>
                            <h2 className="text-xl font-bold tracking-tight text-brand-900">Concept Visualization</h2>
                        </div>
                        {imageUrl && (
                            <a
                                href={imageUrl}
                                download="concept-image.jpg"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 text-sm font-medium bg-brand-200 text-brand-800 hover:bg-brand-300 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                            >
                                <Download className="h-4 w-4" />
                                <span>Save</span>
                            </a>
                        )}
                    </div>
                    <div className="flex-grow w-full relative min-h-[400px] lg:min-h-full rounded-xl overflow-hidden shadow-inner bg-brand-200">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt="Generated concept"
                                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                            />
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-500">
                                <ImageIcon className="h-10 w-10 opacity-50 mb-3" />
                                <p className="text-sm">Image rendering...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultDisplay;
