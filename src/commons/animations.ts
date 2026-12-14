import type { Variants, Transition } from "motion/react";

// transitions

export const PAGE_TRANSITION: Transition = {
    type: "spring",
    duration: 0.6,
    bounce: 0.15,
};

export const ICON_SWITCH_TRANSITION: Transition = {
    duration: 0.15,
};

export const ACTIVITY_ENTER_TRANSITION: Transition = {
    type: "spring",
    duration: 0.45,
    bounce: 0,
};

export const ACTIVITY_EXIT_TRANSITION: Transition = {
    duration: 0.2,
    ease: "easeOut",
};

// variants

export type NavigationDirection = "up" | "down" | null;

function directionalVariants(enter: Transition, exit: Transition = enter): Variants {
    return {
        hidden: (direction: NavigationDirection) => ({
            opacity: 0,
            y: direction === "up" ? -100 : 100,
        }),
        enter: {
            opacity: 1,
            y: 0,
            transition: enter,
        },
        exit: (direction: NavigationDirection) => ({
            opacity: 0,
            y: direction === "up" ? 100 : -100,
            transition: exit,
        }),
    };
}

export const PAGE_TRANSITION_VARIANTS = directionalVariants(PAGE_TRANSITION);

export const ACTIVITY_SWAP_VARIANTS = directionalVariants(
    ACTIVITY_ENTER_TRANSITION,
    ACTIVITY_EXIT_TRANSITION
);

export const ICON_SWITCH: Variants = {
    hidden: { opacity: 0 },
    enter: { opacity: 1 },
    exit: { opacity: 0 },
};
