import type { ReactNode } from "react";

import { Card } from "@/components/ui/cards";

import { cn } from "cn";

interface ImageCardProps {
    readonly children: ReactNode;
    readonly className?: string;
}

export function ImageCard({ children, className }: ImageCardProps) {
    return (
        <Card
            as="div"
            className={cn("grid w-full shrink-0 grid-flow-col place-items-center p-6", className)}
        >
            {children}
        </Card>
    );
}
