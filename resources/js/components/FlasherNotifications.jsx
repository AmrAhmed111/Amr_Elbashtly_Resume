import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import flasher from '@flasher/flasher';

if (typeof window !== 'undefined') {
    window.flasher = flasher;
}

export default function FlasherNotifications() {
    const { messages } = usePage().props;

    useEffect(() => {
        if (!messages) return;

        let isCancelled = false;

        const renderWithAssets = async () => {
            if (typeof window !== 'undefined') {
                window.flasher = flasher;
            }

            const styles = Array.isArray(messages.styles)
                ? messages.styles
                : [];
            const scripts = Array.isArray(messages.scripts)
                ? messages.scripts
                : [];

            styles.forEach((href) => {
                if (!href) return;
                if (!document.querySelector(`link[href="${href}"]`)) {
                    const link = document.createElement('link');
                    link.rel = 'stylesheet';
                    link.href = href;
                    document.head.appendChild(link);
                }
            });

            await Promise.all(
                scripts.map((src) => {
                    if (!src) return Promise.resolve();

                    return new Promise((resolve) => {
                        if (document.querySelector(`script[src="${src}"]`)) {
                            resolve();
                            return;
                        }

                        const script = document.createElement('script');
                        script.src = src;
                        script.async = true;
                        script.onload = () => resolve();
                        script.onerror = () => resolve();
                        document.body.appendChild(script);
                    });
                }),
            );

            if (!isCancelled) {
                void flasher.render(messages);
            }
        };

        void renderWithAssets();

        return () => {
            isCancelled = true;
        };
    }, [messages]);

    return null;
}
