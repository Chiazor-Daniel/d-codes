'use client';

import { Plus, MessageSquare, Settings, Menu, SquarePen } from 'lucide-react';

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function Sidebar({ activeItem = 'new', onItemClick, isOpen = true, onToggle }: SidebarProps) {
  // Collapsed state - Gemini style slim sidebar with icons only
  if (!isOpen) {
    return (
      <aside className="fixed left-0 top-0 bottom-0 w-[60px] bg-[#0d0e0e] flex flex-col z-[100]">
        {/* Top Icons */}
        <div className="flex flex-col items-center pt-5 gap-2">
          {/* Hamburger Menu Toggle */}
          <button
            onClick={onToggle}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#1a1c1c] transition-all duration-200"
            aria-label="Open Sidebar"
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>
          
          {/* New Chat Icon */}
          <button
            onClick={() => onItemClick?.('new')}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#1a1c1c] transition-all duration-200"
            aria-label="New Chat"
          >
            <SquarePen size={20} strokeWidth={1.8} />
          </button>
        </div>
        
        {/* Bottom Settings Icon */}
        <div className="mt-auto pb-5 flex justify-center">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#1a1c1c] transition-all duration-200"
            aria-label="Settings"
          >
            <Settings size={20} strokeWidth={1.8} />
          </button>
        </div>
      </aside>
    );
  }

  // Expanded state - Full sidebar with history
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[280px] bg-[#0d0e0e] border-r border-[#1a1c1c] flex flex-col z-[100] transition-all duration-300 ease-in-out">
      {/* Top Section */}
      <div className="p-5 pt-5">
        {/* Header with hamburger and new chat */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onToggle}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#1a1c1c] transition-all duration-200"
            aria-label="Close Sidebar"
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>
          <button
            onClick={() => onItemClick?.('new')}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#1a1c1c] transition-all duration-200"
            aria-label="New Chat"
          >
            <SquarePen size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Library Section */}
      <div className="flex-1 overflow-y-auto px-3 py-2 custom-scrollbar">
        {/* Today Group */}
        <div className="mb-8">
          <h3 className="text-[#6B7280] text-[11px] font-bold uppercase tracking-[0.15em] mb-5 pl-3 opacity-60">
            Today
          </h3>
          <div className="flex flex-col gap-2">
            <button
              className="group w-full flex items-center gap-3 py-3 px-3 rounded-full bg-[#1a1c1c]/50 text-[#F3F4F6] hover:bg-[#1a1c1c] transition-all duration-200 text-left"
              onClick={() => onItemClick?.('1')}
            >
              <MessageSquare size={16} className="text-[#9CA3AF] shrink-0" strokeWidth={1.8} />
              <span className="text-[14px] font-normal truncate">How to fix React hooks error</span>
            </button>
            <button
              className="group w-full flex items-center gap-3 py-3 px-3 rounded-full hover:bg-[#1a1c1c]/40 text-[#9CA3AF] hover:text-[#d1d5db] transition-all duration-200 text-left"
              onClick={() => onItemClick?.('2')}
            >
              <MessageSquare size={16} className="text-[#6B7280] group-hover:text-[#9ca3af] shrink-0" strokeWidth={1.8} />
              <span className="text-[14px] font-normal truncate">Best practices for Next.js</span>
            </button>
          </div>
        </div>

        {/* Yesterday Group */}
        <div className="mb-8">
          <h3 className="text-[#6B7280] text-[11px] font-bold uppercase tracking-[0.15em] mb-5 pl-3 opacity-60">
            Yesterday
          </h3>
          <div className="flex flex-col gap-2">
            <button
              className="group w-full flex items-center gap-3 py-3 px-3 rounded-full hover:bg-[#1a1c1c]/40 text-[#9CA3AF] hover:text-[#d1d5db] transition-all duration-200 text-left"
              onClick={() => onItemClick?.('3')}
            >
              <MessageSquare size={16} className="text-[#6B7280] group-hover:text-[#9ca3af] shrink-0" strokeWidth={1.8} />
              <span className="text-[14px] font-normal truncate">Understanding useState</span>
            </button>
            <button
              className="group w-full flex items-center gap-3 py-3 px-3 rounded-full hover:bg-[#1a1c1c]/40 text-[#9CA3AF] hover:text-[#d1d5db] transition-all duration-200 text-left"
              onClick={() => onItemClick?.('4')}
            >
              <MessageSquare size={16} className="text-[#6B7280] group-hover:text-[#9ca3af] shrink-0" strokeWidth={1.8} />
              <span className="text-[14px] font-normal truncate">CSS Grid vs Flexbox</span>
            </button>
          </div>
        </div>
        
        {/* Previous 7 Days Group */}
        <div className="mb-8">
          <h3 className="text-[#6B7280] text-[11px] font-bold uppercase tracking-[0.15em] mb-5 pl-3 opacity-60">
            Previous 7 Days
          </h3>
          <div className="flex flex-col gap-2">
            <button
              className="group w-full flex items-center gap-3 py-3 px-3 rounded-full hover:bg-[#1a1c1c]/40 text-[#9CA3AF] hover:text-[#d1d5db] transition-all duration-200 text-left"
              onClick={() => onItemClick?.('5')}
            >
              <MessageSquare size={16} className="text-[#6B7280] group-hover:text-[#9ca3af] shrink-0" strokeWidth={1.8} />
              <span className="text-[14px] font-normal truncate">TypeScript interfaces</span>
            </button>
          </div>
        </div>

      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-[#1a1c1c] bg-[#0d0e0e]">
        <button className="w-full flex items-center gap-3 p-2.5 rounded-full hover:bg-[#1a1c1c] transition-all duration-200 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#20B8B8] to-[#115e5e] flex items-center justify-center text-[#ffffff] font-bold text-xs">
            N
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[13px] font-medium text-gray-200 truncate">New User</div>
            <div className="text-[11px] text-[#6B7280]">Free Plan</div>
          </div>
          <Settings size={16} className="text-[#4b5563] group-hover:text-gray-300 transition-colors" />
        </button>
      </div>
    </aside>
  );
}
