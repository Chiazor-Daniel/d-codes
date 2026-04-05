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
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.id}
            className="flex items-center text-[#9aa0a6] cursor-pointer transition-colors duration-200 hover:bg-[#2d2e30]"
            style={{ 
              padding: '6px 14px', 
              gap: '8px',
              backgroundColor: 'transparent',
              border: '1px solid #3d4043',
              borderRadius: '9999px',
            }}
            onClick={() => onActionClick?.(action.id)}
          >
            <Icon size={16} style={action.iconColor ? { color: action.iconColor } : { color: '#9aa0a6' }} strokeWidth={1.8} />
            <span style={{ fontSize: '13.5px', fontWeight: 500, letterSpacing: '0.2px' }}>{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}
