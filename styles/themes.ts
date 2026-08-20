import {createTheme} from '@nextui-org/react';

export const lightTheme = createTheme({
   type: 'light',
   theme: {
      colors: {
         primary: '#1677ff',
         secondary: '#3b82f6',
         background: '#0a1426',
         text: '#ffffff',
      },
   },
});

export const darkTheme = createTheme({
   type: 'dark',
   theme: {
      colors: {
         primary: '#3b82f6',
         primaryLight: '#60a5fa',
         primaryDark: '#1e40af',
         secondary: '#06b6d4',
         secondaryLight: '#67e8f9',
         background: '#050b18',
         backgroundAlt: '#0a1426',
         backgroundElevated: '#0f1c33',
         border: '#1e3a5f',
         text: '#e6edf7',
         textMuted: '#8aa1c1',
         accents7: '#1e3a5f',
         accents8: '#8aa1c1',
         link: '#60a5fa',
      },
   },
});
