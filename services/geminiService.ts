
import { GoogleGenAI, Type } from "@google/genai";
import { AnimalData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

function fileToGenerativePart(base64: string, mimeType: string) {
    return {
      inlineData: {
        data: base64,
        mimeType
      },
    };
}

export const identifyAnimal = async (base64Image: string, mimeType: string): Promise<{ animalName: string; confidence: number } | null> => {
    try {
        const imagePart = fileToGenerativePart(base64Image, mimeType);
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    imagePart,
                    { text: `Identify the animal in this image. Respond in JSON format with two keys: "animalName" and "confidence" (a number between 0 and 1 representing your certainty). If it's not an animal or you cannot identify it, return "Unknown" for animalName and 0 for confidence.` }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        animalName: { type: Type.STRING },
                        confidence: { type: Type.NUMBER }
                    },
                }
            }
        });

        const text = response.text.trim();
        const data = JSON.parse(text);

        if (data && typeof data.animalName === 'string' && typeof data.confidence === 'number') {
            return data;
        }
        return null;

    } catch (error) {
        console.error("Error identifying animal:", error);
        return null;
    }
};

export const getAnimalDetails = async (animalName: string): Promise<AnimalData | null> => {
    if (!animalName || animalName.toLowerCase() === 'unknown') {
        return null;
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Provide detailed information about the ${animalName}.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        commonName: { type: Type.STRING },
                        scientificName: { type: Type.STRING },
                        habitat: { type: Type.STRING },
                        diet: { type: Type.STRING },
                        lifespan: { type: Type.STRING },
                        conservationStatus: { type: Type.STRING },
                        funFacts: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    },
                    required: ["commonName", "scientificName", "habitat", "diet", "lifespan", "conservationStatus", "funFacts"]
                }
            }
        });

        const text = response.text.trim();
        const data: AnimalData = JSON.parse(text);
        return data;

    } catch (error) {
        console.error("Error getting animal details:", error);
        return null;
    }
};
