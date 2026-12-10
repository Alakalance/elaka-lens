import React from 'react';
import { Language, UserRole } from '../../types';
import { toBengaliDigits } from '../../utils/calendarHelpers';
import {
  X,
  LayoutDashboard,
  FileText,
  Building,
  Store,
  Megaphone,
  Bot,
  MessageSquare,
  Settings,
  LogOut,
  ShieldCheck,
  Inbox,
  ClipboardList,
  Users,
  Package,
  ArrowLeft,
  Languages
} from 'lucide-react';

export type AdminTab =
  | 'overview'
  | 'news'
  | 'local_info'
  | 'business'
  | 'ads'
  | 'ad_proposals'
  | 'community_requests'
  | 'n8n'
  | 'comments'
  | 'user_management'
  | 'settings'
  | 'export';

export const ROLE_ALLOWED_TABS: Record<UserRole, AdminTab[]> = {
  super_admin: [
    'overview',
    'news',
    'local_info',
    'business',
    'ads',
    'ad_proposals',
    'community_requests',
    'n8n',
    'comments',
    'user_management',
    'settings',
    'export'
  ],
  editor: ['overview', 'news', 'local_info', 'business', 'n8n', 'comments'],
  reporter: ['overview', 'news'],
  ad_manager: ['overview', 'ads', 'ad_proposals', 'community_requests']
};

export function canAccessAdminTab(role: UserRole | undefined, tab: AdminTab): boolean {
  if (!role) return false;
  return ROLE_ALLOWED_TABS[role].includes(tab);
}

export interface RoleMeta {
  role: UserRole;
  defaultName: string;
  label: string;
  icon: string;
  badgeClass: string;
  pillClass: string;
}

export const TEAM_ROLES_META: RoleMeta[] = [
  {
    role: 'super_admin',
    defaultName: 'Super Admin',
    label: 'Super Admin',
    icon: '👑',
    badgeClass: 'bg-sky-500/15 border-sky-500/40 text-sky-300 hover:bg-sky-500/25',
    pillClass: 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
  },
  {
    role: 'editor',
    defaultName: 'Editor Kabir',
    label: 'Editor',
    icon: '✍️',
    badgeClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25',
    pillClass: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
  },
  {
    role: 'reporter',
    defaultName: 'Reporter Rana',
    label: 'Reporter',
    icon: '📹',
    badgeClass: 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25',
    pillClass: 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
  },
  {
    role: 'ad_manager',
    defaultName: 'Ads Manager',
    label: 'Ad Manager',
    icon: '📢',
    badgeClass: 'bg-purple-500/15 border-purple-500/40 text-purple-300 hover:bg-purple-500/25',
    pillClass: 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
  }
];

interface AdminSidebarProps {
  currentUser: { name: string; email?: string; role: UserRole; roleLabel?: string } | null;
  activeTab: AdminTab;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onSelectTab: (tab: AdminTab) => void;
  onLoginAs: (name: string, role: UserRole) => void;
  onLogout: () => void;
  onClose: () => void;
  counts: {
    posts: number;
    localInfo: number;
    businesses: number;
    adProposals: number;
    pendingAdProposals: number;
    communityRequests: number;
    pendingCommunityRequests: number;
    pendingComments: number;
    staffUsers: number;
  };
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentUser,
  activeTab,
  lang,
  onLanguageChange,
  onSelectTab,
  onLoginAs,
  onLogout,
  onClose,
  counts
}) => {
  const isBn = lang === 'bn';
  const fmt = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  const role: UserRole = currentUser?.role || 'reporter';
  const activeMeta = TEAM_ROLES_META.find((r) => r.role === role) || TEAM_ROLES_META[0];
  const displayRoleLabel = currentUser?.roleLabel || activeMeta.label;
  const isSuperAdmin = role === 'super_admin';

  const allowed = (tab: AdminTab) => canAccessAdminTab(role, tab);

  return (
    <div className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-sky-400" />
            <div>
              <h2 className="font-bold text-sm text-white">
                {isBn ? 'এলাকালেন্স CMS' : 'ElakaLens CMS'}
              </h2>
              <div className="text-[10px] text-slate-400">
                {isBn ? 'অ্যাডমিন ও কন্ট্রোল প্যানেল' : 'Admin & Control Panel'}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
            aria-label={isBn ? 'অ্যাডমিন প্যানেল বন্ধ করুন' : 'Close admin panel'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Dashboard Language Switcher */}
        <div className="flex items-center justify-between gap-2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
            <Languages className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>{isBn ? 'ভাষা:' : 'Language:'}</span>
          </span>
          <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-md border border-slate-800 text-[11px]">
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              className={`px-2 py-0.5 rounded font-semibold transition cursor-pointer ${
                isBn ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-0.5 rounded font-semibold transition cursor-pointer ${
                !isBn ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Logged-in User Section (Strictly Role-Isolated RBAC UI) */}
      <div className="p-3 bg-slate-900/80 border-b border-slate-800 text-xs">
        <div className="text-[10px] text-slate-400">
          {isBn ? 'লগইন ব্যবহারকারী:' : 'Logged-in User:'}
        </div>
        <div className="font-bold text-white mt-0.5 flex items-center justify-between gap-2">
          <span className="truncate">{currentUser?.name || activeMeta.defaultName}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase shrink-0 ${activeMeta.pillClass}`}>
            {displayRoleLabel}
          </span>
        </div>
        {currentUser?.email && (
          <div className="text-[10px] text-slate-400 truncate mt-0.5">{currentUser.email}</div>
        )}

        {/* Team Role Badges:
            - Super Admin ONLY: sees all team role badges below their profile
            - Staff / Editor / Reporter / Ad Manager: sees ONLY their own static role badge */}
        <div className="mt-2.5 pt-2 border-t border-slate-800/80">
          {isSuperAdmin ? (
            <>
              <div className="text-[10px] text-slate-500 mb-1.5 font-medium">
                {isBn ? 'টিম রোলসমূহ (সুপার অ্যাডমিন প্রিভিউ):' : 'Team Roles (Super Admin Preview):'}
              </div>
              <div className="grid grid-cols-2 gap-1 text-[10px]">
                {TEAM_ROLES_META.map((item) => {
                  const isActive = item.role === role;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => onLoginAs(item.defaultName, item.role)}
                      className={`px-2 py-1 rounded border text-left truncate transition flex items-center gap-1 cursor-pointer ${
                        isActive
                          ? `${item.badgeClass} font-bold ring-1 ring-inset ring-white/15`
                          : 'bg-slate-800/80 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div
              className={`w-full px-2.5 py-1.5 rounded border text-[10px] font-bold flex items-center justify-center gap-1.5 ${activeMeta.badgeClass}`}
            >
              <span>{activeMeta.icon}</span>
              <span className="truncate">{displayRoleLabel}</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Links Filtered by Role */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 text-xs">
        {allowed('overview') && (
          <button
            onClick={() => onSelectTab('overview')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'overview' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'ড্যাশবোর্ড ওভারভিউ' : 'Dashboard Overview'}</span>
          </button>
        )}

        {allowed('news') && (
          <button
            onClick={() => onSelectTab('news')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'news' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              {isBn ? `সংবাদ ও প্রতিবেদন (${fmt(counts.posts)})` : `News & Reports (${fmt(counts.posts)})`}
            </span>
          </button>
        )}

        {allowed('local_info') && (
          <button
            onClick={() => onSelectTab('local_info')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'local_info' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Building className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              {isBn ? `লোকাল ইনফো হাব (${fmt(counts.localInfo)})` : `Local Info Hub (${fmt(counts.localInfo)})`}
            </span>
          </button>
        )}

        {allowed('business') && (
          <button
            onClick={() => onSelectTab('business')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'business' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              {isBn ? `ব্যবসা প্রতিষ্ঠান (${fmt(counts.businesses)})` : `Business Directory (${fmt(counts.businesses)})`}
            </span>
          </button>
        )}

        {allowed('ads') && (
          <button
            onClick={() => onSelectTab('ads')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'ads' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Megaphone className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'Adsterra ও স্পন্সর বিজ্ঞাপন' : 'Adsterra & Sponsor Ads'}</span>
          </button>
        )}

        {allowed('ad_proposals') && (
          <button
            onClick={() => onSelectTab('ad_proposals')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'ad_proposals' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Inbox className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate tabular-nums">
                {isBn ? `বিজ্ঞাপন প্রস্তাব (${fmt(counts.adProposals)})` : `Ad Proposals (${fmt(counts.adProposals)})`}
              </span>
            </span>
            {counts.pendingAdProposals > 0 && (
              <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shrink-0 tabular-nums">
                {fmt(counts.pendingAdProposals)} {isBn ? 'নতুন' : 'New'}
              </span>
            )}
          </button>
        )}

        {allowed('community_requests') && (
          <button
            onClick={() => onSelectTab('community_requests')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'community_requests' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <ClipboardList className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-left leading-tight tabular-nums">
                {isBn
                  ? `কমিউনিটি রিকোয়েস্ট পোর্টাল (${fmt(counts.communityRequests)})`
                  : `Community Requests (${fmt(counts.communityRequests)})`}
              </span>
            </span>
            {counts.pendingCommunityRequests > 0 && (
              <span className="bg-rose-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shrink-0 tabular-nums">
                {fmt(counts.pendingCommunityRequests)} {isBn ? 'নতুন' : 'New'}
              </span>
            )}
          </button>
        )}

        {allowed('n8n') && (
          <button
            onClick={() => onSelectTab('n8n')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'n8n' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{isBn ? 'DeepSeek এআই ইনবক্স' : 'DeepSeek AI Inbox'}</span>
          </button>
        )}

        {allowed('comments') && (
          <button
            onClick={() => onSelectTab('comments')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'comments' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              {isBn
                ? `মন্তব্য মডারেশন (${fmt(counts.pendingComments)} অপেক্ষমাণ)`
                : `Comments (${fmt(counts.pendingComments)} Pending)`}
            </span>
          </button>
        )}

        {allowed('user_management') && (
          <button
            onClick={() => onSelectTab('user_management')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'user_management' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Users className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="truncate tabular-nums">
                {isBn
                  ? `ইউজার ম্যানেজমেন্ট (${fmt(counts.staffUsers)})`
                  : `User Management (${fmt(counts.staffUsers)})`}
              </span>
            </span>
            <span className="text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold shrink-0">
              Admin
            </span>
          </button>
        )}

        {allowed('settings') && (
          <button
            onClick={() => onSelectTab('settings')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'settings' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'সাইট ও এসইও সেটিংস' : 'Site & SEO Settings'}</span>
          </button>
        )}

        {allowed('export') && (
          <button
            onClick={() => onSelectTab('export')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition font-medium cursor-pointer ${
              activeTab === 'export' ? 'bg-emerald-700 text-white' : 'text-emerald-400 hover:bg-slate-900'
            }`}
          >
            <Package className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'Netlify ZIP এক্সপোর্ট ও ব্যাকআপ' : 'Netlify ZIP Export & Backup'}</span>
          </button>
        )}
      </nav>

      {/* Footer Actions: Sign Out & Return to Portal */}
      <div className="p-3 border-t border-slate-800 space-y-2">
        <button
          type="button"
          onClick={onLogout}
          className="w-full py-2 bg-rose-950/60 hover:bg-rose-900/70 text-rose-200 border border-rose-500/30 font-semibold rounded-lg text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{isBn ? 'লগআউট (অ্যাকাউন্ট পরিবর্তন)' : 'Sign Out (Switch Account)'}</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isBn ? 'পোর্টাল ভিউতে ফিরে যান' : 'Back to Portal View'}</span>
        </button>
      </div>
    </div>
  );
};
