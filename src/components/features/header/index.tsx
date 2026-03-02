'use client';
import React, { useState } from 'react';
import Shuffle from './Shuffle';

interface HeaderProps {
  title?: string;
  onTitleChange?: (title: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Hello World', onTitleChange }) => {
  return (
    <div className="flex justify-center items-center py-8">
      <Shuffle
        text={title}
        shuffleDirection="right"
        duration={0.35}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0.1}
        triggerOnce={true}
        respectReducedMotion={true}
        triggerOnHover={true}
        tag="h1"
        textAlign="center"
      />
    </div>
  );
};

export default Header;
