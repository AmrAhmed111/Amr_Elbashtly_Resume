import React, { useEffect } from 'react';
import { useForm, usePage } from '@inertiajs/react';

export default function Contact() {
    const { props } = usePage();
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: ''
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
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/amr-elbashtly-b25810222/', icon: 'fab fa-linkedin-in', hoverClass: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]' },
        { name: 'GitHub', url: 'https://github.com/AmrAhmed111', icon: 'fab fa-github', hoverClass: 'hover:bg-slate-800 dark:hover:bg-white dark:hover:text-slate-900 hover:text-white hover:border-slate-800' },
        { name: 'CodePen', url: 'https://codepen.io/AmrAhmed1', icon: 'fab fa-codepen', hoverClass: 'hover:bg-emerald-500 hover:text-white hover:border-emerald-500' },
        { name: 'Facebook', url: 'https://www.facebook.com/amr.elbashatly.7/', icon: 'fab fa-facebook-f', hoverClass: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]' },
        { name: 'Instagram', url: 'https://www.instagram.com/amrelbashtly?utm_source=qr&gwpx=MXhjYzdiZHBrNjY1cw==', icon: 'fab fa-instagram', hoverClass: 'hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-pink-500' }
    ];

    const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=amr3ahmed002@gmail.com&su=Work%20Inquiry%20-%20Hiring%20Amr%20Ahmed&body=Hello%20Amr%2C%0D%0A%0D%0AI%27m%20interested%20in%20working%20with%20you%20on%20a%20project.%0D%0A%0D%0AProject%20Type%3A%20Front-End%20%7C%20Back-End%20%7C%20Full%20Stack%0D%0A%0D%0APlease%20share%20your%20availability%20and%20rates.%0D%0A%0D%0AThanks%2C%0D%0A%5BYour%20Name%5D";
    const whatsappUrl = "https://wa.me/201273817989?text=Hello%20Amr%2C%20I%27m%20interested%20in%20working%20with%20you%20on%20a%20project.";

    return (
        <section id="contact" className="py-20 relative z-10 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                    <h2 className="text-xs font-black uppercase tracking-widest text-dodger-500 mb-2">Get In Touch</h2>
                    <h3 className="text-2xl sm:text-4xl font-extrabold">Let's Build Something Great</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2">
                        Have a project proposal, freelance opportunity, or technical inquiry? Reach out directly or send a message.
                    </p>
                </div>

                {/* Split Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
                    {/* Left Column: Direct Contact & Social Links */}
                    <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between reveal">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[11px] font-bold mb-6">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Available for Freelance & Full-Time
                            </div>

                            <h4 className="text-xl font-extrabold mb-2">Direct Contact Channels</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                                Prefer instant messaging or formal email? Click any of the direct channels below to start a conversation right away.
                            </p>

                            <div className="space-y-3.5 mb-8">
                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/70 dark:bg-darkbg/60 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 transition-all group">
                                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white flex items-center justify-center text-lg shrink-0 transition-colors">
                                        <i className="fab fa-whatsapp"></i>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Instant Chat</span>
                                        <span className="block text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-500 transition-colors truncate">WhatsApp Direct Message</span>
                                    </div>
                                    <i className="fas fa-arrow-up-right-from-square text-xs text-slate-400 group-hover:text-emerald-500 transition-colors"></i>
                                </a>

                                <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/70 dark:bg-darkbg/60 border border-slate-200/80 dark:border-slate-800 hover:border-dodger-500/50 transition-all group">
                                    <div className="w-11 h-11 rounded-xl bg-dodger-500/10 text-dodger-500 group-hover:bg-dodger-500 group-hover:text-white flex items-center justify-center text-base shrink-0 transition-colors">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Official Email</span>
                                        <span className="block text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-dodger-500 transition-colors truncate">amr3ahmed002@gmail.com</span>
                                    </div>
                                    <i className="fas fa-arrow-up-right-from-square text-xs text-slate-400 group-hover:text-dodger-500 transition-colors"></i>
                                </a>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">Professional & Social Profiles</span>
                            <div className="flex flex-wrap items-center gap-2.5">
                                {socialLinks.map((social) => (
                                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} title={social.name} className={`w-10 h-10 rounded-xl bg-slate-100 dark:bg-darkbg/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-sm transition-all duration-300 hover:-translate-y-1 shadow-sm ${social.hoverClass}`}>
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7 glass-card p-6 sm:p-10 rounded-3xl reveal" style={{ transitionDelay: '0.1s' }}>
                        <h4 className="text-xl font-extrabold mb-1">Send a Message</h4>
                        <div className="flex items-center gap-3 p-4 mb-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0 text-cyan-500 dark:text-cyan-400">
                                <i className="fas fa-info-circle text-sm"></i>
                            </div>
                            <p className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                                Fill in the details below and I will get back to you within 24 hours.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {/* Full Name */}
                                <div>
                                    <label htmlFor="form-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        id="form-name"
                                        name="name"
                                        autoComplete="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Your Name"
                                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg/80 border text-xs sm:text-sm transition-all focus:outline-none ${
                                            errors.name
                                                ? 'border-red-500 focus:border-red-500'
                                                : 'border-slate-300 dark:border-slate-700 focus:border-dodger-500'
                                        }`}
                                    />
                                    {errors.name && <span className="text-[11px] text-red-500 mt-1 block font-semibold">{errors.name}</span>}
                                </div>

                                {/* Email Address */}
                                <div>
                                    <label htmlFor="form-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        id="form-email"
                                        name="email"
                                        autoComplete="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Your Email"
                                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg/80 border text-xs sm:text-sm transition-all focus:outline-none ${
                                            errors.email
                                                ? 'border-red-500 focus:border-red-500'
                                                : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                                        }`}
                                    />
                                    {errors.email && <span className="text-[11px] text-red-500 mt-1 block font-semibold">{errors.email}</span>}
                                </div>
                            </div>

                            {/* Message Details */}
                            <div>
                                <label htmlFor="form-message" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">Message Details *</label>
                                <textarea
                                    id="form-message"
                                    name="message"
                                    rows="8"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tell me about your needs..."
                                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg/80 border text-xs sm:text-sm transition-all resize-none focus:outline-none ${
                                        errors.message
                                            ? 'border-red-500 focus:border-red-500'
                                            : 'border-slate-300 dark:border-slate-700 focus:border-violet-500'
                                    }`}
                                ></textarea>
                                {errors.message && <span className="text-[11px] text-red-500 mt-1 block font-semibold">{errors.message}</span>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white gradient-bg hover:shadow-xl hover:shadow-dodger-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <span>{processing ? 'Sending...' : 'Send Message'}</span>
                                <i className="fas fa-paper-plane text-xs"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
