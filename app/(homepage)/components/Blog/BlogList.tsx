"use client";

import { useRef, useState } from "react";
import BlogCard from "./BlogCard";

export default function BlogList() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    // Calculate initial click position relative to the container
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    // Multiplied by 2 for faster/smoother tracking momentum
    const walk = (x - startX) * 2; 
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  // Mock array simulating your 10 static cards
  const cards = Array.from({ length: 5 });

  return (
    <div
      ref={scrollRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      className={`
        flex items-center gap-6 overflow-x-auto no-scrollbar py-4 px-2 select-none
        ${isDown ? "cursor-grabbing" : "cursor-grab"}
      `}
    >
      {cards.map((_, index) => (
        <BlogCard
          key={index}
        />
      ))}
    </div>
  );
}