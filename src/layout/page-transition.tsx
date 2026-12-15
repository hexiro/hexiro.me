import { useRouter } from "next/router";
import type { ReactNode } from "react";

import { PAGE_TRANSITION_VARIANTS } from "@/commons/animations";

import useNavigationDirection from "@/hooks/useNavigationDirection";
import useSelectedRouteIndex from "@/hooks/useSelectedRouteIndex";

import { AnimatePresence, motion } from "motion/react";

interface PageTransitionProps {
    readonly children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
    const router = useRouter();
    const selectedIndex = useSelectedRouteIndex();
    const navigationDirection = useNavigationDirection(selectedIndex);

    return (
        <AnimatePresence
            mode="wait"
            custom={navigationDirection}
            initial={false}
            onExitComplete={() =>
                window.scroll({
                    top: 0,
                    left: 0,
                    behavior: "instant",
                })
            }
        >
            <motion.div
                key={router.pathname}
                initial="hidden"
                animate="enter"
                exit="exit"
                custom={navigationDirection}
                variants={PAGE_TRANSITION_VARIANTS}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}
