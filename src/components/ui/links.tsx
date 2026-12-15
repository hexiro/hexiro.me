import NextLink from "next/link";
import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";

import { cn } from "cn";

interface LinksProps extends ComponentProps<typeof NextLink> {
    readonly "aria-label": string;
}

export function Link(props: LinksProps) {
    return <NextLink scroll={false} {...props} />;
}

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    readonly href: string;
    readonly "aria-label": string;
    readonly isFocusable?: boolean;
    readonly isHoverable?: boolean;
    readonly className?: string;
    readonly children?: ReactNode;
}

export function ExternalLink({
    href,
    isFocusable,
    isHoverable,
    className,
    children,
    ...props
}: ExternalLinkProps) {
    return (
        <a
            className={cn(
                "z-10 outline-hidden",
                isFocusable &&
                    "rounded-xs ring-text/50 transition-[translate,box-shadow] focus-visible:ring-2",
                isHoverable && "transition-[translate,box-shadow] hover:-translate-y-0.5",
                className
            )}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        >
            {children}
        </a>
    );
}
