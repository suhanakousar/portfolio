import { useState, useEffect } from 'react';
import { CursorPosition, CursorVariant } from '@/types';

export const useCursor = () => {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');
  const [cursorEnabled, setCursorEnabled] = useState(false);

  // Detect if device supports hover (non-touch)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover)');
    setCursorEnabled(mediaQuery.matches);
    
    const handleMediaChange = (e: MediaQueryListEvent) => {
      setCursorEnabled(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  // Handle mouse movement at the document level for smoother tracking
  useEffect(() => {
    if (!cursorEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [cursorEnabled]);

  // Set cursor variants for different element types
  useEffect(() => {
    if (!cursorEnabled) return;
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || 
          target.closest('a') || target.closest('button')) {
        setCursorVariant('button');
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || 
                target.closest('input') || target.closest('textarea')) {
        setCursorVariant('text');
      } else {
        setCursorVariant('default');
      }
    };
    
    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, [cursorEnabled]);

  // Dummy function for backward compatibility, but we no longer need it
  const updateCursorPosition = () => {
    // Now handled by the document level event listener
  };

  return {
    cursorPosition,
    cursorVariant,
    cursorEnabled,
    updateCursorPosition
  };
};
