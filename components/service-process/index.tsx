import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const steps = [
   {
      num: '01',
      title: '信息安全咨询',
      desc: '梳理业务与安全现状，输出风险评估与等保合规建议',
      bullets: ['风险评估', '等保咨询', '体系规划'],
   },
   {
      num: '02',
      title: '安全解决方案',
      desc: '针对性设计技术与管理方案，覆盖云网端各层面',
      bullets: ['方案设计', '产品选型', '架构落地'],
   },
   {
      num: '03',
      title: '安全运营',
      desc: '持续监测、响应与优化，保障安全体系长期有效',
      bullets: ['实时监测', '事件响应', '运营优化'],
   },
   {
      num: '04',
      title: '安全人才培养',
      desc: '为企业团队提供安全能力培训与认证支持',
      bullets: ['专业培训', '技能认证', '体系搭建'],
   },
];

export const ServiceProcess = () => {
   return (
      <Box
         css={{
            px: '$6',
            py: '$14',
            backgroundColor: '#0a1426',
            backgroundImage:
               'radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.10) 0%, transparent 50%)',
            '@md': {
               px: '$20',
               py: '$24',
            },
         }}
      >
         <Box css={{maxWidth: '1200px', margin: '0 auto'}}>
            <Flex
               css={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '$4',
                  textAlign: 'center',
                  mb: '$16',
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
                  ONE-STOP SERVICE
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  一站式服务
               </Text>
               <Text
                  css={{
                     color: '#8aa1c1',
                     maxWidth: '720px',
                     fontSize: '$md',
                     lineHeight: '1.7',
                  }}
                  span
               >
                  资深信息安全专家服务团队，提供从咨询、方案、运营到人才培养的一站式服务
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '$5',
                  position: 'relative',
               }}
            >
               {steps.map((step, idx) => (
                  <Box
                     key={step.num}
                     css={{
                        'position': 'relative',
                        'padding': '$8',
                        'backgroundColor': '#050b18',
                        'border': '1px solid #1e3a5f',
                        'borderRadius': '$lg',
                        'display': 'flex',
                        'flexDirection': 'column',
                        'gap': '$3',
                        'transition': 'all 0.2s ease',
                        '&:hover': {
                           borderColor: '#3b82f6',
                           transform: 'translateY(-2px)',
                        },
                     }}
                  >
                     <Flex
                        css={{
                           alignItems: 'center',
                           justifyContent: 'space-between',
                        }}
                     >
                        <Text
                           span
                           css={{
                              fontSize: '2rem',
                              fontWeight: '$extrabold',
                              background:
                                 'linear-gradient(135deg, #60a5fa 0%, #06b6d4 100%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                           }}
                        >
                           {step.num}
                        </Text>
                        <Box
                           css={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(59,130,246,0.15)',
                              color: '#60a5fa',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                           }}
                        >
                           {idx === 0 && (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                 <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                                 <path d="M21 21l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                              </svg>
                           )}
                           {idx === 1 && (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                 <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                                 <path d="M3 10h18M9 4v4M15 4v4" stroke="currentColor" strokeWidth="2" />
                              </svg>
                           )}
                           {idx === 2 && (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                 <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                              </svg>
                           )}
                           {idx === 3 && (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                 <path d="M12 14l9-5-9-5-9 5 9 5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                 <path d="M12 14l6.16-3.42a12 12 0 01.34 6.84A12 12 0 0112 21a12 12 0 01-6.5-3.58 12 12 0 01.34-6.84L12 14z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                              </svg>
                           )}
                        </Box>
                     </Flex>

                     <Text h4 css={{color: '#ffffff', fontWeight: '$semibold'}}>
                        {step.title}
                     </Text>

                     <Text
                        span
                        css={{
                           color: '#8aa1c1',
                           fontSize: '$sm',
                           lineHeight: '1.6',
                        }}
                     >
                        {step.desc}
                     </Text>

                     <Flex css={{gap: '$2', flexWrap: 'wrap', mt: '$2'}}>
                        {step.bullets.map((b) => (
                           <Box
                              key={b}
                              css={{
                                 padding: '$1 $3',
                                 borderRadius: '$pill',
                                 backgroundColor: 'rgba(96,165,250,0.1)',
                                 color: '#60a5fa',
                                 fontSize: '$xs',
                                 border: '1px solid #1e3a5f',
                              }}
                           >
                              {b}
                           </Box>
                        ))}
                     </Flex>
                  </Box>
               ))}
            </Box>
         </Box>
      </Box>
   );
};
