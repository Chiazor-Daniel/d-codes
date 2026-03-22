'use client';

import { Sparkles, PenLine, Sun, GraduationCap } from 'lucide-react';

interface QuickAction {
  id: string;
  icon: React.ElementType;
  label: string;
  iconColor?: string;
}

interface QuickActionsProps {
  onActionClick?: (actionId: string) => void;
}

const actions: QuickAction[] = [
  { id: 'create', icon: Sparkles, label: 'Create image', iconColor: '#FBBC05' },
  { id: 'write', icon: PenLine, label: 'Write anything' },
  { id: 'boost', icon: Sun, label: 'Boost my day' },
  { id: 'learn', icon: GraduationCap, label: 'Help me learn' },
];

export default function QuickActions({ onActionClick }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.id}
            className="flex items-center gap-2 py-2.5 px-4 bg-[#1e1f20] border border-[#3d4043] rounded-full text-[#c4c7c5] text-[14px] font-normal cursor-pointer transition-all duration-200 hover:bg-[#2d2e30] hover:border-[#5f6368]"
            onClick={() => onActionClick?.(action.id)}
          >
            <Icon size={16} className={action.iconColor ? '' : 'text-[#c4c7c5]'} style={action.iconColor ? { color: action.iconColor } : {}} strokeWidth={1.8} />
            <span>{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}
