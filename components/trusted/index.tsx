import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const caseSlots = Array.from({length: 12}, (_, i) => ({
   id: i + 1,
   src: `/cases/case-${String(i + 1).padStart(2, '0')}.svg`,
   alt: `案例 Logo ${String(i + 1).padStart(2, '0')}`,
}));

export const Trusted = () => {
   return (
      <Box
         id="partners"
         css={{
            px: '$6',
            py: '$14',
            backgroundColor: '#050b18',
            borderTop: '1px solid #1e3a5f',
            '@md': {
               px: '$20',
               py: '$20',
            },
         }}
      >
         <Box css={{maxWidth: '1200px', margin: '0 auto'}}>
            <Flex
               css={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '$3',
                  textAlign: 'center',
                  mb: '$10',
                  '@md': {
                     mb: '$12',
                  },
               }}
            >
               <Text
                  span
                  css={{
                     color: '#60a5fa',
                     fontWeight: '$semibold',
                     letterSpacing: '0.2em',
                     fontSize: '$sm',
                  }}
               >
                  SUCCESS CASES
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  成功案例
               </Text>
               <Text
                  css={{
                     color: '#8aa1c1',
                     maxWidth: '640px',
                     fontSize: '$sm',
                     lineHeight: '1.7',
                     '@md': {
                        fontSize: '$md',
                     },
                  }}
                  span
               >
                  已为各行业头部客户提供信息安全建设与运营服务
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '$4',
                  '@sm': {
                     gridTemplateColumns: 'repeat(3, 1fr)',
                  },
                  '@md': {
                     gridTemplateColumns: 'repeat(4, 1fr)',
                     gap: '$5',
                  },
               }}
            >
               {caseSlots.map((slot) => (
                  <Flex
                     key={slot.id}
                     align="center"
                     justify="center"
                     css={{
                        'padding': '$5',
                        'backgroundColor': '#0a1426',
                        'border': '1px solid #1e3a5f',
                        'borderRadius': '$md',
                        'minHeight': '110px',
                        'transition': 'all 0.2s ease',
                        '@md': {
                           padding: '$6',
                           minHeight: '130px',
                        },
                        '&:hover': {
                           borderColor: '#3b82f6',
                           backgroundColor: '#0f1c33',
                           transform: 'translateY(-2px)',
                        },
                     }}
                  >
                     <img
                        src={slot.src}
                        alt={slot.alt}
                        style={{
                           maxWidth: '100%',
                           maxHeight: '80px',
                           objectFit: 'contain',
                        }}
                     />
                  </Flex>
               ))}
            </Box>
         </Box>
      </Box>
   );
};