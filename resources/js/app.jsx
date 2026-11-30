import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import flasher from '@flasher/flasher';

const appName = import.meta.env.VITE_APP_NAME || 'Portfolio';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.jsx`,
            import.meta.glob('./pages/**/*.jsx'),
        ),

    setup({ el, App, props }) {
        const root = createRoot(el);

        const flasherMessages = props.initialPage.props.flasher;
        if (flasherMessages) {
            void flasher.render(flasherMessages);
        }

        root.render(<App {...props} />);
    },

    progress: {
        color: '#1E90FF',
    },
});

document.addEventListener('inertia:navigate', (event) => {
    const flasherMessages = event.detail.page.props.flasher;
    if (flasherMessages) {
        void flasher.render(flasherMessages);
    }
});
