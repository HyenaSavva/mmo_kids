import type { FC, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation } from "react-router";

import type { ComponentProps } from "react";

interface PageTransitionProps extends ComponentProps<typeof motion.div> {
  children?: ReactNode;
}

export const PageTransition: FC<PageTransitionProps> = ({
  children,
  ...props
}) => {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          {...props}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};
