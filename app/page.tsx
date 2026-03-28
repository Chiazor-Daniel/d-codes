"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchInput from "./components/SearchInput";
import Logo from "./components/Logo";
import { GoogleLogin } from "@react-oauth/google";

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

      <main
        className={`flex-1 ${isSidebarOpen ? "ml-[280px]" : "ml-[60px]"} flex flex-col items-center justify-center px-8 min-h-screen transition-all duration-300 ease-in-out`}
      >
        <div className="w-full max-w-[700px] flex flex-col items-center pb-40">
          <div className="mb-16">
            <Logo />
          </div>

          <div className="w-full">
            <SearchInput
              onSearch={handleSearch}
              isLoading={isSearching}
            />
          </div>

          <div
            className="flex flex-row gap-3 justify-center animate-slide-up"
            style={{
              animationDelay: "0.2s",
              animationFillMode: "both",
              marginTop: "40px",
            }}
          >
            {/* Google Button */}
            <div className="relative group flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-white/5 active:scale-95">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  console.log("Google Token:", credentialResponse.credential);
                  try {
                    // Send to backend
                    const res = await fetch("http://localhost:8000/api/v1/auth/google", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ id_token: credentialResponse.credential }),
                    });
                    const data = await res.json();
                    
                    if (res.ok) {
                      console.log("Successfully logged in via Backend!", data);
                      // TODO: Save data.access_token to localStorage/Context
                      alert("Successfully logged in as " + data.user.email);
                    } else {
                      alert("Login failed: " + data.detail);
                    }
                  } catch (err) {
                    console.error("Backend login error", err);
                  }
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
                theme="filled_black"
                shape="rectangular"
                text="continue_with"
                size="large"
              />
            </div>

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
