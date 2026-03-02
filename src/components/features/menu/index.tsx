'use client';
import React, { useState } from 'react';
import StaggeredMenu, { StaggeredMenuItem } from './StaggeredMenu';

interface MenuProps {
  onItemSelected?: (item: StaggeredMenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({ onItemSelected }) => {
  const menuItems: StaggeredMenuItem[] = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
    { label: 'Services', ariaLabel: 'View our services', link: '/services' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
  ];

  return (
    <StaggeredMenu
      position="left"
      items={menuItems}
      displaySocials={false}
      displayItemNumbering={true}
      menuButtonColor="#ffffff"
      openMenuButtonColor="#fff"
      changeMenuColorOnOpen={true}
      colors={['#8B6DFF', '#5DA9FF']}
      accentColor="#FF8A65"
      onItemClick={onItemSelected}
      closeOnClickAway={true}
    />
  );
};

export default Menu;
