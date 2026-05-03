import '../css/app.css';
import '../css/chatbot-mobile.css';
import '../css/sweetalert-custom.css';
import 'animate.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { initializeTheme } from './hooks/use-appearance';
import { TranslationProvider } from './contexts/TranslationContext';
import Chatbot from './components/Chatbot';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                <TranslationProvider>
                    <App {...props} />
                    <Chatbot />
                </TranslationProvider>
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});


initializeTheme();
