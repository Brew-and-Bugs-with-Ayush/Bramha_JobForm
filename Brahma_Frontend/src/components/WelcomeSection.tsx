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

            <div className="md:w-1/2 w-full h-80 md:h-[480px] flex items-center justify-center">
                {/* Revolving circular frame */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-full border-4 border-blue-400 animate-spin-slow shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                    <img
                        src="WhatsApp Image 2025-05-20 at 12.51.40_668839b1.jpg"
                        alt="Welcome"
                        className="absolute h-56 w-56 md:h-72 md:w-72 object-cover rounded-full border-4 border-white shadow-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default WelcomeSection;
