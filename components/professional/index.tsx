import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const highlights = [
   {
      label: '管理体系',
      value: '信息安全管理体系',
   },
   {
      label: '技术架构',
      value: '技术架构建设',
   },
   {
      label: '业务理解',
      value: '熟悉企业管理流程',
   },
   {
      label: '价值定位',
      value: '业务与安全平衡',
   },
];

export const Professional = () => {
   return (
      <Box
         css={{
            px: '$6',
            py: '$14',
            backgroundColor: '#050b18',
            '@md': {
               px: '$20',
               py: '$24',
            },
         }}
      >
         <Box
            css={{
               maxWidth: '1200px',
               margin: '0 auto',
               display: 'grid',
               gridTemplateColumns: '1fr',
               gap: '$12',
               alignItems: 'center',
               '@md': {
                  gridTemplateColumns: '1fr 1fr',
                  gap: '$20',
               },
            }}
         >
            <Flex
               css={{
                  flexDirection: 'column',
                  gap: '$5',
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
                  WHY CHOOSE US
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  专业
               </Text>
               <Text
                  span
                  css={{
                     color: '#8aa1c1',
                     fontSize: '$md',
                     lineHeight: '1.8',
                  }}
               >
                  长期致力于企业信息安全管理体系和技术架构建设，熟悉企业业务管理流程，能够精准把握业务和安全的平衡点，解决企业在信息安全建设过程中面临的痛点问题。
               </Text>
               <Flex
                  css={{
                     gap: '$3',
                     mt: '$3',
                     flexWrap: 'wrap',
                  }}
               >
                  {highlights.map((h) => (
                     <Box
                        key={h.label}
                        css={{
                           padding: '$3 $5',
                           backgroundColor: 'rgba(59,130,246,0.08)',
                           border: '1px solid #1e3a5f',
                           borderRadius: '$md',
                           display: 'flex',
                           flexDirection: 'column',
                           gap: '$1',
                        }}
                     >
                        <Text
                           span
                           css={{
                              color: '#8aa1c1',
                              fontSize: '$xs',
                           }}
                        >
                           {h.label}
                        </Text>
                        <Text
                           span
                           css={{
                              color: '#ffffff',
                              fontWeight: '$semibold',
                              fontSize: '$sm',
                           }}
                        >
                           {h.value}
                        </Text>
                     </Box>
                  ))}
               </Flex>
            </Flex>

            {/* Visual */}
            <Box
               css={{
                  position: 'relative',
                  padding: '$10',
                  backgroundColor: '#0a1426',
                  border: '1px solid #1e3a5f',
                  borderRadius: '$lg',
                  overflow: 'hidden',
                  minHeight: '360px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '&::before': {
                     content: '""',
                     position: 'absolute',
                     inset: '0',
                     background:
                        'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.15), transparent 70%)',
                  },
               }}
            >
               <Flex
                  css={{
                     position: 'relative',
                     flexDirection: 'column',
                     alignItems: 'center',
                     gap: '$6',
                     width: '100%',
                  }}
               >
                  <Box
                     css={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '$6',
                        width: '100%',
                        justifyContent: 'space-between',
                        '@sm': {
                           gap: '$10',
                        },
                     }}
                  >
                     <BalanceNode
                        label="业务"
                        color="#06b6d4"
                        bgColor="rgba(6,182,212,0.15)"
                     />
                     <Box
                        css={{
                           flex: 1,
                           height: '2px',
                           background:
                              'linear-gradient(90deg, #06b6d4, #60a5fa, #3b82f6)',
                           position: 'relative',
                           '&::after': {
                              content: '""',
                              position: 'absolute',
                              top: '-4px',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: '10px',
                              height: '10px',
                              backgroundColor: '#60a5fa',
                              borderRadius: '50%',
                              boxShadow: '0 0 12px #60a5fa',
                           },
                        }}
                     />
                     <BalanceNode
                        label="安全"
                        color="#3b82f6"
                        bgColor="rgba(59,130,246,0.15)"
                     />
                  </Box>

                  <Text
                     span
                     css={{
                        color: '#60a5fa',
                        fontSize: '$sm',
                        fontWeight: '$semibold',
                        letterSpacing: '0.15em',
                     }}
                  >
                     精准把握平衡点
                  </Text>

                  <Flex
                     css={{
                        gap: '$3',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                     }}
                  >
                     {['痛点诊断', '方案落地', '持续运营'].map((t) => (
                        <Box
                           key={t}
                           css={{
                              padding: '$2 $4',
                              borderRadius: '$pill',
                              backgroundColor: 'rgba(96,165,250,0.1)',
                              border: '1px solid #1e3a5f',
                              color: '#e6edf7',
                              fontSize: '$sm',
                           }}
                        >
                           {t}
                        </Box>
                     ))}
                  </Flex>
               </Flex>
            </Box>
         </Box>
      </Box>
   );
};

const BalanceNode = ({
   label,
   color,
   bgColor,
}: {
   label: string;
   color: string;
   bgColor: string;
}) => (
   <Flex
      css={{
         flexDirection: 'column',
         alignItems: 'center',
         gap: '$2',
      }}
   >
      <Box
         css={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: bgColor,
            border: `2px solid ${color}`,
            color: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '$lg',
            fontWeight: '$bold',
            boxShadow: `0 0 16px ${color}40`,
         }}
      >
         {label}
      </Box>
   </Flex>
);
