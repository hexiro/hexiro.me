import type { MouseEventHandler, PropsWithChildren } from "react";

import { NAV_PATHS } from "@/commons/config";

import type { IconType } from "@/components/ui/icons";
import { ArrowUpIcon, ArrowDownIcon } from "@/components/ui/icons";
import { Link } from "@/components/ui/links";

import useSelectedRouteIndex from "@/hooks/useSelectedRouteIndex";

import { cn } from "cn";

export function PagePrevNavigation() {
    const selectedIndex = useSelectedRouteIndex();
    const prevRoute = NAV_PATHS[selectedIndex - 1];

    return (
        <PageEndNavigation
            href={prevRoute}
            aria-label="go to the previous page"
            icon={ArrowUpIcon}
            className="mt-2 mb-8"
            iconClassName="group-hover:-translate-y-[5px] group-focus-visible:-translate-y-[5px]"
        >
            Prev
        </PageEndNavigation>
    );
}

export function PageNextNavigation() {
    const selectedIndex = useSelectedRouteIndex();
    const nextRoute = NAV_PATHS[selectedIndex + 1];

    return (
        <PageEndNavigation
            href={nextRoute}
            aria-label="go to the next page"
            icon={ArrowDownIcon}
            className="mt-8 mb-2"
            iconClassName="group-hover:translate-y-[5px] group-focus-visible:translate-y-[5px]"
        >
            Next
        </PageEndNavigation>
    );
}

interface PageEndNavigationProps {
    readonly href: string | undefined;
    readonly "aria-label": string;
    readonly icon: IconType;
    readonly className?: string;
    readonly iconClassName?: string;
}

function PageEndNavigation({
    href,
    "aria-label": ariaLabel,
    icon: Icon,
    className,
    iconClassName,
    children,
}: PropsWithChildren<PageEndNavigationProps>) {
    const AnchorElement = href ? Link : "a";
    const disabled = !href;
    const onClick: MouseEventHandler<HTMLAnchorElement> | undefined = disabled
        ? (e) => e.preventDefault()
        : undefined;

    return (
        <AnchorElement
            href={href ?? "/"}
            aria-label={ariaLabel}
            aria-disabled={disabled}
            className={cn(
                "justify-left group flex items-center text-base text-text focus-visible:outline-hidden aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-50",
                className
            )}
            onClick={onClick}
        >
            <Icon
                className={cn(
                    "text-text transition-transform duration-[225ms] group-aria-disabled:translate-y-0",
                    iconClassName
                )}
            />
            <span className="ml-1 underline-offset-8 group-focus-visible:underline">
                {children}
            </span>
        </AnchorElement>
    );
}
