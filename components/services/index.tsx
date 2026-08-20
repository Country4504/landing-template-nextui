import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const services = [
   {
      title: '网络安全',
      desc: '网络边界防护、入侵检测、流量监测，构建可信网络环境',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
               d="M12 2L4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinejoin="round"
            />
            <path
               d="M9 12l2 2 4-4"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinecap="round"
               strokeLinejoin="round"
            />
         </svg>
      ),
   },
   {
      title: '数据安全',
      desc: '数据分类分级、数据加密、数据脱敏与防泄漏，全面守护核心资产',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.8" />
            <path
               d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"
               stroke="currentColor"
               strokeWidth="1.8"
            />
         </svg>
      ),
   },
   {
      title: '应用安全',
      desc: '应用系统安全检测、代码审计、加固与上线风险评估',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 21h8M12 18v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7 9l3 3-3 3M12 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
         </svg>
      ),
   },
   {
      title: '终端安全',
      desc: '终端管控、病毒防护、行为审计，统一管理终端风险',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="14" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M7 19h6M10 15v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M14 8h4M14 12h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
         </svg>
      ),
   },
   {
      title: '容灾备份',
      desc: '两地三中心、备份恢复、应急演练，保障业务连续性',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
               d="M21 12a9 9 0 11-3-6.7L21 8M21 3v5h-5"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinecap="round"
               strokeLinejoin="round"
            />
         </svg>
      ),
   },
   {
      title: '整体解决方案',
      desc: '基于分区分域、云网端三位一体的端到端安全体系',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
         </svg>
      ),
   },
   {
      title: '信息安全咨询',
      desc: '等级保护咨询、信息安全管理体系建设、安全风险评估',
      icon: (
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
               d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-3.85-.92L3 21l1.92-5.15A8.38 8.38 0 013 11.5 8.5 8.5 0 0111.5 3a8.38 8.38 0 019 8.5z"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinejoin="round"
            />
         </svg>
      ),
   },
];

export const Services = () => {
   return (
      <Box
         id="services"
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
                  OUR SERVICES
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  我们的服务
               </Text>
               <Text
                  css={{
                     color: '#8aa1c1',
                     maxWidth: '640px',
                     fontSize: '$md',
                     lineHeight: '1.7',
                  }}
                  span
               >
                  覆盖企业信息安全全场景，提供从基础防护到整体解决方案的完整能力
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '$6',
               }}
            >
               {services.map((s) => (
                  <Box
                     key={s.title}
                     css={{
                        'padding': '$8',
                        'backgroundColor': '#0a1426',
                        'border': '1px solid #1e3a5f',
                        'borderRadius': '$lg',
                        'display': 'flex',
                        'flexDirection': 'column',
                        'gap': '$4',
                        'transition': 'all 0.2s ease',
                        '&:hover': {
                           borderColor: '#3b82f6',
                           transform: 'translateY(-2px)',
                           boxShadow: '0 8px 24px rgba(59,130,246,0.15)',
                        },
                     }}
                  >
                     <Box
                        css={{
                           width: '52px',
                           height: '52px',
                           borderRadius: '$md',
                           backgroundColor: 'rgba(59,130,246,0.12)',
                           color: '#60a5fa',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                        }}
                     >
                        {s.icon}
                     </Box>
                     <Text h4 css={{color: '#ffffff', fontWeight: '$semibold'}}>
                        {s.title}
                     </Text>
                     <Text
                        span
                        css={{
                           color: '#8aa1c1',
                           fontSize: '$sm',
                           lineHeight: '1.6',
                        }}
                     >
                        {s.desc}
                     </Text>
                  </Box>
               ))}
            </Box>
         </Box>
      </Box>
   );
};
