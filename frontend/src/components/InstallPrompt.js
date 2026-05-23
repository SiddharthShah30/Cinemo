import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if already installed
    const isStandalone = window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;
    setIsInstalled(isStandalone);

    // Listen for install prompt
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Hide prompt on app start page
    window.addEventListener('appinstalled', () => {
      setShowPrompt(false);
      setDeferredPrompt(null);
    });

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setShowPrompt(false);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled || !showPrompt || location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <div className="install-banner">
      <div className="install-content">
        <p>Install Cinemo to your device for a better experience</p>
        <div className="install-actions">
          <button className="install-btn" onClick={handleInstall}>
            Install App
          </button>
          <button className="install-dismiss" onClick={() => setShowPrompt(false)}>
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

export default InstallPrompt;
