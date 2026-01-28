import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useMemo } from 'react';
import { FormProvider } from './contexts/FormContext';
import ApplicationForm from './components/ApplicationForm';
import Footer from './components/Footer';
import WelcomeSection from './components/WelcomeSection';
import VideoSuggestion from './components/VideoSuggestion';
import { AnimatedTestimonials } from './components/AnimatedTestimonials';

// Home Page Component
const HomePage = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate('/application');
  };

  const testimonials = useMemo(
    () => [
      {
        quote:
          'I took the co-founder role so that I can get closer to my CHRO and fire you all when I get into a fight with her.',
        name: 'Nillohit Debnath',
        designation: 'Co-Founder, Brahma',
        src: 'Nil Da.JPG',
        instagram: 'https://www.instagram.com/nillohit__/',
      },
      {
        quote:
          'I look for love under the influence of heart but my brain registers them as my clients.',
        name: 'Krishnendu Manna',
        designation: 'Co-Founder, Brahma',
        src: 'Nendu.webp',
        instagram: 'https://www.instagram.com/krishaiden/',
      },
      {
        quote:
          'Intimidation is a void, like you all try to fill it and consume it with different people everyday.',
        name: 'Sanjana Sengupta',
        designation: 'CHRO, Brahma',
        src: 'Sanjana.jpg',
        instagram: 'https://www.instagram.com/shonj.oo',
      },
      {
        quote:
          'Well good enough rizz will take you dates but heavy pockets brings them to my bed.',
        name: 'Abdus Samim',
        designation: 'CMO, Brahma',
        src: 'Abdus.webp',
        instagram: 'https://www.instagram.com/samim_3183',
      },
      {
        quote:
          'Spiders shoot webs but can\'t design them well enough to trap an employee / a fine shyte.',
        name: 'Ayush Gupta',
        designation: 'CTO, Brahma',
        src: 'Ayush.jpg',
        instagram: 'https://www.instagram.com/tiku_badmosh_04/',
      },
    ],
    []
  );

  return (
    <>
      <WelcomeSection onStartClick={handleStartClick} />
      <VideoSuggestion />
      <AnimatedTestimonials testimonials={testimonials} autoplay />
      <Footer />
    </>
  );
};

// Application Page Component
const ApplicationPage = () => {
  return (
    <div className="flex-grow">
      <FormProvider>
        <ApplicationForm />
      </FormProvider>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router basename="/">
      <div className="min-h-screen flex flex-col text-white bg-gradient-to-br from-black via-[#0f0f1a] to-[#1a1a2e]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/application" element={<ApplicationPage />} />
          {/* Catch all route - redirect unknown paths to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;