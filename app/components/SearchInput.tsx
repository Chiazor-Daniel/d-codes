import { useState, useEffect } from 'react';
import { Rocket } from 'lucide-react';

interface SearchInputProps {
  onSearch?: (query: string) => void;
  isLoading?: boolean;
  placeholder?: string;
}

const PHRASES = [
  "How do I fix a leaky faucet?",
  "How to center a div in CSS?",
  "How do I change a flat tire?",
  "How to bake perfect sourdough bread?",
  "How do I install a ceiling fan?",
  "How to tie a Windsor knot?",
];

export default function SearchInput({ 
  onSearch, 
  isLoading = false,
  placeholder
}: SearchInputProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  
  // Typewriter states
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = PHRASES[phraseIndex];

    const handleType = () => {
      if (isDeleting) {
        setDisplayedText(prev => prev.slice(0, -1));
        setTypingSpeed(50);
      } else {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && displayedText === currentPhrase) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
        setTypingSpeed(500);
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex, typingSpeed]);

  const handleSubmit = () => {
    if (query.trim() && onSearch && !isLaunching) {
      setIsLaunching(true);
      // Wait for launch animation
      setTimeout(() => {
        onSearch(query.trim());
        // Reset after animation
        setTimeout(() => setIsLaunching(false), 1000);
      }, 400);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Main Input Container - Larger, modern rounded rectangle */}
      <div 
        className={`
          bg-[#1e1f20] w-full
          rounded-[32px]
          transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          flex items-center relative group
          border-2 border-transparent
          ${isFocused 
            ? 'border-[#20B8B8]/60 shadow-[0_0_40px_rgba(32,184,184,0.15)]' 
            : 'hover:bg-[#252628]'
          }
        `}
        style={{ 
          minHeight: '120px',
          paddingLeft: '40px',
          paddingRight: '40px',
          paddingTop: '20px',
          paddingBottom: '20px'
        }}
      >
        {/* Placeholder Overlay with Typewriter Effect */}
        {!query && !isFocused && (
          <div 
            className="absolute left-[70px] pointer-events-none flex items-center text-[#8E9297] font-sans text-[20px] pointer-events-none"
            style={{ top: '50%', transform: 'translateY(-50%)' }}
          >
            <span>{placeholder || displayedText}</span>
            {!placeholder && (
              <span className="w-[2px] h-[24px] bg-[#20B8B8] ml-[2px] animate-blink" aria-hidden="true" />
            )}
          </div>
        )}

        {/* Text Input Area - Massive professional padding */}
        <div className="flex-1 flex flex-col justify-center" style={{ marginLeft: '20px' }}>
          <textarea
            className="w-full bg-transparent border-none text-white font-sans text-[20px] leading-relaxed placeholder:text-transparent focus:outline-none focus:ring-0 disabled:opacity-60 resize-none overflow-hidden"
            style={{ 
              paddingLeft: '10px',
              paddingRight: '10px',
              outline: 'none',
              border: 'none',
              boxShadow: 'none'
            }}
            value={query}
            rows={1}
            onChange={(e) => {
              setQuery(e.target.value);
              // Simple auto-resize logic
              e.target.style.height = 'inherit';
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={isLoading}
          />
        </div>

        {/* Animated Rocket Button Section */}
        <div style={{ marginLeft: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, height: '100px', width: '64px', position: 'relative' }}>
          <button 
            onClick={handleSubmit}
            disabled={isLoading || !query.trim() || isLaunching}
            className={`
              flex items-center justify-center w-16 h-16 rounded-full 
              transition-all duration-300 transform relative z-10
              bg-transparent border-none outline-none
              ${isLaunching ? 'animate-rocket-launch' : query.trim() ? 'animate-rocket-bounce' : ''}
              ${!query.trim() ? 'cursor-not-allowed' : 'cursor-pointer'}
            `}
            style={{ minWidth: '64px', minHeight: '64px' }}
            title="Launch Search"
          >
            {isLoading ? (
              <div className="w-7 h-7 border-2 border-transparent border-t-[#20B8B8] rounded-full animate-spin" />
            ) : (
              <div className="relative flex flex-col items-center">
                <Rocket 
                  size={38} 
                  className={`
                    ${query.trim() ? 'text-[#20B8B8] drop-shadow-[0_0_8px_rgba(32,184,184,0.5)]' : 'text-[#2d2e30]'} 
                    ${isLaunching ? '-rotate-45' : ''} 
                    transition-all duration-300
                  `} 
                  strokeWidth={2} 
                />
                
                {/* High-Quality Animated SVG Flame */}
                {query.trim() && !isLoading && !isLaunching && (
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                    <svg width="24" height="40" viewBox="0 0 24 40" className="animate-flame-flicker">
                      {/* Outer Flame Glow */}
                      <path 
                        d="M12 40 C12 40, 22 30, 22 18 C22 6, 12 0, 12 0 C12 0, 2 6, 2 18 C2 30, 12 40, 12 40Z" 
                        fill="url(#outerFlame)"
                        className="opacity-60 blur-[1px]"
                      />
                      {/* Inner Flame Core */}
                      <path 
                        d="M12 36 C12 36, 18 28, 18 18 C18 10, 12 6, 12 6 C12 6, 6 10, 6 18 C6 28, 12 36, 12 36Z" 
                        fill="url(#innerFlame)"
                        className="opacity-90"
                      />
                      <defs>
                        <linearGradient id="outerFlame" x1="12" y1="0" x2="12" y2="40" gradientUnits="userSpaceOnUse">
                          <stop offset="0" stopColor="#20B8B8" stopOpacity="0" />
                          <stop offset="0.5" stopColor="#20B8B8" stopOpacity="0.8" />
                          <stop offset="1" stopColor="#20B8B8" stopOpacity="0.3" />
                        </linearGradient>
                        <linearGradient id="innerFlame" x1="12" y1="6" x2="12" y2="36" gradientUnits="userSpaceOnUse">
                          <stop offset="0" stopColor="white" stopOpacity="0" />
                          <stop offset="0.4" stopColor="white" stopOpacity="1" />
                          <stop offset="1" stopColor="#20B8B8" stopOpacity="0.5" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Extra Glow Point */}
                    <div className="w-6 h-6 bg-[#20B8B8] rounded-full blur-xl opacity-40 absolute bottom-0 animate-flame-glow" />
                  </div>
                )}
              </div>
            )}
            
            {/* Launch Tail Effect */}
            {isLaunching && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-24 w-10 bg-gradient-to-b from-[#20B8B8] to-transparent blur-xl opacity-70 z-[-1]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

