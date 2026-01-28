import React from 'react';

type WelcomeSectionProps = {
    onStartClick: () => void;
};

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onStartClick }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-[#0f0f1a] to-[#1a1a2e] flex flex-col md:flex-row items-center justify-center text-white">
            <div className="md:w-1/2 px-8 md:px-16 py-12 flex flex-col justify-center space-y-6">
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
                    Welcome to the <span className="text-blue-400">Brahma Hiring Portal</span>
                </h1>
                <p className="text-xl max-w-lg text-gray-300">
                    Embark on your career journey with us. Submit your application below to join our innovative team and build the future together.
                </p>
                <button
                    onClick={onStartClick}
                    className="mt-6 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white transition"
                >
                    Start Application
                </button>
            </div>

            <div className="md:w-1/2 w-full h-80 md:h-[480px] flex items-center justify-center perspective-1000">
                {/* Main circular container with film strip effect */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">

                    {/* Outer rotating film reel */}
                    <div className="absolute inset-0 rounded-full border-8 border-slate-800 animate-spin-slow shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        {/* Film reel holes */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full"></div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full"></div>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rounded-full"></div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rounded-full"></div>

                        {/* Corner holes */}
                        <div className="absolute top-8 left-8 w-3 h-3 bg-slate-900 rounded-full"></div>
                        <div className="absolute top-8 right-8 w-3 h-3 bg-slate-900 rounded-full"></div>
                        <div className="absolute bottom-8 left-8 w-3 h-3 bg-slate-900 rounded-full"></div>
                        <div className="absolute bottom-8 right-8 w-3 h-3 bg-slate-900 rounded-full"></div>
                    </div>

                    {/* Middle ring with gradient - timeline effect */}
                    <div className="absolute inset-6 rounded-full border-4 border-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 animate-spin-reverse shadow-[0_0_30px_rgba(168,85,247,0.6)]">
                        {/* Playhead indicator */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-6 bg-white shadow-lg"></div>
                    </div>

                    {/* Inner glow effect */}
                    <div className="absolute inset-12 rounded-full bg-gradient-to-br from-purple-500/30 via-pink-500/30 to-orange-500/30 blur-lg animate-pulse-slow"></div>

                    {/* Image container - SIMPLIFIED WITHOUT HOVER EFFECT */}
                    <div className="absolute inset-10 md:inset-12 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-white">
                        {/* Camera image with proper fitting */}
                        <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-white p-4">
                            <img
                                src="/vuu6_cptk_140923.jpg"
                                alt="Video Editor"
                                className="w-full h-full object-contain"
                                style={{
                                    animation: 'none',
                                    transform: 'rotate(0deg)'
                                }}
                            />
                        </div>

                        {/* Scan line effect - subtle animation */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan pointer-events-none rounded-full"></div>
                    </div>

                    {/* Corner frame markers (like video editing software) */}
                    <div className="absolute top-8 left-8 w-6 h-6 border-t-2 border-l-2 border-purple-500"></div>
                    <div className="absolute top-8 right-8 w-6 h-6 border-t-2 border-r-2 border-purple-500"></div>
                    <div className="absolute bottom-8 left-8 w-6 h-6 border-b-2 border-l-2 border-purple-500"></div>
                    <div className="absolute bottom-8 right-8 w-6 h-6 border-b-2 border-r-2 border-purple-500"></div>

                    {/* Floating video editing icons */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg animate-float">
                        4K
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg animate-float-delay">
                        HD
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeSection;
