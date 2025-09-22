
import React from 'react';

export const AboutPage: React.FC = () => {
    return (
        <div className="container mx-auto max-w-3xl bg-slate-800 p-8 rounded-2xl shadow-2xl">
            <h1 className="text-4xl font-bold text-sky-400 mb-6">About This App</h1>
            
            <div className="space-y-6 text-slate-300">
                <section>
                    <h2 className="text-2xl font-semibold text-white mb-3">What is the AI Animal Identifier?</h2>
                    <p>
                        This application is a smart tool designed to recognize different animal species from images. Whether you upload a photo from your device or use your camera for a live view, our AI-powered system analyzes the image and tells you what animal it is, along with fascinating details about it.
                    </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-white mb-3">How It Works</h2>
                    <p>
                        The magic behind the identification process is Google's Gemini API, a powerful multimodal AI model. Here's a step-by-step breakdown of the process:
                    </p>
                    <ol className="list-decimal list-inside mt-2 space-y-2 pl-4">
                        <li><strong>Image Input:</strong> You provide an image through file upload or by capturing a photo with your camera.</li>
                        <li><strong>AI Analysis:</strong> The image is securely sent to the Gemini API. The model analyzes the visual data to identify the primary animal subject.</li>
                        <li><strong>Identification & Confidence:</strong> The API returns the identified animal's name and a confidence score, indicating how certain the model is about its prediction.</li>
                        <li><strong>Information Retrieval:</strong> Once the animal is identified, a second request is made to the Gemini API to fetch a structured set of information, including its scientific name, habitat, diet, and fun facts.</li>
                        <li><strong>Display Results:</strong> All this information is then presented to you in a clear and organized format.</li>
                    </ol>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-white mb-3">Technology Stack</h2>
                    <p>
                        This web application is built entirely on modern web technologies, demonstrating a full-stack experience within the browser:
                    </p>
                    <ul className="list-disc list-inside mt-2 space-y-2 pl-4">
                        <li><strong>Frontend:</strong> Built with <span className="font-semibold text-sky-400">React</span> and <span className="font-semibold text-sky-400">TypeScript</span> for a robust and interactive user interface.</li>
                        <li><strong>Styling:</strong> Styled with <span className="font-semibold text-sky-400">Tailwind CSS</span> for a clean, responsive, and modern design.</li>
                        <li><strong>AI Engine:</strong> Powered by the <span className="font-semibold text-sky-400">Google Gemini API</span> for both image recognition and data retrieval.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
};
