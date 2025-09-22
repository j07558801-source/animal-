
import React, { useState } from 'react';
import { ImageUploader } from './ImageUploader';
import { ResultDisplay } from './ResultDisplay';
import { Loader } from './Loader';
import { identifyAnimal, getAnimalDetails } from '../services/geminiService';
import { IdentificationResult } from '../types';

export const HomePage: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<IdentificationResult | null>(null);
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const handleImageAnalysis = async (base64: string, mimeType: string) => {
        setIsLoading(true);
        setError(null);
        setResult(null);
        setImageSrc(`data:${mimeType};base64,${base64}`);

        try {
            const identification = await identifyAnimal(base64, mimeType);
            if (identification && identification.animalName.toLowerCase() !== 'unknown') {
                const details = await getAnimalDetails(identification.animalName);
                setResult({
                    animalName: identification.animalName,
                    confidence: identification.confidence,
                    details: details,
                });
            } else {
                 setResult({
                    animalName: "Unknown",
                    confidence: 0,
                    details: null,
                });
            }
        } catch (err) {
            setError("An error occurred during analysis. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
      setResult(null);
      setImageSrc(null);
      setError(null);
      setIsLoading(false);
    }

    return (
        <div className="container mx-auto max-w-4xl">
            {isLoading && <Loader />}
            {!isLoading && !result && (
                <ImageUploader onAnalyze={handleImageAnalysis} />
            )}
             {error && (
                <div className="text-center p-8 bg-slate-800 rounded-lg shadow-lg">
                    <p className="text-red-400 text-lg">{error}</p>
                    <button 
                      onClick={handleReset} 
                      className="mt-4 px-6 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors"
                    >
                      Try Again
                    </button>
                </div>
            )}
            {!isLoading && result && imageSrc && (
                <ResultDisplay result={result} imageSrc={imageSrc} onReset={handleReset}/>
            )}
        </div>
    );
};
