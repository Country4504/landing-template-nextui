import {Text} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const principles = [
   {
      tag: '分区分域',
      title: '基于分区分域原则',
      desc: '根据业务重要性、数据敏感度进行安全域划分，针对不同区域实施差异化的安全策略，精准控制访问权限与流量走向。',
   },
   {
      tag: '云网端三位一体',
      title: '云网端协同防御',
      desc: '云端态势感知、网络边界防护、终端行为管控三层联动，构建立体化、纵深化的安全防御体系。',
   },
   {
      tag: '事前 · 事中 · 事后',
      title: '全生命周期防护',
      desc: '事前风险评估与加固，事中实时监测与响应，事后溯源分析与恢复，覆盖安全事件全流程。',
   },
];

const dimensions = [
   {label: '云', color: '#60a5fa'},
   {label: '网', color: '#3b82f6'},
   {label: '端', color: '#06b6d4'},
];

const phases = [
   {label: '事前', desc: '风险评估 · 等保咨询 · 体系规划'},
   {label: '事中', desc: '实时监测 · 攻击阻断 · 联动响应'},
   {label: '事后', desc: '溯源分析 · 应急恢复 · 复盘改进'},
];

export const Solutions = () => {
   return (
      <Box
         css={{
            px: '$6',
            py: '$14',
            backgroundColor: '#0a1426',
            backgroundImage:
               'radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.10) 0%, transparent 50%)',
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
                     color: '#06b6d4',
                     fontWeight: '$semibold',
                     letterSpacing: '0.2em',
                     fontSize: '$sm',
                  }}
               >
                  SECURITY SOLUTIONS
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  安全解决方案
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
                  基于分区分域原则，云网端三位一体，从事前、事中、事后构建完整的安全解决方案
               </Text>
            </Flex>

            {/* Three principle cards */}
            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '$6',
                  mb: '$16',
               }}
            >
               {principles.map((p) => (
                  <Box
                     key={p.tag}
                     css={{
                        padding: '$8',
                        backgroundColor: 'rgba(15,28,51,0.6)',
                        border: '1px solid #1e3a5f',
                        borderRadius: '$lg',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '$3',
                     }}
                  >
                     <Box
                        css={{
                           alignSelf: 'flex-start',
                           padding: '$2 $4',
                           borderRadius: '$sm',
                           background:
                              'linear-gradient(90deg, rgba(59,130,246,0.15), rgba(6,182,212,0.15))',
                           border: '1px solid #3b82f6',
                           color: '#60a5fa',
                           fontSize: '$xs',
                           fontWeight: '$semibold',
                        }}
                     >
                        {p.tag}
                     </Box>
                     <Text h4 css={{color: '#ffffff', fontWeight: '$semibold'}}>
                        {p.title}
                     </Text>
                     <Text
                        span
                        css={{
                           color: '#8aa1c1',
                           fontSize: '$sm',
                           lineHeight: '1.7',
                        }}
                     >
                        {p.desc}
                     </Text>
                  </Box>
               ))}
            </Box>

            {/* Cloud-Network-Endpoint diagram */}
            <Box
               css={{
                  padding: '$10',
                  backgroundColor: 'rgba(15,28,51,0.4)',
                  border: '1px solid #1e3a5f',
                  borderRadius: '$lg',
                  mb: '$10',
               }}
            >
               <Text
                  span
                  css={{
                     color: '#60a5fa',
                     fontSize: '$sm',
                     fontWeight: '$semibold',
                     letterSpacing: '0.15em',
                     display: 'block',
                     textAlign: 'center',
                     mb: '$8',
                  }}
               >
                  云 · 网 · 端 一体化防御
               </Text>
               <Flex
                  css={{
                     gap: '$4',
                     justifyContent: 'center',
                     alignItems: 'center',
                     flexWrap: 'wrap',
                  }}
               >
                  {dimensions.map((d, i) => (
                     <Flex key={d.label} css={{alignItems: 'center', gap: '$4'}}>
                        <Box
                           css={{
                              width: '120px',
                              height: '120px',
                              borderRadius: '50%',
                              background: `radial-gradient(circle at 30% 30%, ${d.color}, transparent 70%)`,
                              border: `2px solid ${d.color}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#ffffff',
                              fontSize: '2rem',
                              fontWeight: '$extrabold',
                              boxShadow: `0 0 24px ${d.color}40`,
                           }}
                        >
                           {d.label}
                        </Box>
                        {i < dimensions.length - 1 && (
                           <Box
                              css={{
                                 width: '40px',
                                 height: '2px',
                                 background:
                                    'linear-gradient(90deg, #60a5fa, #06b6d4)',
                              }}
                           />
                        )}
                     </Flex>
                  ))}
               </Flex>
            </Box>

            {/* Phase timeline */}
            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '$6',
               }}
            >
               {phases.map((p) => (
                  <Box
                     key={p.label}
                     css={{
                        padding: '$6',
                        backgroundColor: '#050b18',
                        border: '1px solid #1e3a5f',
                        borderLeft: '3px solid #3b82f6',
                        borderRadius: '$md',
                     }}
                  >
                     <Text
                        h3
                        css={{
                           color: '#60a5fa',
                           fontWeight: '$bold',
                           mb: '$2',
                        }}
                     >
                        {p.label}
                     </Text>
                     <Text
                        span
                        css={{
                           color: '#8aa1c1',
                           fontSize: '$sm',
                           lineHeight: '1.7',
                        }}
                     >
                        {p.desc}
                     </Text>
                  </Box>
               ))}
            </Box>
         </Box>
      </Box>
   );
};
