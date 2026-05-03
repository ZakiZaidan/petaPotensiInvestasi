import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'id' | 'en';

type TranslationContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

type TranslationProviderProps = {
    children: ReactNode;
};

export function TranslationProvider({ children }: TranslationProviderProps) {
    const [language, setLanguageState] = useState<Language>('id');
    const [translations, setTranslations] = useState<Record<string, any>>({});

    useEffect(() => {
        // Load language from localStorage
        const savedLanguage = localStorage.getItem('language') as Language;
        if (savedLanguage && (savedLanguage === 'id' || savedLanguage === 'en')) {
            setLanguageState(savedLanguage);
        }
    }, []);

    useEffect(() => {
        // Load translation file based on current language
        import(`../locales/${language}.json`)
            .then((module) => {
                setTranslations(module.default);
            })
            .catch((error) => {
                console.error(`Failed to load translations for ${language}:`, error);
            });
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    };

    const t = (key: string): string => {
        const keys = key.split('.');
        let value: any = translations;

        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                return key; // Return key if translation not found
            }
        }

        return typeof value === 'string' ? value : key;
    };

    return (
        <TranslationContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </TranslationContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(TranslationContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within a TranslationProvider');
    }
    return context;
}
