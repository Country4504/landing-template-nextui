import {Button, Input, Text, Textarea} from '@nextui-org/react';
import React from 'react';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const contactInfo = [
   {
      label: '电话',
      value: '18665355986',
      href: 'tel:18665355986',
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
               d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinejoin="round"
            />
         </svg>
      ),
   },
   {
      label: '邮箱',
      value: 'ganqihui@phaeray.com',
      href: 'mailto:ganqihui@phaeray.com',
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
         </svg>
      ),
   },
   {
      label: '地址',
      value: '深圳市宝安区西乡华源科技创新园B座1区502',
      href: '#',
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
               d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
               stroke="currentColor"
               strokeWidth="1.8"
               strokeLinejoin="round"
            />
            <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
         </svg>
      ),
   },
   {
      label: '工作时间',
      value: '周一至周五 9:00 - 18:00',
      href: '#',
      icon: (
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
         </svg>
      ),
   },
];

export const Contact = () => {
   return (
      <Box
         id="contact"
         css={{
            px: '$6',
            py: '$14',
            backgroundColor: '#0a1426',
            backgroundImage:
               'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 60%)',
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
                  CONTACT US
               </Text>
               <Text h2 css={{color: '#ffffff', fontWeight: '$bold'}}>
                  联系我们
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
                  留下您的需求，资深信息安全专家将在 1 个工作日内与您联系
               </Text>
            </Flex>

            <Box
               css={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '$8',
                  '@md': {
                     gridTemplateColumns: '1.2fr 1fr',
                  },
               }}
            >
               {/* Form */}
               <Box
                  css={{
                     padding: '$10',
                     backgroundColor: '#050b18',
                     border: '1px solid #1e3a5f',
                     borderRadius: '$lg',
                  }}
               >
                  <Flex css={{flexDirection: 'column', gap: '$5'}}>
                     <Flex
                        css={{
                           gap: '$5',
                           flexDirection: 'column',
                           '@sm': {
                              flexDirection: 'row',
                           },
                        }}
                     >
                        <Input
                           label="姓名"
                           placeholder="请输入您的姓名"
                           bordered
                           fullWidth
                           css={{
                              '& .nextui-input-label': {color: '#8aa1c1'},
                           }}
                        />
                        <Input
                           label="公司"
                           placeholder="请输入公司名称"
                           bordered
                           fullWidth
                           css={{
                              '& .nextui-input-label': {color: '#8aa1c1'},
                           }}
                        />
                     </Flex>
                     <Flex
                        css={{
                           gap: '$5',
                           flexDirection: 'column',
                           '@sm': {
                              flexDirection: 'row',
                           },
                        }}
                     >
                        <Input
                           label="电话"
                           placeholder="请输入联系电话"
                           bordered
                           fullWidth
                           css={{
                              '& .nextui-input-label': {color: '#8aa1c1'},
                           }}
                        />
                        <Input
                           label="邮箱"
                           placeholder="请输入邮箱"
                           bordered
                           fullWidth
                           css={{
                              '& .nextui-input-label': {color: '#8aa1c1'},
                           }}
                        />
                     </Flex>
                     <Input
                        label="服务类型"
                        placeholder="请选择您感兴趣的服务"
                        bordered
                        fullWidth
                        css={{
                           '& .nextui-input-label': {color: '#8aa1c1'},
                        }}
                     />
                     <Textarea
                        label="需求描述"
                        placeholder="请简要描述您的安全需求或面临的挑战"
                        bordered
                        fullWidth
                        minRows={4}
                        css={{
                           '& .nextui-input-label': {color: '#8aa1c1'},
                        }}
                     />
                     <Button
                        auto
                        css={{
                           background:
                              'linear-gradient(90deg, #3b82f6 0%, #06b6d4 100%)',
                           color: '#ffffff',
                           fontWeight: '$semibold',
                           width: '100%',
                           mt: '$2',
                           '&:hover': {
                              opacity: '0.9',
                           },
                        }}
                     >
                        提交需求
                     </Button>
                  </Flex>
               </Box>

               {/* Contact info */}
               <Flex css={{flexDirection: 'column', gap: '$5'}}>
                  {contactInfo.map((c) => (
                     <Box
                        key={c.label}
                        css={{
                           'padding': '$6',
                           'backgroundColor': 'rgba(15,28,51,0.6)',
                           'border': '1px solid #1e3a5f',
                           'borderRadius': '$lg',
                           'display': 'flex',
                           'gap': '$4',
                           'alignItems': 'center',
                           'transition': 'all 0.2s ease',
                           '&:hover': {
                              borderColor: '#3b82f6',
                           },
                        }}
                     >
                        <Box
                           css={{
                              flexShrink: 0,
                              width: '44px',
                              height: '44px',
                              borderRadius: '$md',
                              backgroundColor: 'rgba(59,130,246,0.12)',
                              color: '#60a5fa',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                           }}
                        >
                           {c.icon}
                        </Box>
                        <Flex css={{flexDirection: 'column', gap: '$1'}}>
                           <Text
                              span
                              css={{
                                 color: '#8aa1c1',
                                 fontSize: '$xs',
                              }}
                           >
                              {c.label}
                           </Text>
                           <Text
                              span
                              css={{
                                 color: '#ffffff',
                                 fontWeight: '$semibold',
                                 fontSize: '$md',
                              }}
                           >
                              {c.value}
                           </Text>
                        </Flex>
                     </Box>
                  ))}

                  <Box
                     css={{
                        padding: '$6',
                        backgroundColor: 'rgba(59,130,246,0.06)',
                        border: '1px dashed #3b82f6',
                        borderRadius: '$lg',
                        color: '#8aa1c1',
                        fontSize: '$sm',
                        lineHeight: '1.7',
                     }}
                  >
                     <Text span css={{color: '#60a5fa', fontWeight: '$semibold'}}>
                        温馨提示
                     </Text>
                     <br />
                     请尽量描述您所在的行业、信息系统的规模与当前痛点，便于我们安排最合适的专家对接。
                  </Box>
               </Flex>
            </Box>
         </Box>
      </Box>
   );
};
