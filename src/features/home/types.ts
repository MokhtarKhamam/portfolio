export interface AnimationProps {
  containerVariants: {
    hidden: {
      opacity: number;
    };
    visible: {
      opacity: number;
      transition: {
        staggerChildren: number;
      };
    };
  };
  itemVariants: {
    hidden: {
      opacity: number;
    };
    visible: {
      opacity: number;
      y: number;
      transition: {
        duration: number;
      };
    };
  };
}