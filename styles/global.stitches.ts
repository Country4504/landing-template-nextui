import {globalCss} from '@nextui-org/react';

export const globalStyles = globalCss({
   body: {
      fontFamily: 'Inter, sans-serif',
      backgroundColor: '#050b18',
      color: '#e6edf7',
   },
   '*::selection': {
      backgroundColor: '#3b82f6',
      color: '#ffffff',
   },
});
