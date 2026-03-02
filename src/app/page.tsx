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
    <div className="w-full h-screen bg-neutral-background text-neutral-primary_text overflow-hidden flex flex-col">
      <Squares
        direction="diagonal"
        speed={0.5}
        borderColor="#450d72"
        hoverFillColor="#6c6b8e"
        squareSize={40}
      />

      <div className="relative z-10 w-full h-full flex flex-col">
        <Menu onItemSelected={handleMenuItemClick} />

        <div className="pt-16 px-8 flex justify-center">
          <Header title={headerTitle} />
        </div>

        <div className="w-full flex justify-end px-8 mt-4">
          <SocialMedia />
        </div>

        <div className="flex-1 flex justify-center items-center">
          <SnowGlobe />
        </div>
      </div>
    </div>
  );
}
