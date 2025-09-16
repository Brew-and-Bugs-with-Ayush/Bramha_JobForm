import React from 'react';
import { Video } from 'lucide-react';

const FormHeader: React.FC = () => {
  return (
    <div className="mb-8 text-center">
      <div className="inline-flex items-center justify-center bg-zinc-800 p-3 rounded-full mb-4 border border-zinc-700">
        <Video
          className="w-8 h-8 text-white"
          aria-label="Video editor icon"
          role="img"
        />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
        Video Editor Application
      </h1>
      <p className="text-lg text-white max-w-2xl mx-auto">
        Join our team of talented video editors and work on exciting projects. 
        Please fill out the application below to help us understand your skills and experience.
      </p>
    </div>
  );
};

export default FormHeader;