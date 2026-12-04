import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Folder,
  Users,
} from 'lucide-react';
import {
  FIGURE_CATEGORIES,
  FigureBranchIcon,
  FigureCategoryId,
  FigureMindMapBranch,
  HISTORY_UNIT1_FIGURES,
} from '../data/historyUnit1Figures';

function BranchMiniIllustration({ icon }: { icon: FigureBranchIcon }) {
  switch (icon) {
    case 'yalta_conference':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="6" y="18" width="36" height="14" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <circle cx="14" cy="11" r="4" fill="#1E3A8A" />
          <circle cx="24" cy="9.5" r="4" fill="#B91C1C" />
          <circle cx="34" cy="11" r="4" fill="#334155" />
          <path d="M12 24h24" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'malta_paris':
      return (
        <svg viewBox="0 0 44 44" className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" aria-hidden="true">
          {/* Spire */}
          <line x1="22" y1="3" x2="22" y2="8" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          {/* Tower Silhouette */}
          <path
            d="M20.5 8h3L25.5 20l4.5 11 4.5 9H28.5a6.5 6.5 0 0 0-13 0H9.5l4.5-9 4.5-11L20.5 8Z"
            fill="#FEF3C7"
            stroke="#92400E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Viewing decks */}
          <line x1="17" y1="20" x2="27" y2="20" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="14" y1="29" x2="30" y2="29" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
          {/* Cross bracing */}
          <path d="M19.5 14l5 5M24.5 14l-5 5" stroke="#B45309" strokeWidth="1" />
        </svg>
      );

    case 'two_bombs':
      return (
        <svg viewBox="0 0 52 40" className="w-10 h-8 sm:w-13 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="15" cy="25" r="8.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="12" cy="22" r="1.8" fill="#64748B" />
          <path d="M20 18l3.5-4" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 9l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4Z" fill="#F59E0B" stroke="#DC2626" strokeWidth="0.8" />
          <circle cx="35" cy="25" r="8.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="32" cy="22" r="1.8" fill="#64748B" />
          <path d="M40 18l3.5-4" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <path d="M44 9l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4Z" fill="#F59E0B" stroke="#DC2626" strokeWidth="0.8" />
        </svg>
      );

    case 'truman_doctrine':
    case 'eisenhower_project':
    case 'marshall_plan':
      return (
        <svg viewBox="0 0 44 40" className="w-9 h-8 sm:w-11 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M16 7h12l-2 5h-8l-2-5Z" fill="#B45309" stroke="#78350F" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M17 12h10c5.5 4 8.5 9 8.5 14.5a9.5 9.5 0 0 1-9.5 9.5h-8a9.5 9.5 0 0 1-9.5-9.5C8.5 21 11.5 16 17 12Z" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <text x="22" y="28" textAnchor="middle" fill="#FEF3C7" fontSize="13" fontWeight="800">
            $
          </text>
        </svg>
      );

    case 'containment':
      return (
        <svg viewBox="0 0 44 40" className="w-9 h-8 sm:w-11 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="22" cy="20" r="14" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="4 3" />
          <circle cx="22" cy="20" r="7.5" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.6" />
          <path d="M18 20h8M22 16v8" stroke="#991B1B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'hardline':
      return (
        <svg viewBox="0 0 44 40" className="w-9 h-8 sm:w-11 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M22 4l13 5v10c0 8-5.5 14-13 17-7.5-3-13-9-13-17V9l13-5Z" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.8" />
          <path d="M23 11l-5 9h5l-2 9 7-11h-5l2-7Z" fill="#DC2626" />
        </svg>
      );

    case 'fill_vacuum':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="6" y="22" width="12" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          <rect x="30" y="22" width="12" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          <rect x="19" y="18" width="10" height="14" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="2 2" />
          <path d="M24 5v11M20 12l4 4 4-4" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'suez_crisis':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M4 28c4-2 8-2 12 0s8 2 12 0 8-2 16 0" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 23l4-8h18l4 8H10Z" fill="#334155" stroke="#0F172A" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="19" y="9" width="7" height="6" fill="#B91C1C" rx="1" />
        </svg>
      );

    case 'cuba_missiles':
      return (
        <svg viewBox="0 0 48 44" className="w-10 h-9 sm:w-12 sm:h-11 shrink-0" aria-hidden="true">
          <g transform="rotate(42 24 22)">
            {/* Exhaust flame */}
            <path
              d="M21 31l3 8 3-8Z"
              fill="#F59E0B"
              stroke="#EA580C"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            {/* Rocket fins */}
            <path d="M19 24l-5 6h5Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M29 24l5 6h-5Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Rocket body */}
            <path
              d="M24 4c4 4 5.5 9 5.5 16v10h-11V20c0-7 1.5-12 5.5-16Z"
              fill="#F8FAFC"
              stroke="#1E293B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Nose cone */}
            <path
              d="M24 4c2.6 2.6 4 5.6 4.7 9h-9.4c.7-3.4 2.1-6.4 4.7-9Z"
              fill="#DC2626"
              stroke="#7F1D1D"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Porthole */}
            <circle cx="24" cy="20" r="2.8" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.3" />
          </g>
        </svg>
      );

    case 'anti_racism':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M24 7v25M12 14h24" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 22l4-8 4 8a4 4 0 0 1-8 0Z" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
          <path d="M32 22l4-8 4 8a4 4 0 0 1-8 0Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
          <path d="M17 32h14" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'red_hotline':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M10 15c7-5 21-5 28 0l2 5-6 2-2-3h-16l-2 3-6-2 2-5Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="13" y="21" width="22" height="12" rx="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.4" />
          <circle cx="24" cy="27" r="3.5" fill="#FEE2E2" />
        </svg>
      );

    case 'assassinated':
      return (
        <svg viewBox="0 0 44 40" className="w-9 h-8 sm:w-11 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="22" cy="14" r="7" fill="none" stroke="#1E293B" strokeWidth="4.5" />
          <path d="M17 19l-5 15h6l4-10 4 10h6l-5-15" fill="#1E293B" />
        </svg>
      );

    case 'vietnam_end':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path
            d="M11 26c4-9 12-13 21-12 2-3 5-5 8-5-1 3-3 6-6 7 1 5-3 11-11 13-5 1-9 0-12-3Z"
            fill="#F0FDF4"
            stroke="#15803D"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M35 12l5-3" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'salt_1':
    case 'salt_2':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="11" y="6" width="26" height="28" rx="3" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.6" />
          <path d="M16 14h16M16 20h16" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
          <text x="24" y="30" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">
            {icon === 'salt_1' ? 'I' : 'II'}
          </text>
        </svg>
      );

    case 'watergate':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="7" y="10" width="34" height="22" rx="3" fill="#F1F5F9" stroke="#334155" strokeWidth="1.6" />
          <circle cx="17" cy="20" r="4.5" fill="#FFFFFF" stroke="#334155" strokeWidth="1.6" />
          <circle cx="31" cy="20" r="4.5" fill="#FFFFFF" stroke="#334155" strokeWidth="1.6" />
          <path d="M14 28h20" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'afghanistan':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M4 32l12-18 8 11 7-9 13 16H4Z" fill="#FEF2F2" stroke="#991B1B" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M16 14l-3 5h6l-3-5Z" fill="#FCA5A5" />
        </svg>
      );

    case 'star_wars':
      return (
        <svg viewBox="0 0 52 40" className="w-10 h-8 sm:w-13 sm:h-10 shrink-0" aria-hidden="true">
          {/* Primary central bright star */}
          <path
            d="M26 4l3.2 8.2 8.8.6-6.8 5.6 2.2 8.6-7.4-4.8-7.4 4.8 2.2-8.6-6.8-5.6 8.8-.6Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Left smaller star */}
          <path
            d="M9 17l1.8 4.4 4.7.3-3.6 3 1.2 4.6-4.1-2.6-4.1 2.6 1.2-4.6-3.6-3 4.7-.3Z"
            fill="#FDE047"
            stroke="#D97706"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Right smaller star */}
          <path
            d="M43 17l1.8 4.4 4.7.3-3.6 3 1.2 4.6-4.1-2.6-4.1 2.6 1.2-4.6-3.6-3 4.7-.3Z"
            fill="#FDE047"
            stroke="#D97706"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'anti_communist':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="24" cy="20" r="13" fill="#F0F9FF" stroke="#0369A1" strokeWidth="1.8" />
          <path d="M16 20l5 5 11-11" fill="none" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cold_war_end':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path
            d="M8 21l7-7 7 5 6-5 12 7-5 6-7-4-4 5-6-5-6 4-4-6Z"
            fill="#ECFDF5"
            stroke="#047857"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ussr_collapse':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="8" y="9" width="14" height="22" rx="2" transform="rotate(-10 15 20)" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <rect x="26" y="9" width="14" height="22" rx="2" transform="rotate(12 33 20)" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <path d="M24 6l-2 10 4 6-3 12" fill="none" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'new_world_order':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="24" cy="21" r="13" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.7" />
          <ellipse cx="24" cy="21" rx="6" ry="13" fill="none" stroke="#1D4ED8" strokeWidth="1.3" />
          <line x1="11" y1="21" x2="37" y2="21" stroke="#1D4ED8" strokeWidth="1.3" />
          <path d="M18 6h12l-2 3h-8l-2-3Z" fill="#F59E0B" />
        </svg>
      );

    case 'soviet_superpower':
      return (
        <svg viewBox="0 0 48 42" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="24" cy="24" r="12" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.6" />
          <ellipse cx="24" cy="24" rx="5.5" ry="12" fill="none" stroke="#DC2626" strokeWidth="1.2" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="#DC2626" strokeWidth="1.2" />
          <path
            d="M24 3l1.7 4.4 4.7.3-3.6 3 1.2 4.5-4-2.5-4 2.5 1.2-4.5-3.6-3 4.7-.3Z"
            fill="#DC2626"
            stroke="#7F1D1D"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path d="M10 11l4 2M38 11l-4 2" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'troika':
      return (
        <svg viewBox="0 0 52 40" className="w-10 h-8 sm:w-13 sm:h-10 shrink-0" aria-hidden="true">
          {/* Left silhouette */}
          <circle cx="13" cy="14" r="4" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.4" />
          <path d="M7 31c0-5 2.7-8 6-8s6 3 6 8Z" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Right silhouette */}
          <circle cx="39" cy="14" r="4" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.4" />
          <path d="M33 31c0-5 2.7-8 6-8s6 3 6 8Z" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Center lead silhouette */}
          <circle cx="26" cy="11" r="4.8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
          <path d="M18.5 32c0-6 3.3-9.5 7.5-9.5s7.5 3.5 7.5 9.5Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Linking arc */}
          <path d="M13 34h26" stroke="#7F1D1D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'peaceful_coexistence':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <circle cx="24" cy="20" r="14" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <path
            d="M14 24c4-7 10-10 17-9 1.5-2.5 4-4 6.5-4-.8 2.5-2.5 4.8-4.8 5.6.8 4.2-2.2 8.8-8.7 10.4-4 .9-7.5 0-10-3Z"
            fill="#FFFFFF"
            stroke="#047857"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M33 13l4-2.5M34.5 14.5l3 1" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'opposition':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="6" y="7" width="36" height="26" rx="6" fill="#FFF7ED" stroke="#C2410C" strokeWidth="1.6" />
          <path d="M12 16h16M23 11l5 5-5 5" fill="none" stroke="#EA580C" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 25H20M25 20l-5 5 5 5" fill="none" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'exile_kazakhstan':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M6 30h36" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 30v4M18 30v4M26 30v4M34 30v4" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M24 7c-5 0-9 4-9 8.8 0 6.2 9 13.2 9 13.2s9-7 9-13.2C33 11 29 7 24 7Z"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="15.5" r="3" fill="#B45309" />
          <path d="M7 18h6M10 15l3 3-3 3" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ally_handshake':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <path d="M5 20l7-6 8 5-4 6-6-2-5-3Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M43 20l-7-6-8 5 4 6 6-2 5-3Z" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M18 20l4 4 4-4 4 4" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 8v4M18 9l2 3M30 9l-2 3" stroke="#16A34A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'defense_minister':
      return (
        <svg viewBox="0 0 44 40" className="w-9 h-8 sm:w-11 sm:h-10 shrink-0" aria-hidden="true">
          <path
            d="M22 4l13 5v10c0 8.5-5.5 14.5-13 17.5C14.5 33.5 9 27.5 9 19V9l13-5Z"
            fill="#FEF2F2"
            stroke="#991B1B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M22 11l1.8 4.6 4.9.3-3.8 3.2 1.2 4.7-4.1-2.6-4.1 2.6 1.2-4.7-3.8-3.2 4.9-.3Z"
            fill="#DC2626"
            stroke="#7F1D1D"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'prague_spring':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          {/* Prague spire & clock tower */}
          <path d="M18 14l6-9 6 9" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="17" y="14" width="14" height="20" rx="1.5" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="24" cy="21" r="4" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.4" />
          <path d="M24 19v2l1.5 1" stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M10 34h28" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'salt_1_2':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="10" y="6" width="28" height="28" rx="3" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.6" />
          <path d="M15 13h18M15 18h18" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
          <text x="24" y="29" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">
            I · II
          </text>
        </svg>
      );

    case 'perestroika_glasnost':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          {/* Gear representing Perestroika (restructuring) */}
          <circle cx="17" cy="22" r="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.7" />
          <circle cx="17" cy="22" r="2.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <path d="M17 12v3M17 29v3M7 22h3M24 22h3" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          {/* Open window/eye representing Glasnost (openness) */}
          <rect x="27" y="10" width="15" height="18" rx="2.5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <line x1="34.5" y1="10" x2="34.5" y2="28" stroke="#B45309" strokeWidth="1.3" />
          <line x1="27" y1="19" x2="42" y2="19" stroke="#B45309" strokeWidth="1.3" />
        </svg>
      );

    case 'zhdanov_doctrine':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          <rect x="7" y="9" width="16" height="22" rx="2" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <rect x="25" y="9" width="16" height="22" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M15 15l1 2.4 2.6.2-2 1.7.6 2.5-2.2-1.4-2.2 1.4.6-2.5-2-1.7 2.6-.2Z" fill="#DC2626" />
          <text x="33" y="23" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontWeight="800">
            $
          </text>
          <line x1="24" y1="5" x2="24" y2="35" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="3 2" />
        </svg>
      );

    case 'cominform':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          {/* Office chair back */}
          <rect x="19" y="7" width="10" height="9" rx="2.5" fill="#94A3B8" stroke="#334155" strokeWidth="1.4" />
          {/* Desk lamp */}
          <path d="M12 18v-5l4-2" fill="none" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 9l4 3h-5l1-3Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Folder / document on desk */}
          <rect x="27" y="14" width="10" height="4" rx="1" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.2" />
          {/* Desk top */}
          <rect x="6" y="18" width="36" height="4" rx="1.2" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
          {/* Left & Right desk drawer pedestals */}
          <rect x="8" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="11" y1="26" x2="15" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="11" y1="30" x2="15" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="30" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="33" y1="26" x2="37" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="33" y1="30" x2="37" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'comecon_cominform':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          {/* Economic coin / council emblem above the office desk */}
          <circle cx="15" cy="11" r="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
          <text x="15" y="14" textAnchor="middle" fill="#92400E" fontSize="8.5" fontWeight="800">
            $
          </text>
          {/* Office chair & file */}
          <rect x="26" y="8" width="9" height="8" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.3" />
          <rect x="23" y="14" width="14" height="3.5" rx="1" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.1" />
          {/* Office desk */}
          <rect x="6" y="18" width="36" height="4" rx="1.2" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
          <rect x="8" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="11" y1="26" x2="15" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="11" y1="30" x2="15" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="30" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="33" y1="26" x2="37" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="33" y1="30" x2="37" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'dissolve_cominform':
      return (
        <svg viewBox="0 0 48 40" className="w-9 h-8 sm:w-12 sm:h-10 shrink-0" aria-hidden="true">
          {/* Office chair back */}
          <rect x="19" y="7" width="10" height="9" rx="2.5" fill="#94A3B8" stroke="#334155" strokeWidth="1.4" />
          {/* Desk lamp */}
          <path d="M12 18v-5l4-2" fill="none" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 9l4 3h-5l1-3Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Folder / document on desk */}
          <rect x="27" y="14" width="10" height="4" rx="1" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.2" />
          {/* Desk top */}
          <rect x="6" y="18" width="36" height="4" rx="1.2" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
          {/* Left & Right desk drawer pedestals */}
          <rect x="8" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="11" y1="26" x2="15" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="11" y1="30" x2="15" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="30" y="22" width="10" height="12" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <line x1="33" y1="26" x2="37" y2="26" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="33" y1="30" x2="37" y2="30" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          {/* Bold red cross-out lines (نشطب عليه بالأحمر) */}
          <line x1="8" y1="7" x2="40" y2="35" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="40" y1="7" x2="8" y2="35" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
  }
}

function MalenkovVectorPortrait({ alt }: { alt: string }) {
  return (
    <svg
      viewBox="0 0 220 340"
      role="img"
      aria-label={alt}
      className="w-full h-full object-contain select-none"
    >
      {/* Floor shadow */}
      <ellipse cx="110" cy="322" rx="46" ry="8" fill="#E2E8F0" />

      {/* Left & Right Legs / Trousers */}
      <path d="M84 222 L80 308 L104 308 L108 232 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M112 232 L116 308 L140 308 L136 222 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Shoes */}
      <path d="M74 308 Q74 320 90 320 L106 320 L106 308 Z" fill="#0F172A" />
      <path d="M114 308 L114 320 L130 320 Q146 320 146 308 Z" fill="#0F172A" />

      {/* Left & Right Arms in Soviet tunic */}
      <path d="M62 128 Q48 168 56 208 L72 206 Q68 170 76 140 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M158 128 Q172 168 164 208 L148 206 Q152 170 144 140 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Hands */}
      <circle cx="64" cy="212" r="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
      <circle cx="156" cy="212" r="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />

      {/* Soviet Double-Breasted Suit / Tunic Torso */}
      <path
        d="M66 124 Q110 112 154 124 L148 232 Q110 238 72 232 Z"
        fill="#475569"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Suit lapels & white shirt/tie */}
      <polygon points="100,118 110,148 120,118" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <polygon points="107,122 113,122 114,152 110,158 106,152" fill="#991B1B" />
      <path d="M96 118 L108 156 L86 146 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M124 118 L112 156 L134 146 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Double-breasted buttons */}
      <circle cx="96" cy="172" r="3" fill="#CBD5E1" />
      <circle cx="124" cy="172" r="3" fill="#CBD5E1" />
      <circle cx="96" cy="196" r="3" fill="#CBD5E1" />
      <circle cx="124" cy="196" r="3" fill="#CBD5E1" />

      {/* Small red lapel badge */}
      <circle cx="128" cy="144" r="4" fill="#DC2626" stroke="#FDE047" strokeWidth="1.2" />

      {/* Neck & Collar */}
      <rect x="97" y="102" width="26" height="18" rx="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />

      {/* Ears */}
      <ellipse cx="75" cy="74" rx="6.5" ry="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
      <ellipse cx="145" cy="74" rx="6.5" ry="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />

      {/* Round Statesmanlike Cartoon Head */}
      <path
        d="M78 68 C78 36 142 36 142 68 C142 96 128 110 110 110 C92 110 78 96 78 68 Z"
        fill="#FED7AA"
        stroke="#9A3412"
        strokeWidth="2.4"
      />

      {/* Dark Slicked-Back Hair with slight widow's peak */}
      <path
        d="M77 66 C74 36 92 22 110 22 C128 22 146 36 143 66 C140 50 128 42 114 45 C110 47 106 47 102 45 C90 42 80 50 77 66 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Eyebrows */}
      <path d="M88 60 Q96 56 103 60" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M117 60 Q124 56 132 60" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="96" cy="69" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
      <circle cx="96.5" cy="69" r="2.2" fill="#0F172A" />
      <circle cx="124" cy="69" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
      <circle cx="123.5" cy="69" r="2.2" fill="#0F172A" />

      {/* Nose */}
      <path d="M110 69 L106 82 L114 83" fill="none" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Cheeks & Mouth (composed statesman expression) */}
      <ellipse cx="89" cy="83" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.55" />
      <ellipse cx="131" cy="83" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.55" />
      <path d="M100 94 Q110 91 120 94" fill="none" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

interface BranchNodeProps {
  branch: FigureMindMapBranch;
  align: 'right' | 'left';
  recallMode: boolean;
  isRevealed: boolean;
  onReveal: (id: string) => void;
}

function MindMapBranchNode({
  branch,
  align,
  recallMode,
  isRevealed,
  onReveal,
}: BranchNodeProps) {
  const hidden = recallMode && !isRevealed;

  return (
    <button
      type="button"
      onClick={() => recallMode && onReveal(branch.id)}
      className={`group w-full rounded-xl border p-2 sm:p-3.5 transition-all flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center ${
        align === 'left'
          ? 'sm:flex-row-reverse sm:text-left'
          : 'sm:text-right'
      } ${
        hidden
          ? 'bg-amber-50/50 border-dashed border-amber-400 hover:border-amber-600 cursor-pointer'
          : 'bg-white border-slate-200 shadow-2xs cursor-default'
      }`}
    >
      <BranchMiniIllustration icon={branch.icon} />
      <div className="min-w-0 flex-1">
        {hidden ? (
          <span className="inline-flex items-center justify-center gap-1 text-[11px] sm:text-sm font-semibold text-amber-800">
            <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>إظهار</span>
          </span>
        ) : (
          <p className="font-display text-[11px] sm:text-sm md:text-base font-bold text-slate-900 leading-tight sm:leading-snug">
            {branch.text}
          </p>
        )}
      </div>
    </button>
  );
}

interface Unit1FiguresWorkspaceProps {
  onBackToUnit: () => void;
}

export function Unit1FiguresWorkspace({ onBackToUnit }: Unit1FiguresWorkspaceProps) {
  const [activeCategory, setActiveCategory] = useState<FigureCategoryId | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recallMode, setRecallMode] = useState(false);
  const [revealedBranchIds, setRevealedBranchIds] = useState<Set<string>>(
    () => new Set()
  );

  const categoryFigures = useMemo(
    () =>
      activeCategory
        ? HISTORY_UNIT1_FIGURES.filter((f) => f.category === activeCategory)
        : [],
    [activeCategory]
  );

  const activeCategoryMeta = activeCategory
    ? FIGURE_CATEGORIES.find((c) => c.id === activeCategory) ?? FIGURE_CATEGORIES[0]
    : null;

  const handleOpenCategory = (categoryId: FigureCategoryId) => {
    setActiveCategory(categoryId);
    setSelectedIndex(0);
    setRevealedBranchIds(new Set());
  };

  if (!activeCategory || !activeCategoryMeta) {
    return (
      <section
        aria-label="أقسام شخصيات الوحدة الأولى"
        className="max-w-4xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col py-6"
      >
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToUnit}
            aria-label="رجوع"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>الوحدة الأولى</span>
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            الشخصيات
          </h1>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
            {FIGURE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleOpenCategory(cat.id)}
                className={`group bg-white border rounded-2xl p-8 sm:p-9 flex flex-col items-center justify-center gap-5 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${cat.cardBorder}`}
              >
                <div
                  className={`w-24 h-24 rounded-2xl border flex items-center justify-center transition-colors ${cat.iconBox}`}
                >
                  <Folder className="w-12 h-12" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <span
                  className={`font-display text-lg sm:text-xl font-bold text-slate-900 text-center transition-colors ${cat.titleHover}`}
                >
                  {cat.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (categoryFigures.length === 0) {
    return (
      <section
        aria-label={activeCategoryMeta.title}
        className="max-w-3xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col py-6"
      >
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            aria-label="رجوع"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>الشخصيات</span>
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <h1 className="font-display text-lg font-bold text-slate-900">
            {activeCategoryMeta.title}
          </h1>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div
            className={`w-full max-w-md bg-white border rounded-2xl p-10 flex flex-col items-center justify-center gap-4 text-center ${activeCategoryMeta.cardBorder}`}
          >
            <div
              className={`w-20 h-20 rounded-2xl border flex items-center justify-center ${activeCategoryMeta.iconBox}`}
            >
              <Users className="w-10 h-10" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {activeCategoryMeta.title}
            </h2>
            <p className="text-sm text-slate-500">هذا القسم فارغ حالياً</p>
          </div>
        </div>
      </section>
    );
  }

  const safeIndex = Math.min(selectedIndex, categoryFigures.length - 1);
  const figure = categoryFigures[safeIndex] ?? categoryFigures[0];

  const topRight = figure.branches.find((b) => b.position === 'top-right');
  const bottomRight = figure.branches.find((b) => b.position === 'bottom-right');
  const topLeft = figure.branches.find((b) => b.position === 'top-left');
  const bottomLeft = figure.branches.find((b) => b.position === 'bottom-left');

  const handleSelectFigure = (index: number) => {
    setSelectedIndex(index);
    setRevealedBranchIds(new Set());
  };

  const handleToggleRecall = () => {
    setRecallMode((prev) => !prev);
    setRevealedBranchIds(new Set());
  };

  const handleRevealBranch = (branchId: string) => {
    setRevealedBranchIds((prev) => {
      const next = new Set(prev);
      if (next.has(branchId)) {
        next.delete(branchId);
      } else {
        next.add(branchId);
      }
      return next;
    });
  };

  return (
    <section aria-label={activeCategoryMeta.title} className="max-w-5xl mx-auto">
      {/* Top Context & Recall Toggle Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1 px-2 -mr-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>الشخصيات</span>
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {activeCategoryMeta.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={handleToggleRecall}
          aria-pressed={recallMode}
          className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            recallMode
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
          }`}
        >
          {recallMode ? (
            <Eye className="w-4 h-4" aria-hidden="true" />
          ) : (
            <EyeOff className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{recallMode ? 'إظهار جميع الفروع' : 'إخفاء الكلمات للاستذكار'}</span>
        </button>
      </div>

      {/* Figure Selector Tabs */}
      <div className="mb-3 flex items-center gap-1.5 overflow-x-auto pb-1">
        {categoryFigures.map((item, idx) => {
          const active = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectFigure(idx)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Mind-Map Card */}
      <div className="relative bg-white border-2 border-rose-700/70 rounded-2xl pt-3 pb-4 px-3 sm:pt-4 sm:pb-6 sm:px-6 shadow-sm overflow-hidden">
        {/* Dynamic Radiating Arrows pointing from centered figure to right/left branches */}
        <svg
          className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 900 560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="mindmap-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="#881337" />
            </marker>
          </defs>
          {topRight && (
            <line
              x1="540"
              y1="255"
              x2="615"
              y2="235"
              stroke="#881337"
              strokeWidth="2.5"
              markerEnd="url(#mindmap-arrow)"
            />
          )}
          {bottomRight && (
            <line
              x1="540"
              y1="355"
              x2="615"
              y2="395"
              stroke="#881337"
              strokeWidth="2.5"
              markerEnd="url(#mindmap-arrow)"
            />
          )}
          {topLeft && (
            <line
              x1="360"
              y1="255"
              x2="285"
              y2="235"
              stroke="#881337"
              strokeWidth="2.5"
              markerEnd="url(#mindmap-arrow)"
            />
          )}
          {bottomLeft && (
            <line
              x1="360"
              y1="355"
              x2="285"
              y2="395"
              stroke="#881337"
              strokeWidth="2.5"
              markerEnd="url(#mindmap-arrow)"
            />
          )}
        </svg>

        {/* Compact Centered Name + Definition Directly Above the Character's Head */}
        <div className="relative z-10 max-w-2xl mx-auto mb-1 sm:mb-2 text-center flex flex-col items-center gap-1.5">
          <div className="bg-slate-900 text-white px-4 py-1 rounded-md shadow-xs">
            <h2 className="font-display text-sm sm:text-xl font-bold tracking-tight">
              {figure.name}
            </h2>
          </div>
          <p className="font-display text-[11px] sm:text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1 leading-snug">
            {figure.aboveHeadDefinition}
          </p>
        </div>

        {/* Always-Centered Tall Character Surrounded by Right & Left Keywords on All Screens */}
        <div className="relative z-10 grid grid-cols-12 gap-2 sm:gap-4 items-center">
          {/* Right side branches (Column 1 in RTL) */}
          <div className="col-span-4 flex flex-col gap-3 sm:gap-10 justify-center">
            {topRight && (
              <MindMapBranchNode
                branch={topRight}
                align="right"
                recallMode={recallMode}
                isRevealed={revealedBranchIds.has(topRight.id)}
                onReveal={handleRevealBranch}
              />
            )}
            {bottomRight && (
              <MindMapBranchNode
                branch={bottomRight}
                align="right"
                recallMode={recallMode}
                isRevealed={revealedBranchIds.has(bottomRight.id)}
                onReveal={handleRevealBranch}
              />
            )}
          </div>

          {/* Centered Taller Character Illustration */}
          <div className="col-span-4 flex items-center justify-center">
            <div className="w-full max-w-[140px] sm:max-w-[240px] md:max-w-[290px] h-[230px] sm:h-[360px] md:h-[430px] flex items-center justify-center">
              {figure.inlineSvgVariant === 'malenko' ? (
                <MalenkovVectorPortrait alt={figure.imageAlt} />
              ) : (
                <img
                  src={figure.imageSrc}
                  alt={figure.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain scale-105 mix-blend-multiply select-none"
                />
              )}
            </div>
          </div>

          {/* Left side branches (Column 3 in RTL) */}
          <div className="col-span-4 flex flex-col gap-3 sm:gap-10 justify-center">
            {topLeft && (
              <MindMapBranchNode
                branch={topLeft}
                align="left"
                recallMode={recallMode}
                isRevealed={revealedBranchIds.has(topLeft.id)}
                onReveal={handleRevealBranch}
              />
            )}
            {bottomLeft && (
              <MindMapBranchNode
                branch={bottomLeft}
                align="left"
                recallMode={recallMode}
                isRevealed={revealedBranchIds.has(bottomLeft.id)}
                onReveal={handleRevealBranch}
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Prev / Next Bar */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            handleSelectFigure(
              (safeIndex - 1 + categoryFigures.length) % categoryFigures.length
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>الشخصية السابقة</span>
        </button>

        <span className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
          {safeIndex + 1} / {categoryFigures.length}
        </span>

        <button
          type="button"
          onClick={() =>
            handleSelectFigure((safeIndex + 1) % categoryFigures.length)
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <span>الشخصية التالية</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
