import { cn } from "cn";

const commonStyles = "border-background-accent border-2 border-solid";

interface ClassNameProps {
    readonly className?: string;
}

export function HorizontalDivider({ className }: ClassNameProps) {
    return <hr className={cn(commonStyles, "h-0 divide-y", className)} />;
}

export function VerticalDivider({ className }: ClassNameProps) {
    return <hr className={cn(commonStyles, "w-0 divide-x", className)} />;
}

interface HorizontalDividerWithTextProps extends ClassNameProps {
    readonly text: string;
}

export function HorizontalDividerWithText({ text, className }: HorizontalDividerWithTextProps) {
    return (
        <div className={cn("flex items-center", className)}>
            <HorizontalDivider className="grow" />
            <span className="px-4 font-mono text-lg font-extrabold text-[#A9A898] uppercase">
                {text}
            </span>
            <HorizontalDivider className="grow" />
        </div>
    );
}
