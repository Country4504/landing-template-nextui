import {Link, Navbar, Text} from '@nextui-org/react';
import React from 'react';
import {AcmeLogo} from './logo';

const navItems = [
   {label: '首页', href: '#home'},
   {label: '信息安全咨询服务', href: '#consulting'},
   {label: '解决方案', href: '#solutions'},
   {label: '边界卫士', href: '#border-guardian'},
   {label: '成功案例', href: '#cases'},
   {label: '合作伙伴', href: '#partners'},
   {label: '关于我们', href: '#about'},
];

export const Nav = () => {
   return (
      <Navbar
         isBordered
         css={{
            'overflow': 'hidden',
            '& .nextui-navbar-container': {
               background: '$background',
               borderBottom: 'none',
            },
         }}
      >
         <Navbar.Brand>
            <Navbar.Toggle aria-label="toggle navigation" showIn="xs" />
            <AcmeLogo />
            <Navbar.Content
               hideIn="sm"
               css={{
                  pl: '6rem',
               }}
            >
               {navItems.map((item) => (
                  <Navbar.Link
                     key={item.href}
                     href={item.href}
                     css={{
                        mx: '$12',
                     }}
                  >
                     {item.label}
                  </Navbar.Link>
               ))}
            </Navbar.Content>
         </Navbar.Brand>

         <Navbar.Collapse>
            {navItems.map((item) => (
               <Navbar.CollapseItem key={item.href}>
                  <Link
                     color="inherit"
                     css={{
                        minWidth: '100%',
                     }}
                     href={item.href}
                  >
                     {item.label}
                  </Link>
               </Navbar.CollapseItem>
            ))}
         </Navbar.Collapse>
      </Navbar>
   );
};
