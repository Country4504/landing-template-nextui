import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const partners = [
   '奇安信',
   '深信服',
   '启明星辰',
   '绿盟科技',
   '天融信',
   '安恒信息',
   '华为云',
   '阿里云',
   '腾讯云',
   'AWS',
   'Azure',
   'IBM',
];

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
                  OUR PARTNERS
               </Text>
               <Text h3 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  合作伙伴
               </Text>
               <Text
                  css={{
                     color: '#8aa1c1',
                     maxWidth: '640px',
                     fontSize: '$sm',
                  }}
                  span
               >
                  与国内外主流安全厂商、云服务商保持深度合作
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))',
                  gap: '$3',
                  '@sm': {
                     gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  },
               }}
            >
               {partners.map((p) => (
                  <Flex
                     key={p}
                     align="center"
                     justify="center"
                     css={{
                        'padding': '$5 $3',
                        'backgroundColor': '#0a1426',
                        'border': '1px solid #1e3a5f',
                        'borderRadius': '$md',
                        'minHeight': '64px',
                        'transition': 'all 0.2s ease',
                        '@sm': {
                           padding: '$6 $4',
                           minHeight: '80px',
                        },
                        '&:hover': {
                           borderColor: '#3b82f6',
                           backgroundColor: '#0f1c33',
                        },
                     }}
                  >
                     <Text
                        span
                        css={{
                           color: '#e6edf7',
                           fontWeight: '$semibold',
                           fontSize: '$md',
                           letterSpacing: '0.05em',
                           textAlign: 'center',
                        }}
                     >
                        {p}
                     </Text>
                  </Flex>
               ))}
            </Box>

            <Text
               span
               css={{
                  display: 'block',
                  textAlign: 'center',
                  color: '#8aa1c1',
                  fontSize: '$xs',
                  mt: '$6',
               }}
            >
               * 部分合作伙伴展示，排名不分先后
            </Text>
         </Box>
      </Box>
   );
};
