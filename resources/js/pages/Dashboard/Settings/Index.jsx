import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

export default function SettingsIndex({ profile }) {
    const { auth } = usePage().props;
    const initialName = profile?.name ?? auth?.user?.name ?? '';
    const initialEmail = profile?.email ?? auth?.user?.email ?? '';

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        next: false,
        confirm: false,
    });

    const profileForm = useForm({
        name: initialName,
        email: initialEmail,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        profileForm.patch('/settings/profile', {
            preserveScroll: true,
        });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        passwordForm.put('/settings/password', {
            preserveScroll: true,
            onSuccess: () => {
                passwordForm.reset();
            },
        });
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const inputClasses =
        'w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-dodger-500 focus:bg-white focus:ring-4 focus:ring-dodger-500/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-dodger-400 dark:focus:bg-slate-800 dark:focus:ring-dodger-400/15';

    const passwordInputClasses =
        'w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-2.5 pr-11 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-dodger-500 focus:bg-white focus:ring-4 focus:ring-dodger-500/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-dodger-400 dark:focus:bg-slate-800 dark:focus:ring-dodger-400/15';

    return (
        <AdminLayout>
            <Head title="Settings" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                        Account Settings
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Manage your administrator profile information and
                        account password.
                    </p>
                </div>

                {/* Forms Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Profile Information Card */}
                    <section className="custom-card rounded-3xl p-6 sm:p-7">
                        <div className="mb-6 flex items-start gap-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-dodger-500/10 text-base text-dodger-500">
                                <i className="fas fa-user-shield"></i>
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Profile Information
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                    Update your account display name and email
                                    address.
                                </p>
                            </div>
                        </div>

                        <form
                            onSubmit={handleProfileSubmit}
                            noValidate
                            className="space-y-4"
                        >
                            <div>
                                <label
                                    htmlFor="settings-name"
                                    className="mb-1.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                                >
                                    Full Name
                                </label>
                                <input
                                    id="settings-name"
                                    type="text"
                                    autoComplete="name"
                                    value={profileForm.data.name}
                                    onChange={(e) =>
                                        profileForm.setData(
                                            'name',
                                            e.target.value,
                                        )
                                    }
                                    className={inputClasses}
                                    placeholder="Your full name"
                                />
                                {profileForm.errors.name && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                                        {profileForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="settings-email"
                                    className="mb-1.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                                >
                                    Email Address
                                </label>
                                <input
                                    id="settings-email"
                                    type="text"
                                    inputMode="email"
                                    autoComplete="email"
                                    value={profileForm.data.email}
                                    onChange={(e) =>
                                        profileForm.setData(
                                            'email',
                                            e.target.value,
                                        )
                                    }
                                    className={inputClasses}
                                    placeholder="admin@example.com"
                                />
                                {profileForm.errors.email && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                                        {profileForm.errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={profileForm.processing}
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-dodger-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-dodger-600 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {profileForm.processing ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin text-xs"></i>
                                            <span>Saving...</span>
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-check text-xs"></i>
                                            <span>Save Changes</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </section>

                    {/* Update Password Card */}
                    <section className="custom-card rounded-3xl p-6 sm:p-7">
                        <div className="mb-6 flex items-start gap-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-base text-amber-500">
                                <i className="fas fa-lock"></i>
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Update Password
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                    Use a strong, unique password to keep your
                                    account secure.
                                </p>
                            </div>
                        </div>

                        <form
                            onSubmit={handlePasswordSubmit}
                            noValidate
                            className="space-y-4"
                        >
                            <div>
                                <label
                                    htmlFor="settings-current-password"
                                    className="mb-1.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                                >
                                    Current Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="settings-current-password"
                                        type={
                                            showPasswords.current
                                                ? 'text'
                                                : 'password'
                                        }
                                        autoComplete="current-password"
                                        value={
                                            passwordForm.data.current_password
                                        }
                                        onChange={(e) =>
                                            passwordForm.setData(
                                                'current_password',
                                                e.target.value,
                                            )
                                        }
                                        className={passwordInputClasses}
                                        placeholder="Enter current password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePasswordVisibility('current')
                                        }
                                        aria-label="Toggle current password visibility"
                                        className="absolute inset-y-0 right-0 flex items-center px-3.5 text-xs text-slate-400 transition hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
                                    >
                                        <i
                                            className={`fas ${
                                                showPasswords.current
                                                    ? 'fa-eye-slash'
                                                    : 'fa-eye'
                                            }`}
                                        ></i>
                                    </button>
                                </div>
                                {passwordForm.errors.current_password && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                                        {passwordForm.errors.current_password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="settings-new-password"
                                    className="mb-1.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                                >
                                    New Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="settings-new-password"
                                        type={
                                            showPasswords.next
                                                ? 'text'
                                                : 'password'
                                        }
                                        autoComplete="new-password"
                                        value={passwordForm.data.password}
                                        onChange={(e) =>
                                            passwordForm.setData(
                                                'password',
                                                e.target.value,
                                            )
                                        }
                                        className={passwordInputClasses}
                                        placeholder="Enter new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePasswordVisibility('next')
                                        }
                                        aria-label="Toggle new password visibility"
                                        className="absolute inset-y-0 right-0 flex items-center px-3.5 text-xs text-slate-400 transition hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
                                    >
                                        <i
                                            className={`fas ${
                                                showPasswords.next
                                                    ? 'fa-eye-slash'
                                                    : 'fa-eye'
                                            }`}
                                        ></i>
                                    </button>
                                </div>
                                {passwordForm.errors.password && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                                        {passwordForm.errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="settings-password-confirmation"
                                    className="mb-1.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                                >
                                    Confirm New Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="settings-password-confirmation"
                                        type={
                                            showPasswords.confirm
                                                ? 'text'
                                                : 'password'
                                        }
                                        autoComplete="new-password"
                                        value={
                                            passwordForm.data
                                                .password_confirmation
                                        }
                                        onChange={(e) =>
                                            passwordForm.setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        className={passwordInputClasses}
                                        placeholder="Confirm new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePasswordVisibility('confirm')
                                        }
                                        aria-label="Toggle confirm password visibility"
                                        className="absolute inset-y-0 right-0 flex items-center px-3.5 text-xs text-slate-400 transition hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
                                    >
                                        <i
                                            className={`fas ${
                                                showPasswords.confirm
                                                    ? 'fa-eye-slash'
                                                    : 'fa-eye'
                                            }`}
                                        ></i>
                                    </button>
                                </div>
                                {passwordForm.errors.password_confirmation && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                                        {
                                            passwordForm.errors
                                                .password_confirmation
                                        }
                                    </p>
                                )}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={passwordForm.processing}
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-800 dark:text-white dark:ring-1 dark:ring-slate-700 dark:hover:bg-slate-700"
                                >
                                    {passwordForm.processing ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin text-xs"></i>
                                            <span>Updating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-key text-xs"></i>
                                            <span>Update Password</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </AdminLayout>
    );
}
