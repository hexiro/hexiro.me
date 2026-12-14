import type { ReactNode } from "react";

import { cn } from "cn";

type HeadingTypes = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps {
    readonly as: HeadingTypes;
    readonly green?: boolean;
    readonly mono?: boolean;
    readonly black?: boolean;
    readonly className?: string;
    readonly children?: ReactNode;
}

type GeneralHeadingProps = Omit<HeadingProps, "as">;

function Heading({ as: Component, green, mono, black, className, children }: HeadingProps) {
    return (
        <Component
            className={cn(
                "font-sans font-extrabold text-off-white",
                green && "text-green",
                mono && "font-mono",
                black && "font-black",
                className
            )}
        >
            {children}
        </Component>
    );
}

export function H1({ className, ...rest }: GeneralHeadingProps) {
    rest.green ??= true;
    rest.black ??= true;
    return (
        <Heading
            as="h1"
            className={cn("text-5xl leading-extra-tight sm:text-6xl lg:text-7xl", className)}
            {...rest}
        />
    );
}

export function H2({ className, ...rest }: GeneralHeadingProps) {
    rest.green ??= true;
    return (
        <Heading
            as="h2"
            className={cn("text-lg leading-[1.75] sm:text-xl lg:text-2xl", className)}
            {...rest}
        />
    );
}

export function H3({ className, ...rest }: GeneralHeadingProps) {
    return <Heading as="h3" className={cn("text-lg lg:text-xl", className)} {...rest} />;
}

export function H4({ className, ...rest }: GeneralHeadingProps) {
    return <Heading as="h4" className={cn("text-[1.125rem] lg:text-base", className)} {...rest} />;
}
