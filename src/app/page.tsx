'use client';
import React, { useState } from 'react';
import Header from '@/components/features/header';
import Menu from '@/components/features/menu';
import SocialMedia from '@/components/features/socialmedia';
import SnowGlobe from '@/components/features/snowglobe';
import Squares from '@/components/screens/S1/Squares';
import '@/components/screens/S1/Squares.css';
import { StaggeredMenuItem } from '@/components/features/menu/StaggeredMenu';

export default function Home() {
  const [headerTitle, setHeaderTitle] = useState('Hello World');

  const handleMenuItemClick = (item: StaggeredMenuItem) => {
    setHeaderTitle(item.label);
  };

  return (
    <div className="w-full h-screen bg-neutral-background text-neutral-primary_text overflow-hidden">
      <Squares
        direction="diagonal"
        speed={0.5}
        borderColor="#450d72"
        hoverFillColor="#6c6b8e"
        squareSize={40}
      />

      <div className="relative z-10 w-full h-full flex flex-col">
        <Menu onItemSelected={handleMenuItemClick} />

        <div className="flex flex-col items-center justify-start pt-20 flex-1 overflow-auto">
          <div className="w-full flex justify-center mb-8">
            <Header title={headerTitle} />
          </div>

          <div className="w-full flex justify-end px-8 mb-12">
            <SocialMedia />
          </div>

          <div className="w-full flex justify-center flex-1 pb-8">
            <SnowGlobe />
          </div>
        </div>
      </div>
    </div>
  );
}
