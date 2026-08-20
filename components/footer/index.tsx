import {Divider, Text} from '@nextui-org/react';
import React from 'react';
import {AcmeLogo} from '../navbar/logo';
import {Box} from '../styles/box';
import {Flex} from '../styles/flex';

const linkGroups = [
   {
      title: '服务',
      links: [
         '网络安全',
         '数据安全',
         '应用安全',
         '终端安全',
         '容灾备份',
      ],
   },
   {
      title: '解决方案',
      links: [
         '云安全',
         '数据安全',
         '应用安全',
         '网络安全',
         '终端安全',
      ],
   },
   {
      title: '关于',
      links: ['关于我们', '合作伙伴', '成功案例', '加入我们'],
   },
];

export const Footer = () => {
   return (
      <Box
         as={'footer'}
         css={{
            'px': '$6',
            'py': '$14',
            'backgroundColor': '#050b18',
            'borderTop': '1px solid #1e3a5f',
            '& a': {
               color: '#8aa1c1',
               transition: 'color 0.2s ease',
            },
            '& a:hover': {
               color: '#60a5fa',
            },
            '@md': {
               px: '$20',
               py: '$20',
            },
         }}
      >
         <Box css={{maxWidth: '1200px', margin: '0 auto'}}>
            <Flex
               css={{
                  gap: '$10',
                  wrap: 'wrap',
                  justifyContent: 'space-between',
               }}
            >
               <Flex
                  css={{
                     flexDirection: 'column',
                     gap: '$4',
                     maxWidth: '360px',
                  }}
               >
                  <AcmeLogo />
                  <Text
                     span
                     css={{
                        color: '#ffffff',
                        fontWeight: '$semibold',
                        fontSize: '$md',
                     }}
                  >
                     深圳市辉锐信息科技有限公司
                  </Text>
                  <Text
                     span
                     css={{
                        color: '#8aa1c1',
                        fontSize: '$sm',
                        lineHeight: '1.7',
                     }}
                  >
                     长期致力于企业信息安全管理体系与技术架构建设，提供从咨询、方案、运营到人才培养的一站式服务。
                  </Text>
               </Flex>

               {linkGroups.map((g) => (
                  <Flex
                     key={g.title}
                     css={{
                        flexDirection: 'column',
                        gap: '$3',
                        minWidth: '140px',
                     }}
                  >
                     <Text
                        span
                        css={{
                           color: '#ffffff',
                           fontWeight: '$semibold',
                           fontSize: '$sm',
                           letterSpacing: '0.1em',
                        }}
                     >
                        {g.title}
                     </Text>
                     {g.links.map((l) => (
                        <a key={l} href="#" style={{fontSize: '0.875rem'}}>
                           {l}
                        </a>
                     ))}
                  </Flex>
               ))}

               <Flex
                  css={{
                     flexDirection: 'column',
                     gap: '$3',
                     minWidth: '200px',
                  }}
               >
                  <Text
                     span
                     css={{
                        color: '#ffffff',
                        fontWeight: '$semibold',
                        fontSize: '$sm',
                        letterSpacing: '0.1em',
                     }}
                  >
                     联系
                  </Text>
                  <Text
                     span
                     css={{
                        color: '#8aa1c1',
                        fontSize: '$sm',
                        lineHeight: '1.7',
                     }}
                  >
                     电话：18665355986
                     <br />
                     邮箱：ganqihui@phaeray.com
                     <br />
                     地址：深圳市宝安区西乡华源科技创新园B座1区502
                  </Text>
               </Flex>
            </Flex>

            <Divider css={{my: '$10', backgroundColor: '#1e3a5f'}} />

            <Flex
               css={{
                  gap: '$6',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
               }}
            >
               <Text
                  span
                  css={{color: '#8aa1c1', fontSize: '$xs'}}
               >
                  © {new Date().getFullYear()} 深圳市辉锐信息科技有限公司 版权所有
               </Text>
               <Flex css={{gap: '$6'}}>
                  <a href="#" style={{fontSize: '0.8125rem'}}>
                     服务条款
                  </a>
                  <a href="#" style={{fontSize: '0.8125rem'}}>
                     隐私政策
                  </a>
               </Flex>
            </Flex>
         </Box>
      </Box>
   );
};
