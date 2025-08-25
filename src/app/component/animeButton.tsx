"use client"

import { useEffect, useRef } from "react";
import { animate, AnimeInstance } from 'animejs';

const AnimeButton = () => {


  // Properly typed ref to store animation instance
  const animationRef = useRef<AnimeInstance | null>(null);

  const handlePlay = () => {
    // Cleanup previous animation if exists
    if (animationRef.current) {
      animationRef.current.pause();
    }

    // Create new animation with correct type
    animationRef.current = animate(".bg-red-500", {
      scale: [1, 1.5, 1],
      duration: 1000,
      loop: true,
      direction: 'alternate',
      easing: 'easeInOutSine'
    });
  };

  const handlePause = () => {
    // TypeScript knows animationRef.current is AnimeInstance | null
    animationRef.current?.pause();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      animationRef.current?.pause();
    };
  }, []);

  return (
    <div>
      <button onClick={handlePlay}>Play</button>
      <button onClick={handlePause}>Pause</button>
      <button className="bg-red-500 w-20 h-20">AnimeBuuton</button>
    </div>
  );
};

export default AnimeButton;