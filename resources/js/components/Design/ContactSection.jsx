import React, { useEffect } from 'react';
import { useForm, usePage } from '@inertiajs/react';

export default function Contact() {
    const { props } = usePage();
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: '',
    });

    useEffect(() => {
        if (props.flasher && typeof window !== 'undefined' && window.flasher) {
            window.flasher.render(props.flasher);
        }
    }, [props.flasher]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing) return;

        post(route('contact.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const socialLinks = [
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/amr-elbashtly-b25810222/',
            icon: 'fab fa-linkedin-in',
            hoverClass:
                'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
        },
        {
            name: 'GitHub',
            url: 'https://github.com/AmrAhmed111',
            icon: 'fab fa-github',
            hoverClass:
                'hover:bg-slate-800 dark:hover:bg-white dark:hover:text-slate-900 hover:text-white hover:border-slate-800',
        },
        {
            name: 'CodePen',
            url: 'https://codepen.io/AmrAhmed1',
            icon: 'fab fa-codepen',
            hoverClass:
                'hover:bg-emerald-500 hover:text-white hover:border-emerald-500',
        },
        {
            name: 'Facebook',
            url: 'https://www.facebook.com/amr.elbashatly.7/',
            icon: 'fab fa-facebook-f',
            hoverClass:
                'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
        },
        {
            name: 'Instagram',
            url: 'https://www.instagram.com/amrelbashtly?utm_source=qr&gwpx=MXhjYzdiZHBrNjY1cw==',
            icon: 'fab fa-instagram',
            hoverClass:
                'hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-pink-500',
        },
    ];

    const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1&to=amr3ahmed002@gmail.com&su=Work%20Inquiry%20-%20Hiring%20Amr%20Ahmed&body=Hello%20Amr%2C%0D%0A%0D%0AI%27m%20interested%20in%20working%20with%20you%20on%20a%20project.%0D%0A%0D%0AProject%20Type%3A%20Front-End%20%7C%20Back-End%20%7C%20Full%20Stack%0D%0A%0D%0APlease%20share%20your%20availability%20and%20rates.%0D%0A%0D%0AThanks%2C%0D%0A%5BYour%20Name%5D';
    const whatsappUrl =
        'https://wa.me/201273817989?text=Hello%20Amr%2C%20I%27m%20interested%20in%20working%20with%20you%20on%20a%20project.';

    return (
        <section
            id="contact"
            className="relative z-10 border-y border-slate-200/80 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Section Header */}
                <div className="reveal mx-auto mb-14 max-w-3xl text-center">
                    <h2 className="mb-2 text-xs font-black tracking-widest text-dodger-500 uppercase">
                        Get In Touch
                    </h2>
                    <h3 className="text-2xl font-extrabold sm:text-4xl">
                        Let's Build Something Great
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        Have a project proposal, freelance opportunity, or
                        technical inquiry? Reach out directly or send a message.
                    </p>
                </div>

                {/* Split Layout Grid */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                    {/* Left Column: Direct Contact & Social Links */}
                    <div className="glass-card reveal flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold text-emerald-500">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>
                                Available for Freelance & Full-Time
                            </div>

                            <h4 className="mb-2 text-xl font-extrabold">
                                Direct Contact Channels
                            </h4>
                            <p className="mb-6 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                Prefer instant messaging or formal email? Click
                                any of the direct channels below to start a
                                conversation right away.
                            </p>

                            <div className="mb-8 space-y-3.5">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:border-emerald-500/50 dark:border-slate-800 dark:bg-darkbg/60"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-lg text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                                        <i className="fab fa-whatsapp"></i>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                            Instant Chat
                                        </span>
                                        <span className="block truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-emerald-500 dark:text-slate-100">
                                            WhatsApp Direct Message
                                        </span>
                                    </div>
                                    <i className="fas fa-arrow-up-right-from-square text-xs text-slate-400 transition-colors group-hover:text-emerald-500"></i>
                                </a>

                                <a
                                    href={gmailUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:border-dodger-500/50 dark:border-slate-800 dark:bg-darkbg/60"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dodger-500/10 text-base text-dodger-500 transition-colors group-hover:bg-dodger-500 group-hover:text-white">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                            Official Email
                                        </span>
                                        <span className="block truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-dodger-500 dark:text-slate-100">
                                            amr3ahmed002@gmail.com
                                        </span>
                                    </div>
                                    <i className="fas fa-arrow-up-right-from-square text-xs text-slate-400 transition-colors group-hover:text-dodger-500"></i>
                                </a>
                            </div>
                        </div>

                        <div className="border-t border-slate-200/80 pt-6 dark:border-slate-800">
                            <span className="mb-3 block text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                Professional & Social Profiles
                            </span>
                            <div className="flex flex-wrap items-center gap-2.5">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-darkbg/80 dark:text-slate-300 ${social.hoverClass}`}
                                    >
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div
                        className="glass-card reveal rounded-3xl p-6 sm:p-10 lg:col-span-7"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        <h4 className="mb-1 text-xl font-extrabold">
                            Send a Message
                        </h4>
                        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-cyan-600 dark:text-cyan-400">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-500 dark:text-cyan-400">
                                <i className="fas fa-info-circle text-sm"></i>
                            </div>
                            <p className="text-xs leading-relaxed font-medium text-slate-600 dark:text-slate-300">
                                Fill in the details below and I will get back to
                                you within 24 hours.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            className="space-y-5"
                        >
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {/* Full Name */}
                                <div>
                                    <label
                                        htmlFor="form-name"
                                        className="mb-2 block text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-400"
                                    >
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="form-name"
                                        name="name"
                                        autoComplete="name"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder="Your Name"
                                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-xs transition-all focus:outline-none sm:text-sm dark:bg-darkbg/80 ${
                                            errors.name
                                                ? 'border-red-500 focus:border-red-500'
                                                : 'border-slate-300 focus:border-dodger-500 dark:border-slate-700'
                                        }`}
                                    />
                                    {errors.name && (
                                        <span className="mt-1 block text-[11px] font-semibold text-red-500">
                                            {errors.name}
                                        </span>
                                    )}
                                </div>

                                {/* Email Address */}
                                <div>
                                    <label
                                        htmlFor="form-email"
                                        className="mb-2 block text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-400"
                                    >
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="form-email"
                                        name="email"
                                        autoComplete="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder="Your Email"
                                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-xs transition-all focus:outline-none sm:text-sm dark:bg-darkbg/80 ${
                                            errors.email
                                                ? 'border-red-500 focus:border-red-500'
                                                : 'border-slate-300 focus:border-violet-500 dark:border-slate-700'
                                        }`}
                                    />
                                    {errors.email && (
                                        <span className="mt-1 block text-[11px] font-semibold text-red-500">
                                            {errors.email}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Message Details */}
                            <div>
                                <label
                                    htmlFor="form-message"
                                    className="mb-2 block text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-400"
                                >
                                    Message Details *
                                </label>
                                <textarea
                                    id="form-message"
                                    name="message"
                                    rows="8"
                                    value={data.message}
                                    onChange={(e) =>
                                        setData('message', e.target.value)
                                    }
                                    placeholder="Tell me about your needs..."
                                    className={`w-full resize-none rounded-xl border bg-slate-50 px-4 py-3 text-xs transition-all focus:outline-none sm:text-sm dark:bg-darkbg/80 ${
                                        errors.message
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-slate-300 focus:border-violet-500 dark:border-slate-700'
                                    }`}
                                ></textarea>
                                {errors.message && (
                                    <span className="mt-1 block text-[11px] font-semibold text-red-500">
                                        {errors.message}
                                    </span>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="gradient-bg flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold text-white transition-all hover:shadow-xl hover:shadow-dodger-500/25 disabled:opacity-50 sm:text-sm"
                            >
                                <span>
                                    {processing ? 'Sending...' : 'Send Message'}
                                </span>
                                <i className="fas fa-paper-plane text-xs"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
