import {Button, Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const stats = [
   {label: '行业经验', value: '15+', unit: '年'},
   {label: '服务客户', value: '500+', unit: '家'},
   {label: '解决方案', value: '30+', unit: '套'},
   {label: '安全专家', value: '60+', unit: '人'},
];

export const Hero = () => {
   return (
      <Flex
         css={{
            'position': 'relative',
            'overflow': 'hidden',
            'minHeight': '560px',
            'px': '$6',
            'py': '$14',
            '@md': {
               py: '$20',
            },
            'flexDirection': 'column',
            'alignItems': 'center',
            'justifyContent': 'center',
            'background':
               'radial-gradient(ellipse at top, rgba(59,130,246,0.18) 0%, rgba(5,11,24,0) 60%), linear-gradient(180deg, #050b18 0%, #0a1426 100%)',
            '&::before': {
               content: '""',
               position: 'absolute',
               inset: '0',
               backgroundImage:
                  'linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)',
               backgroundSize: '48px 48px',
               maskImage:
                  'radial-gradient(ellipse at center, black 30%, transparent 75%)',
               pointerEvents: 'none',
            },
         }}
      >
         <Box
            css={{
               position: 'relative',
               maxWidth: '960px',
               textAlign: 'center',
               gap: '$5',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               '@md': {
                  gap: '$6',
               },
            }}
         >
            <Text
               css={{
                  color: '#60a5fa',
                  fontWeight: '$semibold',
                  letterSpacing: '0.2em',
                  fontSize: '$xs',
                  textAlign: 'center',
                  '@md': {
                     fontSize: '$sm',
                  },
               }}
               span
            >
               信息安全整体解决方案与服务
            </Text>

            <Text
               h1
               css={{
                  fontSize: 'clamp(1.875rem, 7vw, 3.5rem)',
                  fontWeight: '$extrabold',
                  lineHeight: '1.2',
                  color: '#ffffff',
                  maxWidth: '880px',
               }}
            >
               为企业构建
               <Text
                  span
                  css={{
                     display: 'inline',
                     fontSize: 'inherit',
                     fontWeight: 'inherit',
                     background:
                        'linear-gradient(90deg, #60a5fa 0%, #06b6d4 100%)',
                     WebkitBackgroundClip: 'text',
                     WebkitTextFillColor: 'transparent',
                  }}
               >
                  {' '}
                  云网端三位一体{' '}
               </Text>
               <br />
               安全防御体系
            </Text>

            <Text
               css={{
                  color: '#8aa1c1',
                  fontSize: '$sm',
                  maxWidth: '720px',
                  lineHeight: '1.7',
                  '@md': {
                     fontSize: '$lg',
                  },
               }}
               span
            >
               长期致力于企业信息安全管理体系与技术架构建设。
               
            </Text>
            <Text
               css={{
                  color: '#8aa1c1',
                  fontSize: '$sm',
                  maxWidth: '720px',
                  lineHeight: '1.7',
                  '@md': {
                     fontSize: '$lg',
                  },
               }}
               span
            >
               资深信息安全专家团队，提供从咨询、方案、运营到人才培养的一站式服务。
            </Text>
            <Flex
               css={{
                  gap: '$4',
                  pt: '$3',
                  wrap: 'wrap',
                  justifyContent: 'center',
                  width: '100%',
                  '@md': {
                     gap: '$5',
                     pt: '$4',
                  },
               }}
            >
               <Button
                  auto
                  css={{
                     background: 'linear-gradient(90deg, #3b82f6 0%, #06b6d4 100%)',
                     color: '#ffffff',
                     fontWeight: '$semibold',
                     px: '$8',
                     width: '100%',
                     '@sm': {
                        width: 'auto',
                        px: '$10',
                     },
                     '&:hover': {
                        opacity: '0.9',
                     },
                  }}
                  href="#contact"
               >
                  联系我们
               </Button>
               <Button
                  auto
                  bordered
                  css={{
                     borderColor: '#1e3a5f',
                     color: '#60a5fa',
                     px: '$8',
                     width: '100%',
                     '@sm': {
                        width: 'auto',
                        px: '$10',
                     },
                     '&:hover': {
                        backgroundColor: 'rgba(59,130,246,0.08)',
                     },
                  }}
                  href="#services"
               >
                  了解服务
               </Button>
            </Flex>
         </Box>

         <Flex
            css={{
               'position': 'relative',
               'mt': '$12',
               'pt': '$8',
               'gap': '$6',
               'width': '100%',
               'maxWidth': '960px',
               'justifyContent': 'space-around',
               'flexWrap': 'wrap',
               'borderTop': '1px solid #1e3a5f',
               '@sm': {
                  gap: '$10',
                  pt: '$10',
                  mt: '$16',
               },
            }}
         >
            {stats.map((s) => (
               <Box
                  key={s.label}
                  css={{
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     gap: '$1',
                     flexBasis: '40%',
                     '@sm': {
                        flexBasis: 'auto',
                     },
                  }}
               >
                  <Flex
                     css={{
                        alignItems: 'baseline',
                        gap: '$1',
                     }}
                  >
                     <Text
                        css={{
                           fontSize: '1.75rem',
                           fontWeight: '$extrabold',
                           color: '#60a5fa',
                           '@sm': {
                              fontSize: '2.25rem',
                           },
                        }}
                        span
                     >
                        {s.value}
                     </Text>
                     <Text
                        css={{color: '#8aa1c1', fontSize: '$xs', '@sm': {fontSize: '$sm'}}}
                        span
                     >
                        {s.unit}
                     </Text>
                  </Flex>
                  <Text
                     css={{color: '#8aa1c1', fontSize: '$xs', '@sm': {fontSize: '$sm'}}}
                     span
                  >
                     {s.label}
                  </Text>
               </Box>
            ))}
         </Flex>
      </Flex>
   );
};
