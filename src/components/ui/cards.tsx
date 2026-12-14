import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "cn";

interface CardProps<T extends ElementType> {
    readonly as?: T;
    readonly isHoverable?: boolean | "scale" | "translate-y";
    readonly isFocusable?: boolean;
    readonly className?: string;
    readonly children?: ReactNode;
}

export function Card<T extends ElementType = "div">({
    as,
    isHoverable,
    isFocusable,
    className: extraClassName,
    children,
    ...props
}: CardProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof CardProps<T>>) {
    const Component = as ?? "div";

    return (
        <Component
            {...props}
            className={cn(
                "group relative inline-block rounded-md border-2 border-white/10 bg-background-secondary px-8 py-6 shadow-lg outline-hidden",
                (isHoverable || isFocusable) &&
                    "transform-gpu transition-[translate,scale,box-shadow] duration-fast",
                (isHoverable === true || isHoverable === "translate-y") && "hover:-translate-y-1",
                (isHoverable === true || isHoverable === "scale") &&
                    "hover:scale-102 active:scale-98",
                isFocusable &&
                    "ring-text/25 focus-visible:-translate-y-1 focus-visible:scale-102 focus-visible:ring-3 active:scale-98 has-focus-visible:-translate-y-1 has-focus-visible:scale-102 has-focus-visible:ring-3",
                extraClassName
            )}
        >
            {children}
        </Component>
    );
}
