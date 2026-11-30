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
        <div className="h-screen w-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 transition-colors duration-300 relative overflow-hidden">
            <Head title="Admin Login" />
            <FlasherNotifications />

            <div className="absolute top-0 left-1/4 w-72 h-72 bg-dodger-500/20 rounded-full filter blur-[100px] pointer-events-none animate-pulse-glow z-0"></div>
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-violet-500/15 rounded-full filter blur-[100px] pointer-events-none animate-pulse-glow z-0" style={{ animationDelay: '2s' }}></div>

            <div className="relative p-[2px] rounded-3xl overflow-hidden max-w-md w-full z-10 shadow-2xl" style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
                <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg_at_50%_50%,#1E90FF_0deg,#8A2BE2_120deg,transparent_240deg,#1E90FF_360deg)] animate-snake"></div>

                <div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="relative bg-white/95 dark:bg-[#131B2E]/95 backdrop-blur-xl p-6 sm:p-7 rounded-[22px] overflow-hidden"
                >
                    {isHovered && (
                        <div
                            className="absolute pointer-events-none -inset-px transition-opacity duration-300 rounded-[22px]"
                            style={{
                                background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(30, 144, 255, 0.1), transparent 80%)`,
                            }}
                        />
                    )}

                    {/* Logo & Header */}
                    <div className="text-center mb-5 relative z-10">
                        <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-dodger-500/25 mx-auto mb-3 animate-float">
                            A
                        </div>
                        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">Welcome Back!</h1>
                        <p className="text-[11px] text-slate-400 mt-0.5">Sign in to your admin dashboard</p>
                    </div>

                    {status && (
                        <div className="mb-4 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 text-center bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 relative z-10">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-3.5 relative z-10" noValidate>
                        {/* Email Field */}
                        <div className="space-y-1">
                            <label htmlFor="email" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <i className="fas fa-envelope text-[11px]"></i>
                                </span>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border text-xs text-slate-900 dark:text-white focus:outline-none transition-all ${
                                        hasError
                                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                                            : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20'
                                    }`}
                                    placeholder="exmaple@exmaple.com"
                                    required
                                    autoComplete="username"
                                />
                            </div>

                            {/* Error Message */}
                            {errorMessage && (
                                <p className="text-xs font-bold text-red-500 pt-1 pl-1">
                                    {errorMessage}
                                </p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1">
                            <label htmlFor="password" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <i className="fas fa-lock text-[11px]"></i>
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border text-xs text-slate-900 dark:text-white focus:outline-none transition-all ${
                                        hasError
                                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                                            : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20'
                                    }`}
                                    placeholder="••••••••"
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    aria-pressed={showPassword}
                                    className={`absolute inset-y-0 right-0 pr-3.5 flex items-center transition-colors cursor-pointer ${
                                        showPassword
                                            ? 'text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300'
                                            : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                    }`}
                                >
                                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password Placeholder Text */}
                        <div className="flex items-center justify-between text-[11px] pt-0.5">
                            <label className="flex items-center gap-2 cursor-pointer group select-none">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="peer sr-only"
                                    />
                                    <div className="w-4 h-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 peer-checked:bg-dodger-500 peer-checked:border-dodger-500 transition-all duration-200 flex items-center justify-center group-hover:border-dodger-400">
                                        <i className="fas fa-check text-[9px] text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></i>
                                    </div>
                                </div>
                                <span className="text-slate-600 dark:text-slate-300 font-medium group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                    Remember me
                                </span>
                            </label>

                            <span className="text-slate-400 dark:text-slate-500 font-bold select-none cursor-default">
                                Forgot password?
                            </span>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 px-4 rounded-xl gradient-bg text-white font-extrabold text-xs shadow-lg shadow-dodger-500/30 hover:shadow-dodger-500/50 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-1"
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
                    <div className="mt-5 text-center relative z-10 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group"
                        >
                            <i className="fas fa-arrow-left text-[9px] transition-transform group-hover:-translate-x-1"></i>
                            <span>Back to Portfolio</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Animations & Keyframes */}
            <style dangerouslySetInnerHTML={{ __html: `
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
            `}} />
        </div>
    );
}
