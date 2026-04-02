import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import Hero from './components/landing/Hero';
import Features from './components/landing/Features';
import Templates from './components/landing/Templates';
import HowItWorks from './components/landing/HowItWorks';
import Pricing from './components/landing/Pricing';
import Testimonials from './components/landing/Testimonials';
import FAQ from './components/landing/FAQ';
import Footer from './components/landing/Footer';
import AuthModal from './components/AuthModal';
import ResumeBuilder from './components/ResumeBuilder';

export default function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'builder'>('landing');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentView('landing');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="p-6 flex justify-between items-center border-b border-gray-100">
        <h1 
          className="text-2xl font-bold cursor-pointer" 
          onClick={() => setCurrentView('landing')}
        >
          CVCraft
        </h1>
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <button 
                onClick={() => setCurrentView('builder')}
                className={`font-medium ${currentView === 'builder' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Resume Builder
              </button>
              <span className="text-sm text-gray-400 mx-2">|</span>
              <span className="text-sm text-gray-600">{user.email}</span>
              <button 
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => openAuthModal('login')} className="text-gray-600 hover:text-gray-900 font-medium">Login</button>
              <button onClick={() => openAuthModal('signup')} className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors">Sign Up</button>
            </>
          )}
        </div>
      </nav>
      
      {currentView === 'landing' ? (
        <>
          <Hero />
          <Features />
          <Templates />
          <HowItWorks />
          <Pricing />
          <Testimonials />
          <FAQ />
          <Footer />
        </>
      ) : (
        <ResumeBuilder />
      )}
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
}
