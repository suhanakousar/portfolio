import { motion } from 'framer-motion';
import { CursorPosition, CursorVariant } from '@/types';

interface CustomCursorProps {
  position: CursorPosition;
  variant: CursorVariant;
}

const CustomCursor: React.FC<CustomCursorProps> = ({ position, variant }) => {
  // Define the record type that maps each cursor variant to its style object
  const variants: Record<CursorVariant, any> = {
    default: {
      x: position.x,
      y: position.y,
      height: '24px',
      width: '24px',
      backgroundColor: 'hsl(var(--primary))'
    },
    button: {
      x: position.x,
      y: position.y,
      height: '32px',
      width: '32px',
      backgroundColor: 'hsl(var(--primary) / 0.7)',
      mixBlendMode: 'difference' as 'difference'
    },
    text: {
      x: position.x,
      y: position.y,
      height: '16px',
      width: '16px',
      backgroundColor: 'hsl(var(--primary))',
      mixBlendMode: 'normal' as 'normal'
    },
    link: {
      x: position.x,
      y: position.y,
      height: '24px',
      width: '24px',
      backgroundColor: 'transparent',
      border: '2px solid hsl(var(--primary))',
      mixBlendMode: 'difference' as 'difference'
    }
  };
  
  return (
    <motion.div
      className="custom-cursor fixed top-0 left-0 pointer-events-none rounded-full z-50 hidden md:block"
      style={{
        transform: `translate(-50%, -50%)`,
      }}
      initial={variants.default}
      animate={variants[variant]}
      transition={{
        type: 'spring',
        damping: 25,
        stiffness: 300,
        mass: 0.5
      }}
    />
  );
};

export default CustomCursor;
