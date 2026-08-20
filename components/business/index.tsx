import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const businesses = [
   {
      title: '信息安全解决方案',
      desc: '整体规划、分步建设，覆盖安全管理与技术体系',
   },
   {
      title: '信息安全咨询服务',
      desc: '等级保护、风险评估、管理体系咨询',
   },
   {
      title: '云安全解决方案',
      desc: '云上资产识别、配置审计、运行时防护',
   },
   {
      title: '数据安全解决方案',
      desc: '数据分类分级、加密脱敏、防泄漏',
   },
   {
      title: '应用安全解决方案',
      desc: '应用风险评估、加固、代码审计与上线保障',
   },
   {
      title: '网络安全解决方案',
      desc: '边界防护、流量监测、入侵检测与阻断',
   },
   {
      title: '终端安全解决方案',
      desc: '终端统一管控、行为审计与威胁防护',
   },
   {
      title: '运维安全解决方案',
      desc: '运维审计、特权账号管理与操作合规',
   },
   {
      title: '移动安全解决方案',
      desc: '移动应用安全、移动办公接入与数据保护',
   },
];

const BusinessIcon = ({idx}: {idx: number}) => {
   const color = idx % 3 === 0 ? '#60a5fa' : idx % 3 === 1 ? '#3b82f6' : '#06b6d4';
   return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
         <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" />
         <path
            d="M8 12l3 3 5-6"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
         />
      </svg>
   );
};

export const Business = () => {
   return (
      <Box
         id="business"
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
                  MAIN BUSINESS
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  主营业务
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
                  九大核心业务方向，覆盖企业信息安全建设的各个维度
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '$5',
               }}
            >
               {businesses.map((b, idx) => (
                  <Box
                     key={b.title}
                     css={{
                        'padding': '$6',
                        'backgroundColor': '#0a1426',
                        'border': '1px solid #1e3a5f',
                        'borderRadius': '$lg',
                        'display': 'flex',
                        'gap': '$4',
                        'alignItems': 'flex-start',
                        'cursor': 'pointer',
                        'transition': 'all 0.2s ease',
                        '&:hover': {
                           borderColor: '#3b82f6',
                           backgroundColor: '#0f1c33',
                           transform: 'translateY(-2px)',
                        },
                     }}
                  >
                     <Box
                        css={{
                           flexShrink: 0,
                           width: '40px',
                           height: '40px',
                           borderRadius: '$md',
                           backgroundColor: 'rgba(59,130,246,0.12)',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                        }}
                     >
                        <BusinessIcon idx={idx} />
                     </Box>
                     <Flex css={{flexDirection: 'column', gap: '$2'}}>
                        <Text
                           span
                           css={{
                              color: '#ffffff',
                              fontWeight: '$semibold',
                              fontSize: '$md',
                           }}
                        >
                           {b.title}
                        </Text>
                        <Text
                           span
                           css={{
                              color: '#8aa1c1',
                              fontSize: '$sm',
                              lineHeight: '1.6',
                           }}
                        >
                           {b.desc}
                        </Text>
                     </Flex>
                  </Box>
               ))}
            </Box>
         </Box>
      </Box>
   );
};
