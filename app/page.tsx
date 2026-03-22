"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchInput from "./components/SearchInput";
import Logo from "./components/Logo";

export default function Dashboard() {
  const [activeNavItem, setActiveNavItem] = useState("new");
  const [isSearching, setIsSearching] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Start closed like Gemini

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    console.log("Searching for:", query);

    // Simulate search delay (replace with actual API call)
    setTimeout(() => {
      setIsSearching(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex bg-[#0d0e0e]">
      {/* Sidebar Navigation */}
      <Sidebar
        activeItem={activeNavItem}
        onItemClick={setActiveNavItem}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content - center vertically, then "push" up with padding */}
      <main
        className={`flex-1 ${isSidebarOpen ? "ml-[280px]" : "ml-[60px]"} flex flex-col items-center justify-center px-8 min-h-screen transition-all duration-300 ease-in-out`}
      >
        <div className="w-full max-w-[700px] flex flex-col items-center pb-40">
          {/* Logo Section */}
          <div className="mb-16">
            <Logo />
          </div>

          {/* Search Input - Gemini style */}
          <div className="w-full">
            <SearchInput
              onSearch={handleSearch}
              isLoading={isSearching}
            />
          </div>

          {/* Social Auth Buttons - Professional & Modern */}
          <div
            className="flex flex-row gap-3 justify-center animate-slide-up"
            style={{
              animationDelay: "0.2s",
              animationFillMode: "both",
              marginTop: "40px",
            }}
          >
            {/* Google Button */}
            <button className="relative group flex items-center justify-center gap-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 text-white px-6 py-3.5 rounded-[10px] transition-all duration-300 cursor-pointer backdrop-blur-md hover:shadow-lg hover:shadow-white/5 active:scale-95 whitespace-nowrap">
              <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none" />
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="group-hover:scale-110 transition-transform duration-300"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-base font-medium tracking-wide">
                Continue with Google
              </span>
            </button>

            {/* Apple Button */}
            <button className="relative group flex items-center justify-center gap-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 text-white px-6 py-3.5 rounded-[10px] transition-all duration-300 cursor-pointer backdrop-blur-md hover:shadow-lg hover:shadow-white/5 active:scale-95 whitespace-nowrap">
              <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-gray-400/0 to-gray-400/0 group-hover:from-gray-400/5 group-hover:to-gray-400/5 transition-all duration-300 pointer-events-none" />
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="group-hover:scale-110 transition-transform duration-300"
              >
                <path
                  d="M17.05 20.28c-.96.95-2.21 1.72-3.74 1.72-2.47 0-4.83-1.63-6.09-3.95-1.87-3.41-.85-8.52 2.05-10.43 1.4-1.12 3.12-1.57 4.63-1.57 1.51 0 2.87.45 3.82 1.4-.95 1.12-1.8 2.58-1.8 4.6 0 2.01.85 3.48 1.8 4.6-.33.39-.46.54-.71.74-.25.2-.6.44-1.02.44-.42 0-.75-.24-.9-.44zM12.03 2c.2 1.48.91 2.82 2.1 3.51-.15-1.48-.91-2.82-2.1-3.51z"
                  fill="currentColor"
                />
              </svg>
              <span className="text-base font-medium tracking-wide">
                Continue with Apple
              </span>
            </button>
          </div>

   
        </div>
      </main>
    </div>
  );
}
