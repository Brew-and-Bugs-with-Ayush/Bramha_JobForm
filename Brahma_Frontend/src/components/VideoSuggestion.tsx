import React from 'react';
import { PlayCircle } from 'lucide-react';

const VideoSuggestion = () => {
  const videos = [
    {
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "YouTube video 1",
      description: "Creative transitions & effects for social media."
    },
    {
      src: "https://www.youtube.com/embed/3JZ_D3ELwOQ",
      title: "YouTube video 2",
      description: "Cinematic storytelling with polished color grading."
    },
    {
      src: "https://www.youtube.com/embed/tVj0ZTS4WF4",
      title: "YouTube video 3",
      description: "Fast-paced reel with advanced motion graphics."
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-8 py-24 font-sans antialiased">
      <h2 className="mx-auto mb-12 w-fit rounded-full bg-neutral-800 px-6 py-3 text-center text-xl font-semibold text-neutral-200 shadow-sm">
        Video References for Editors
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {videos.map((video, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-3xl border border-zinc-800 shadow-xl p-4 max-w-[420px] mx-auto"
          >
            <div className="rounded-2xl overflow-hidden aspect-video bg-black max-h-[360px] md:max-h-[400px]">
              <iframe
                className="w-full h-full"
                src={video.src}
                title={video.title}
                frameBorder="0"
                allowFullScreen
              />
            </div>
            <div className="p-8 text-center">
              <div className="flex justify-center items-center gap-3 text-blue-500 mb-4">
                <PlayCircle size={28} />
                <h3 className="text-2xl font-semibold">{video.title}</h3>
              </div>
              <p className="text-base text-zinc-300 leading-relaxed max-w-[360px] mx-auto">
                {video.description}
              </p>
            </div>
          </div>
        ))} 
      </div>
    </div>
  );
};

export default VideoSuggestion;
