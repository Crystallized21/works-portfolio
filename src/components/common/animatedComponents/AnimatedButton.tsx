"use client"

import React, { forwardRef, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  gridSize?: number;
  pixelSize?: number;
  gap?: number;
  lightColor?: string;
  darkColor?: string;
}

gsap.registerPlugin(useGSAP);

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  (
    {
      children,
      gridSize = 28,
      pixelSize = 4,
      gap = 2,
      lightColor = '#a3a3a3',
      darkColor = '#525252',
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLButtonElement>(null);
    const buttonRef = ref || internalRef;
    const gridRef = useRef<HTMLDivElement>(null);
    const squaresRef = useRef<{ element: HTMLDivElement; weight: number }[]>([]);
    const animationRef = useRef<gsap.core.Timeline | null>(null);
    const [isDark, setIsDark] = useState(false);

    useGSAP(() => {
      const checkDarkMode = () => {
        setIsDark(document.documentElement.classList.contains('dark'));
      };

      checkDarkMode();

      const observer = new MutationObserver(checkDarkMode);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });

      return () => observer.disconnect();
    }, []);

    useGSAP(() => {
      const color = isDark ? darkColor : lightColor;
      squaresRef.current.forEach(( { element } ) => {
        element.style.backgroundColor = color;
      });
    }, [isDark, lightColor, darkColor]);

    useGSAP(() => {
      if (!gridRef.current) return;

      gridRef.current.innerHTML = '';
      squaresRef.current = [];

      const color = isDark ? darkColor : lightColor;

      for (let i = 0; i < gridSize * gridSize; i++) {
        const col = i % gridSize;
        const row = Math.floor(i / gridSize);

        const normalizedCol = 1 - col / (gridSize - 1);
        const normalizedRow = 1 - row / (gridSize - 1);
        const weight = normalizedCol * normalizedRow;

        const square = document.createElement('div');
        square.className = 'absolute pointer-events-none';
        square.style.width = `${pixelSize}px`;
        square.style.height = `${pixelSize}px`;
        square.style.right = `${col * (pixelSize + gap)}px`;
        square.style.top = `${row * (pixelSize + gap)}px`;
        square.style.opacity = '0';
        square.style.backgroundColor = color;
        gridRef.current.appendChild(square);
        squaresRef.current.push({ element: square, weight });
      }

      return () => {
        animationRef.current?.kill();
      };
    }, [gridSize, pixelSize, gap, isDark, lightColor, darkColor]);

    const handleMouseEnter = () => {
      animationRef.current?.kill();

      const tl = gsap.timeline({ repeat: -1 });

      squaresRef.current.forEach(( { element, weight } ) => {
        if (weight < 0.1) return;

        tl.to(element, {
          opacity: () => Math.random() * 0.5 * weight + 0.05 * weight,
          duration: () => Math.random() * 0.3 + 0.1,
          ease: 'power1.inOut',
        }, 0);
      });

      const activeSquares = squaresRef.current
        .filter(( { weight } ) => weight >= 0.1)
        .map(( { element } ) => element);

      tl.to(activeSquares, {
        opacity: ( i ) => {
          const { weight } = squaresRef.current.find(s => s.element === activeSquares[i])!;
          return Math.random() * 0.5 * weight + 0.05 * weight;
        },
        duration: () => Math.random() * 0.3 + 0.1,
        stagger: {
          each: 0.05,
          from: 'random',
          repeat: -1,
          yoyo: true,
        },
        ease: 'power1.inOut',
      }, 0);

      animationRef.current = tl;
    };

    const handleMouseLeave = () => {
      animationRef.current?.kill();

      const elements = squaresRef.current.map(( { element } ) => element);
      gsap.to(elements, {
        opacity: 0,
        duration: 0.3,
        stagger: {
          from: 'random',
          amount: 0.2,
        },
        ease: 'power2.out',
      });
    };

    return (
      <button
        ref={buttonRef as React.RefObject<HTMLButtonElement>}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden px-6 py-3 text-foreground font-medium cursor-pointer border-none"
        {...props}
      >
        <div ref={gridRef} className="absolute inset-0 pointer-events-none"/>
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

AnimatedButton.displayName = "AnimatedButton";