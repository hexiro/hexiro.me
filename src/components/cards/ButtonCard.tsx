import type { ComponentProps } from "react";

import { Card } from "@/components/ui/Cards";

import { cn } from "cn";

interface ContactCardProps {
    readonly className?: string;
}

export default function ButtonCard({
    className,
    children,
    ...props
}: ContactCardProps & ComponentProps<typeof Card<"button">>) {
    return (
        <Card
            isFocusable
            isHoverable="translate-y"
            as="button"
            className={cn(
                "bg-background-gray-accent py-2 font-mono text-sm font-bold text-text uppercase",
                className
            )}
            {...props}
        >
            {children}
        </Card>
    );
}
