import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';

// Create RTL cache
const cacheRtl = createCache({
    key: 'muirtl',
    stylisPlugins: [rtlPlugin],
});

// Create LTR cache
const cacheLtr = createCache({
    key: 'muiltr',
});

interface RTLWrapperProps {
    children: React.ReactNode;
}

const RTLWrapper: React.FC<RTLWrapperProps> = ({ children }) => {
    const { i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    useEffect(() => {
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
    }, [i18n.language, isRTL]);

    const theme = createTheme({
        direction: isRTL ? 'rtl' : 'ltr',
        typography: {
            fontFamily: isRTL 
                ? "'Tajawal', 'Arial', sans-serif"
                : "'Roboto', 'Arial', sans-serif",
            fontSize: 14,
        },
        palette: {
            primary: {
                main: '#1a237e', // Islamic/Arabic blue
            },
            secondary: {
                main: '#c62828',
            },
            background: {
                default: '#f5f5f5',
            },
        },
        shape: {
            borderRadius: 8,
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                    },
                },
            },
            MuiTextField: {
                defaultProps: {
                    variant: 'outlined',
                    fullWidth: true,
                },
            },
        },
    });

    return (
        <CacheProvider value={isRTL ? cacheRtl : cacheLtr}>
            <ThemeProvider theme={theme}>
                <div dir={isRTL ? 'rtl' : 'ltr'}>
                    {children}
                </div>
            </ThemeProvider>
        </CacheProvider>
    );
};

export default RTLWrapper;