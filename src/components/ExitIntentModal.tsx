import { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

export function ExitIntentModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if modal has been shown in this session
    const shown = sessionStorage.getItem('exitIntentShown');
    if (shown) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Check if mouse is leaving from top of viewport
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
        sessionStorage.setItem('exitIntentShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleClaim = () => {
    // In a real app, this would save the offer or send an email
    alert('Offer claimed! Check your email for your discount code.');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 z-[100]"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-lg mx-4">
        <div className="bg-white p-8 md:p-12 relative">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-[#6B5D52] hover:text-[#8B7355]"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Content */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4A59A] text-white rounded-full mb-6">
              <Sparkles className="w-8 h-8" />
            </div>
            
            <h2 className="text-3xl text-[#8B7355] mb-4">
              Wait! Don't Leave Yet
            </h2>
            
            <p className="text-lg text-[#6B5D52] mb-6">
              Get <span className="text-[#8B7355]">10% off</span> your first order
            </p>

            <div className="bg-[#F5F0EB] p-6 mb-6">
              <p className="text-[#6B5D52] mb-4">
                Plus, enjoy:
              </p>
              <ul className="space-y-2 text-left text-[#6B5D52]">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">✓</span>
                  <span>Free shipping on orders over $100</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">✓</span>
                  <span>Free sample with every order</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A59A]">✓</span>
                  <span>30-day money-back guarantee</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-6 py-3 border-2 border-[#E8DFD8] focus:outline-none focus:border-[#8B7355]"
              />
              <button
                onClick={handleClaim}
                className="w-full bg-[#8B7355] text-white py-3 hover:bg-[#6B5D52] transition-colors"
              >
                Claim My Discount
              </button>
            </div>

            <p className="text-xs text-[#A89080] mt-4">
              By subscribing, you agree to receive marketing emails from ÉLYSÉE
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
