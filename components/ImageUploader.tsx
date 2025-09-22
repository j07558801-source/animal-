
import React, { useState, useRef, useCallback } from 'react';
import { CameraIcon } from './icons/CameraIcon';
import { UploadIcon } from './icons/UploadIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

interface ImageUploaderProps {
    onAnalyze: (base64: string, mimeType: string) => void;
}

type Mode = 'upload' | 'camera';

const readFileAsBase64 = (file: File): Promise<{base64: string, mimeType: string}> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            const base64 = result.split(',')[1];
            resolve({ base64, mimeType: file.type });
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onAnalyze }) => {
    const [mode, setMode] = useState<Mode>('upload');
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const startCamera = useCallback(async () => {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    streamRef.current = stream;
                    setIsCameraOn(true);
                    setCameraError(null);
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                setCameraError("Could not access camera. Please check permissions and try again.");
                setIsCameraOn(false);
            }
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if(videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsCameraOn(false);
    }, []);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                const { base64, mimeType } = await readFileAsBase64(file);
                onAnalyze(base64, mimeType);
            } catch (error) {
                console.error("Error reading file:", error);
            }
        }
    };

    const handleCapture = () => {
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext('2d');
            if(ctx){
                ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                const base64 = dataUrl.split(',')[1];
                onAnalyze(base64, 'image/jpeg');
                stopCamera();
            }
        }
    };
    
    const toggleCamera = () => {
        if (isCameraOn) {
            stopCamera();
        } else {
            startCamera();
        }
    };

    const handleModeChange = (newMode: Mode) => {
        if (isCameraOn) stopCamera();
        setMode(newMode);
    }
    
    const tabClasses = (tabMode: Mode) => 
        `flex-1 py-3 px-4 text-center font-semibold rounded-t-lg cursor-pointer transition-colors duration-200 flex items-center justify-center gap-2 ${
            mode === tabMode ? 'bg-slate-700 text-sky-400' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
        }`;

    return (
        <div className="bg-slate-800 rounded-xl shadow-2xl max-w-lg mx-auto overflow-hidden">
            <div className="flex">
                <button onClick={() => handleModeChange('upload')} className={tabClasses('upload')}>
                    <UploadIcon className="w-5 h-5" /> Upload Image
                </button>
                <button onClick={() => handleModeChange('camera')} className={tabClasses('camera')}>
                    <CameraIcon className="w-5 h-5" /> Use Camera
                </button>
            </div>
            <div className="p-6">
                {mode === 'upload' && (
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-600 rounded-lg p-10 text-center">
                        <UploadIcon className="w-12 h-12 text-slate-500 mb-4" />
                        <p className="mb-2 text-slate-300">Drag & drop an image here or</p>
                        <label className="cursor-pointer bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700 transition-colors">
                            <span>Browse Files</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                        </label>
                    </div>
                )}
                {mode === 'camera' && (
                    <div className="flex flex-col items-center">
                        <div className="w-full aspect-video bg-black rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                            <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${!isCameraOn && 'hidden'}`}></video>
                             {!isCameraOn && <CameraIcon className="w-16 h-16 text-slate-600" />}
                        </div>
                        {cameraError && <p className="text-red-400 text-sm mb-4">{cameraError}</p>}
                        {isCameraOn ? (
                            <div className="flex space-x-4">
                               <button onClick={handleCapture} className="flex-1 bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700 transition-colors flex items-center justify-center gap-2">
                                    <CameraIcon className="w-5 h-5" /> Capture
                                </button>
                                <button onClick={toggleCamera} className="bg-slate-600 text-white px-5 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                                    Stop Camera
                                </button>
                            </div>
                        ) : (
                             <button onClick={toggleCamera} className="bg-slate-600 text-white px-5 py-2 rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                                <CameraIcon className="w-5 h-5" /> Start Camera
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
