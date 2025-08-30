export const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 }
};

export const pageTransition = {
  duration: 0.36,
  ease: [0.22, 1, 0.36, 1]
};

export const cardHoverVariants = {
  initial: { scale: 1, rotateX: 0, rotateY: 0 },
  hover: { 
    scale: 1.03,
    transition: { 
      type: 'spring', 
      stiffness: 220, 
      damping: 20 
    }
  }
};

export const profileMenuVariants = {
  initial: { opacity: 0, y: -10, scale: 0.95 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.2, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    y: -10, 
    scale: 0.95,
    transition: { duration: 0.15, ease: 'easeIn' }
  }
};

export const chatMessageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' }
  }
};

export const fadeInVariants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
  }
};

export const slideUpVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' }
  }
};
