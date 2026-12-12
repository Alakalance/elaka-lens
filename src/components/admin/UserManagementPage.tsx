import React, { useState } from 'react';
import { Language, StaffUser, UserRole } from '../../types';
import { toBengaliDigits } from '../../utils/calendarHelpers';
import {
  Users,
  UserPlus,
  ShieldAlert,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Trash2,
  CheckCircle,
  Sparkles,
  UserCheck,
  UserX,
  Search
} from 'lucide-react';

interface UserManagementPageProps {
  currentUserRole?: UserRole;
  lang?: Language;
  staffUsers: StaffUser[];
  onAddStaff: (
    newStaff: Omit<StaffUser, 'id' | 'created_at' | 'status'>
  ) => Promise<{ ok: boolean; error?: string }>;
  onToggleStatus: (id: string) => void;
  onDeleteStaff: (id: string) => void;
}

// Stored verbatim in staff_users.role (display-style values); AdminPanel's
// mapStaffRoleToUserRole resolves them back to UserRole on login.
// এজেন্ট অ্যাডমিন = full site power except staff/user management.
const DEFAULT_ROLES = ['এজেন্ট অ্যাডমিন', 'Editor', 'Reporter', 'Ad Manager'] as const;
const CUSTOM_ROLE_OPTION = 'Custom Role';

export const UserManagementPage: React.FC<UserManagementPageProps> = ({
  currentUserRole,
  lang = 'bn',
  staffUsers,
  onAddStaff,
  onToggleStatus,
  onDeleteStaff
}) => {
  const isBn = lang === 'bn';
  const fmt = (n: number) => (isBn ? toBengaliDigits(n) : String(n));

  // Add New Staff form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>('Editor');
  const [customRole, setCustomRole] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Super Admin only guard
  if (currentUserRole !== 'super_admin') {
    return (
      <div className="bg-slate-800/80 border border-red-500/40 rounded-2xl p-8 sm:p-12 text-center space-y-3 max-w-2xl mx-auto my-8">
        <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-white">
          {isBn ? 'প্রবেশাধিকার সংরক্ষিত (Super Admin Only)' : 'Access Restricted (Super Admin Only)'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {isBn ? (
            <>
              “ইউজার ম্যানেজমেন্ট (User Management)” পেজটি শুধুমাত্র <strong>Super Admin</strong> ব্যবহার করতে পারবেন। নতুন স্টাফ তৈরি বা রোল পরিবর্তনের জন্য Super Admin হিসেবে লগইন করুন।
            </>
          ) : (
            <>
              The <strong>User Management</strong> page is accessible exclusively to <strong>Super Admin</strong>. Sign in as Super Admin to add staff or modify roles.
            </>
          )}
        </p>
      </div>
    );
  }

  const isCustomRoleSelected = selectedRole === CUSTOM_ROLE_OPTION;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const finalRole = isCustomRoleSelected ? customRole.trim() : selectedRole;

    if (!trimmedName) {
      setFormError(isBn ? 'স্টাফের পূর্ণ নাম লিখুন।' : 'Please enter the staff member’s full name.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError(isBn ? 'সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setFormError(isBn ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'Password must be at least 6 characters.');
      return;
    }
    if (isCustomRoleSelected && !finalRole) {
      setFormError(
        isBn
          ? 'Custom Role নির্বাচন করা হয়েছে — অনুগ্রহ করে নতুন পদের নাম লিখুন।'
          : 'Custom Role is selected — please enter a custom role title.'
      );
      return;
    }

    const emailExists = staffUsers.some(
      (u) => u.email.trim().toLowerCase() === trimmedEmail
    );
    if (emailExists) {
      setFormError(
        isBn
          ? 'এই ইমেইল দিয়ে ইতিমধ্যেই একজন স্টাফ নিবন্ধিত আছেন।'
          : 'A staff account with this email already exists.'
      );
      return;
    }

    // Creates the real login account in Supabase Auth AND the staff row.
    setIsSubmitting(true);
    const result = await onAddStaff({
      name: trimmedName,
      email: trimmedEmail,
      password,
      role: finalRole,
      is_custom_role: isCustomRoleSelected
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(
        result.error ||
          (isBn ? 'স্টাফ যুক্ত করা যায়নি। আবার চেষ্টা করুন।' : 'Could not add staff. Please try again.')
      );
      return;
    }

    setFormSuccess(
      isBn
        ? `"${trimmedName}" যুক্ত হয়েছে — তিনি ${trimmedEmail} ও আপনার দেওয়া পাসওয়ার্ড দিয়ে /admin-এ লগইন করতে পারবেন।`
        : `"${trimmedName}" added — they can now sign in at /admin with ${trimmedEmail} and the password you set.`
    );

    // Reset form
    setName('');
    setEmail('');
    setPassword('');
    setSelectedRole('Editor');
    setCustomRole('');
    setShowPassword(false);
  };

  const filteredStaff = staffUsers.filter((user) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      user.name.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q) ||
      user.role.toLowerCase().includes(q)
    );
  });

  const getRoleBadgeClasses = (user: StaffUser) => {
    if (user.role.toLowerCase().includes('super')) {
      return 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
    }
    if (user.is_custom_role) {
      return 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40';
    }
    switch (user.role) {
      case 'এজেন্ট অ্যাডমিন':
        return 'bg-rose-500/20 text-rose-300 border border-rose-500/40';
      case 'Editor':
        return 'bg-sky-500/20 text-sky-300 border border-sky-500/40';
      case 'Reporter':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
      case 'Ad Manager':
        return 'bg-purple-500/20 text-purple-300 border border-purple-500/40';
      default:
        return 'bg-slate-700 text-slate-200 border border-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-sky-400" />
            <span>{isBn ? 'ইউজার ম্যানেজমেন্ট (User Management)' : 'User Management'}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {isBn
              ? 'শুধুমাত্র সুপার অ্যাডমিনের জন্য — নতুন স্টাফ যুক্ত করুন, ডিফল্ট বা কাস্টম রোল নির্ধারণ করুন এবং অ্যাকাউন্ট নিয়ন্ত্রণ করুন'
              : 'Super Admin Exclusive — Add staff members, assign default or custom roles, and manage access'}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-full text-xs font-bold shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Super Admin Exclusive</span>
        </span>
      </div>

      {/* Main Grid: Add New Staff Form (Left) + Staff Directory (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* 1. ADD NEW STAFF FORM */}
        <div className="xl:col-span-5 bg-slate-800 rounded-2xl border border-slate-700 p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-700/80">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Add New Staff</h3>
              <p className="text-[11px] text-slate-400">
                {isBn
                  ? 'নতুন স্টাফের নাম, ইমেইল, পাসওয়ার্ড ও পদবি (Role) দিন — তিনি ওই ইমেইল-পাসওয়ার্ড দিয়ে /admin-এ লগইন করতে পারবেন'
                  : 'Enter name, email, password and role — they will sign in at /admin with that email and password'}
              </p>
            </div>
          </div>

          {formError && (
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-medium">
              ⚠️ {formError}
            </div>
          )}

          {formSuccess && (
            <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs font-medium leading-relaxed">
              ✅ {formSuccess}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-300 block">
                {isBn ? 'Name (পূর্ণ নাম) *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isBn ? 'যেমন: মো. রাশেদুল ইসলাম' : 'e.g. Md. Rashedul Islam'}
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 outline-none transition"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-300 block">
                {isBn ? 'Email (ইমেইল) *' : 'Email Address *'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@elakalens.local"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg pl-9 pr-3 py-2.5 text-white placeholder-slate-500 outline-none transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-300 block">
                {isBn ? 'Password (পাসওয়ার্ড) *' : 'Password *'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isBn ? 'কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড' : 'Minimum 6 characters'}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg pl-9 pr-10 py-2.5 text-white placeholder-slate-500 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer p-1"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role Dropdown */}
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-300 block">
                {isBn ? 'Role (পদবি নির্বাচন করুন) *' : 'Role *'}
              </label>
              <select
                value={selectedRole}
                onChange={(e) => {
                  const next = e.target.value;
                  setSelectedRole(next);
                  if (next !== CUSTOM_ROLE_OPTION) {
                    setCustomRole('');
                  }
                }}
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2.5 text-white outline-none transition cursor-pointer"
              >
                {DEFAULT_ROLES.map((roleOpt) => (
                  <option key={roleOpt} value={roleOpt}>
                    {roleOpt}
                  </option>
                ))}
                <option value={CUSTOM_ROLE_OPTION}>✨ Custom Role</option>
              </select>
            </div>

            {/* Conditional Custom Role Text Field */}
            {isCustomRoleSelected && (
              <div className="space-y-1.5 bg-fuchsia-950/25 border border-fuchsia-500/40 rounded-xl p-3.5 animate-fade-in">
                <label className="font-bold text-fuchsia-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isBn ? 'Custom Role Name (নতুন পদের নাম লিখুন) *' : 'Custom Role Name *'}
                  </span>
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                  placeholder={
                    isBn
                      ? 'যেমন: Sub-Editor, Photo Journalist, Fact Checker...'
                      : 'e.g. Sub-Editor, Photo Journalist, Fact Checker...'
                  }
                  className="w-full bg-slate-950 border border-fuchsia-500/50 focus:border-fuchsia-400 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 outline-none transition"
                />
                <p className="text-[11px] text-slate-400">
                  {isBn
                    ? 'অ্যাডমিনের ইচ্ছামতো যেকোনো কাস্টম পদবি তৈরি হয়ে সরাসরি স্টাফ প্রোফাইলে যুক্ত হবে।'
                    : 'Any custom role entered here will be saved directly onto the staff profile.'}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-sky-600 hover:bg-sky-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>
                {isSubmitting
                  ? isBn
                    ? 'অ্যাকাউন্ট তৈরি হচ্ছে...'
                    : 'Creating account...'
                  : isBn
                    ? 'নতুন স্টাফ যুক্ত করুন (Add Staff)'
                    : 'Add New Staff'}
              </span>
            </button>
          </form>
        </div>

        {/* 2. STAFF DIRECTORY LIST */}
        <div className="xl:col-span-7 bg-slate-800 rounded-2xl border border-slate-700 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-700/80">
            <div>
              <h3 className="font-bold text-base text-white tabular-nums">
                {isBn
                  ? `নিবন্ধিত স্টাফ ও টিম মেম্বার (${fmt(staffUsers.length)})`
                  : `Registered Staff & Team Members (${fmt(staffUsers.length)})`}
              </h3>
              <p className="text-[11px] text-slate-400 tabular-nums">
                {isBn
                  ? `সক্রিয়: ${fmt(staffUsers.filter((u) => u.status === 'active').length)} | কাস্টম রোল: ${fmt(
                      staffUsers.filter((u) => u.is_custom_role).length
                    )}`
                  : `Active: ${fmt(staffUsers.filter((u) => u.status === 'active').length)} | Custom Roles: ${fmt(
                      staffUsers.filter((u) => u.is_custom_role).length
                    )}`}
              </p>
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={isBn ? 'নাম, ইমেইল বা রোল খুঁজুন...' : 'Search name, email or role...'}
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredStaff.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 bg-slate-900/50 rounded-xl border border-slate-700/60">
                {isBn ? 'কোনো স্টাফ পাওয়া যায়নি।' : 'No matching staff members found.'}
              </div>
            ) : (
              filteredStaff.map((user) => {
                const isPrimaryAdmin = user.id === 'staff-1' || user.role === 'Super Admin';
                return (
                  <div
                    key={user.id}
                    className={`p-3.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                      user.status === 'active'
                        ? 'bg-slate-900/70 border-slate-700/90'
                        : 'bg-slate-900/35 border-slate-800 opacity-65'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-white truncate">{user.name}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${getRoleBadgeClasses(user)}`}>
                          {user.is_custom_role ? `✨ ${user.role} (Custom)` : user.role}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            user.status === 'active'
                              ? 'bg-emerald-900/70 text-emerald-300'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {user.status === 'active'
                            ? isBn
                              ? 'সক্রিয়'
                              : 'Active'
                            : isBn
                            ? 'নিষ্ক্রিয়'
                            : 'Inactive'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-slate-400 text-[11px]">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-500" />
                          <span>{user.email}</span>
                        </span>
                        <span>
                          • {isBn ? 'যুক্ত:' : 'Added:'}{' '}
                          {new Date(user.created_at).toLocaleDateString(isBn ? 'bn-BD' : 'en-US')}
                        </span>
                      </div>
                    </div>

                    {!isPrimaryAdmin ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(user.id)}
                          className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer flex items-center gap-1 transition ${
                            user.status === 'active'
                              ? 'bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {user.status === 'active' ? (
                            <>
                              <UserX className="w-3.5 h-3.5" />
                              <span>{isBn ? 'নিষ্ক্রিয় করুন' : 'Deactivate'}</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>{isBn ? 'সক্রিয় করুন' : 'Activate'}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteStaff(user.id)}
                          className="p-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/35 text-red-300 border border-red-500/30 cursor-pointer transition"
                          title={isBn ? 'স্টাফ মুছে ফেলুন' : 'Delete Staff'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 font-semibold shrink-0">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Primary Root</span>
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
