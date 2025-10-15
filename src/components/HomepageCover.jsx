import React, { useEffect, useState } from 'react';
import FullScreenCover from '../components/ui/FullScreenCover';

// Settings for the fullscreen cover
const COVER_SETTINGS = {
  title: 'Welcome to ElecXo',
  subtitle: 'Your premier destination for cutting-edge electronics, gadgets, and tech accessories with free shipping on orders over $50',
  ctaText: 'Shop Now',
  ctaLink: '/shop',
  backgroundImage: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80',
  variant: 'dark',
  showSocialLinks: true,
  logoSrc: '/images/elecxo-logo-white.png',
};

// LocalStorage key to track if user has closed the welcome screen
const STORAGE_KEY = 'elecxo_welcome_shown';

const HomepageCover = () => {
  const [showCover, setShowCover] = useState(false);
  
  useEffect(() => {
    // Check if welcome screen has been shown in this session
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    
    // If not shown yet, display it
    if (!hasBeenShown) {
      setShowCover(true);
    }
  }, []);

  const handleCoverClose = () => {
    // Save to localStorage that welcome was shown
    localStorage.setItem(STORAGE_KEY, 'true');
    setShowCover(false);
  };

  const handleCTAClick = () => {
    // Save to localStorage and allow navigation to CTA link
    localStorage.setItem(STORAGE_KEY, 'true');
    // Navigation happens via the ctaLink prop
  };

  return (
    <>
      {showCover && (
        <FullScreenCover
          {...COVER_SETTINGS}
          onClose={handleCoverClose}
          onCTAClick={handleCTAClick}
        />
      )}
    </>
  );
};

export default HomepageCover;