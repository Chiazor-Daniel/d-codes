"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchInput from "./components/SearchInput";
import Logo from "./components/Logo";
import QuickActions from "./components/QuickActions";
import { useGoogleLogin } from "@react-oauth/google";
import { motion, AnimatePresence } from "framer-motion";

// Mock Data & New Components
import { mockChatHistory, mockVideos, VideoData } from "@/app/data/dummyData";
import ChatContainer from "./components/chat/ChatContainer";
import VideoGrid from "./components/video/VideoGrid";
import VideoModal from "./components/video/VideoModal";

type AppState = "idle" | "loading" | "results";

export default function Dashboard() {
  const [activeNavItem, setActiveNavItem] = useState("new");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // App Flow State
  const [appState, setAppState] = useState<AppState>("idle");
  const [searchProgress, setSearchProgress] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

  const login = useGoogleLogin({
    onSuccess: tokenResponse => console.log(tokenResponse),
    onError: () => console.log("Failed"),
  });

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setAppState("loading");
    setSearchProgress(0);

    // Simulate Step 1 (Analyzing)
    setTimeout(() => setSearchProgress(1), 1000);
    // Simulate Step 2 (Searching YouTube)
    setTimeout(() => setSearchProgress(2), 2200);
    
    // Finish Loading (Synthesizing -> Results)
    setTimeout(() => {
      setSearchProgress(3);
      setTimeout(() => setAppState("results"), 400); // Slight delay for checkmark to render
    }, 3500);
  };

  return (
    <div className="min-h-screen flex bg-[#0d0e0e] overflow-hidden">
      <Sidebar
        activeItem={activeNavItem}
        onItemClick={setActiveNavItem}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main
        className={`flex-1 ${
          isSidebarOpen ? "ml-[280px]" : "ml-[60px]"
        } flex flex-col items-center relative transition-all duration-300 ease-in-out h-screen overflow-y-auto overflow-x-hidden`}
      >
        <div 
          className="w-full flex flex-col items-center" 
          style={{ flex: 1, padding: '32px 32px 120px 32px', maxWidth: '1200px' }}
        >
          <motion.div
            className="w-full max-w-[850px] flex flex-col items-center"
            animate={{ marginTop: appState === "idle" ? "20vh" : "0vh" }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Always Present Logo */}
            <motion.div layout style={{ marginBottom: '40px' }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
              <Logo />
            </motion.div>

            {/* Dynamic Content (Loading / Results) appearing ABOVE the Search Bar */}
            <AnimatePresence mode="popLayout">
              {(appState === "loading" || appState === "results") && (
                <motion.div
                  key="dynamic-content"
                  layout
                  initial={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, height: 'auto', filter: 'blur(0px)' }}
                  exit={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="w-full flex flex-col items-center overflow-hidden"
                  style={{ marginBottom: '32px' }}
                >
                  {/* Chat Flow */}
                  <ChatContainer 
                    messages={appState === "results" ? mockChatHistory : [mockChatHistory[0]]} 
                    isSearching={appState === "loading"}
                    searchProgress={searchProgress}
                  />

                  {/* Video Grid Results */}
                  {appState === "results" && (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="w-full mt-[16px]"
                    >
                      <VideoGrid videos={mockVideos} onVideoClick={setSelectedVideo} />
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search Bar - Stays constant, gets pushed down smoothly */}
            <motion.div layout className="w-full" transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
              <SearchInput onSearch={handleSearch} isLoading={appState === "loading"} />
            </motion.div>
            
            {/* Quick Actions - Stays grouped with Search Bar */}
            <motion.div layout className="w-full" transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
               <QuickActions onActionClick={console.log} />
            </motion.div>

            {/* Google Login: Smoothly fades out during active use */}
            <AnimatePresence mode="popLayout">
              {appState === "idle" && (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  style={{ display: 'flex', justifyContent: 'center', marginTop: '64px', width: '100%' }}
                >
                  <button
                    onClick={() => login()}
                    className="flex items-center justify-center transition-all duration-300 hover:bg-[#2d2e30]"
                    style={{
                      padding: '10px 24px',
                      gap: '12px',
                      backgroundColor: '#1A1B1C',
                      border: '1px solid #3d4043',
                      borderRadius: '9999px',
                      color: '#e3e3e3',
                      fontSize: '15px',
                      fontWeight: 500,
                      cursor: 'pointer'
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      </main>

      {/* Video Out Modal Player */}
      <VideoModal
        video={selectedVideo}
        isOpen={selectedVideo !== null}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}

