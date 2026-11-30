import React, { useState, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import FlasherNotifications from '../../components/FlasherNotifications';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const cardRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const hasError = Boolean(errors.email || errors.password);
    const errorMessage = errors.email || errors.password;

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const submit = (e) => {
        e.preventDefault();
        if (processing) return;

        post('/login', {
            preserveScroll: true,
            onFinish: () => {
                reset('password');
                setShowPassword(false);
            },
        });
    };

    return (
        <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-slate-50 p-4 text-slate-900 transition-colors duration-300 dark:bg-[#0B0F19] dark:text-slate-100">
            <Head title="Admin Login" />
            <FlasherNotifications />

            <div className="pointer-events-none absolute top-0 left-1/4 z-0 h-72 w-72 animate-pulse-glow rounded-full bg-dodger-500/20 blur-[100px] filter"></div>
            <div
                className="pointer-events-none absolute right-1/4 bottom-0 z-0 h-72 w-72 animate-pulse-glow rounded-full bg-violet-500/15 blur-[100px] filter"
                style={{ animationDelay: '2s' }}
            ></div>

            <div
                className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl p-[2px] shadow-2xl"
                style={{
                    animation:
                        'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                }}
            >
                <div className="animate-snake absolute inset-[-50%] bg-[conic-gradient(from_0deg_at_50%_50%,#1E90FF_0deg,#8A2BE2_120deg,transparent_240deg,#1E90FF_360deg)]"></div>

                <div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="relative overflow-hidden rounded-[22px] bg-white/95 p-6 backdrop-blur-xl sm:p-7 dark:bg-[#131B2E]/95"
                >
                    {isHovered && (
                        <div
                            className="pointer-events-none absolute -inset-px rounded-[22px] transition-opacity duration-300"
                            style={{
                                background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(30, 144, 255, 0.1), transparent 80%)`,
                            }}
                        />
                    )}

                    {/* Logo & Header */}
                    <div className="relative z-10 mb-5 text-center">
                        <div className="gradient-bg mx-auto mb-3 flex h-11 w-11 animate-float items-center justify-center rounded-xl text-xl font-black text-white shadow-lg shadow-dodger-500/25">
                            A
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            Welcome Back!
                        </h1>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                            Sign in to your admin dashboard
                        </p>
                    </div>

                    {status && (
                        <div className="relative z-10 mb-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-center text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            {status}
                        </div>
                    )}

                    <form
                        onSubmit={submit}
                        className="relative z-10 space-y-3.5"
                        noValidate
                    >
                        {/* Email Field */}
                        <div className="space-y-1">
                            <label
                                htmlFor="email"
                                className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                            >
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                    <i className="fas fa-envelope text-[11px]"></i>
                                </span>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    className={`w-full rounded-xl border bg-slate-100/80 py-2.5 pr-3.5 pl-10 text-xs text-slate-900 transition-all focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        hasError
                                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                    placeholder="exmaple@exmaple.com"
                                    required
                                    autoComplete="username"
                                />
                            </div>

                            {/* Error Message */}
                            {errorMessage && (
                                <p className="pt-1 pl-1 text-xs font-bold text-red-500">
                                    {errorMessage}
                                </p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1">
                            <label
                                htmlFor="password"
                                className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                    <i className="fas fa-lock text-[11px]"></i>
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    className={`w-full rounded-xl border bg-slate-100/80 py-2.5 pr-10 pl-10 text-xs text-slate-900 transition-all focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        hasError
                                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                    placeholder="••••••••"
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                    aria-pressed={showPassword}
                                    className={`absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3.5 transition-colors ${
                                        showPassword
                                            ? 'text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300'
                                            : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                    }`}
                                >
                                    <i
                                        className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}
                                    ></i>
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password Placeholder Text */}
                        <div className="flex items-center justify-between pt-0.5 text-[11px]">
                            <label className="group flex cursor-pointer items-center gap-2 select-none">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData(
                                                'remember',
                                                e.target.checked,
                                            )
                                        }
                                        className="peer sr-only"
                                    />
                                    <div className="flex h-4 w-4 items-center justify-center rounded-md border border-slate-300 bg-slate-100 transition-all duration-200 group-hover:border-dodger-400 peer-checked:border-dodger-500 peer-checked:bg-dodger-500 dark:border-slate-700 dark:bg-slate-800">
                                        <i className="fas fa-check text-[9px] text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100"></i>
                                    </div>
                                </div>
                                <span className="font-medium text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-300 dark:group-hover:text-white">
                                    Remember me
                                </span>
                            </label>

                            <span className="cursor-default font-bold text-slate-400 select-none dark:text-slate-500">
                                Forgot password?
                            </span>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="gradient-bg mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-dodger-500/30 transition-all hover:scale-[1.01] hover:shadow-dodger-500/50 active:scale-[0.99] disabled:opacity-50"
                        >
                            {processing ? (
                                <>
                                    <i className="fas fa-spinner fa-spin text-xs"></i>
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <i className="fas fa-arrow-right text-[9px]"></i>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Back to Portfolio Link */}
                    <div className="relative z-10 mt-5 border-t border-slate-100 pt-3 text-center dark:border-slate-800/80">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white"
                        >
                            <i className="fas fa-arrow-left text-[9px] transition-transform group-hover:-translate-x-1"></i>
                            <span>Back to Portfolio</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Animations & Keyframes */}
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes snake {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .animate-snake {
                    animation: snake 4s linear infinite;
                }
            `,
                }}
            />
        </div>
    );
}
