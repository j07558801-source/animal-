
import React from 'react';
import { IdentificationResult } from '../types';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

interface ResultDisplayProps {
    result: IdentificationResult;
    imageSrc: string;
    onReset: () => void;
}

const InfoCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="bg-slate-700/50 p-4 rounded-lg">
        <p className="text-sm font-semibold text-sky-400 mb-1">{label}</p>
        <p className="text-slate-200">{value}</p>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, imageSrc, onReset }) => {
    if (result.animalName === 'Unknown') {
        return (
             <div className="text-center p-8 bg-slate-800 rounded-lg shadow-lg max-w-2xl mx-auto">
                <img src={imageSrc} alt="Unidentified subject" className="max-h-64 mx-auto rounded-lg mb-6 shadow-lg"/>
                <h2 className="text-3xl font-bold text-amber-400 mb-4">Could Not Identify Animal</h2>
                <p className="text-slate-300 mb-6">
                    We couldn't confidently identify an animal in the image provided. This might happen if the subject is not an animal, is too far away, or is obscured.
                </p>
                <button 
                  onClick={onReset} 
                  className="mt-4 px-6 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                    <ArrowPathIcon className="w-5 h-5" /> Try Again
                </button>
            </div>
        )
    }

    const { animalName, confidence, details } = result;

    return (
        <div className="bg-slate-800 rounded-xl shadow-2xl max-w-4xl mx-auto p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="md:w-1/3 flex-shrink-0">
                    <img src={imageSrc} alt={animalName} className="w-full h-auto object-cover rounded-lg shadow-lg"/>
                    <button 
                        onClick={onReset} 
                        className="mt-4 w-full px-6 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <ArrowPathIcon className="w-5 h-5" /> Analyze Another
                    </button>
                </div>
                <div className="md:w-2/3">
                    <h2 className="text-4xl font-bold text-white">{details?.commonName || animalName}</h2>
                    {details?.scientificName && <p className="text-lg italic text-slate-400 mb-4">{details.scientificName}</p>}
                    
                    <div className="w-full bg-slate-700 rounded-full h-2.5 mb-4">
                        <div className="bg-sky-500 h-2.5 rounded-full" style={{ width: `${confidence * 100}%` }}></div>
                    </div>
                    <p className="text-sm text-slate-300 text-right mb-6">Confidence: <span className="font-bold text-sky-400">{(confidence * 100).toFixed(1)}%</span></p>

                    {details ? (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoCard label="Habitat" value={details.habitat} />
                                <InfoCard label="Diet" value={details.diet} />
                                <InfoCard label="Lifespan" value={details.lifespan} />
                                <InfoCard label="Conservation Status" value={details.conservationStatus} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mt-6 mb-3">Fun Facts</h3>
                                <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
                                    {details.funFacts.map((fact, index) => (
                                        <li key={index}>{fact}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <p className="text-slate-400">Detailed information could not be retrieved.</p>
                    )}
                </div>
            </div>
        </div>
    );
};
