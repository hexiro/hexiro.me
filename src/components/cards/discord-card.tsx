import Image from "next/image";
import type { PropsWithChildren, ReactNode } from "react";

import type { NavigationDirection } from "@/commons/animations";
import {
    ACTIVITY_ENTER_TRANSITION,
    ACTIVITY_EXIT_TRANSITION,
    ACTIVITY_SWAP_VARIANTS,
} from "@/commons/animations";

import { Card } from "@/components/ui/cards";
import { ExternalLink } from "@/components/ui/links";

import type { DiscordPresenceActivityState } from "@/data/discord";

import useDiscordState from "@/hooks/useDiscordState";
import useNavigationDirection from "@/hooks/useNavigationDirection";
import useTimeElapsed from "@/hooks/useTimeElapsed";
import avatarSrc from "@/images/outdoor_selfie_avatar.webp";

import { cn } from "cn";
import { AnimatePresence, motion } from "motion/react";

const SPECIAL_CHARS = "!@#$%^&?";

const ACTIVITY_KIND_ORDER = ["idle", "ide", "spotify"] as const;

export function DiscordCard({ className }: { readonly className?: string }) {
    const state = useDiscordState();
    const { activity } = state;
    const activityIndex = ACTIVITY_KIND_ORDER.indexOf(activity?.kind ?? "idle");
    const activityKey = getActivityKey(activity);
    const direction = useNavigationDirection(activityIndex, activityKey);

    return (
        <div className={cn("@container w-full", className)}>
            <Card className="w-full max-w-140 overflow-hidden p-0">
                <div className="flex h-22 items-center gap-x-4 px-6 @min-[30rem]:h-auto @min-[30rem]:px-8 @min-[30rem]:py-5">
                    <div className="relative size-14 shrink-0 @min-[30rem]:size-16">
                        <Image
                            fill
                            sizes="64px"
                            src={avatarSrc}
                            alt="me (Nathan Lodge) smiling outside"
                            draggable={false}
                            placeholder="blur"
                            className="rounded-full object-cover"
                        />
                        {state.user.status === "online" ? (
                            <StatusIndicator className="bg-green" />
                        ) : (
                            <StatusIndicator className="flex items-center justify-center bg-subtitle">
                                <span className="h-1/2 w-1/2 rounded-full bg-black/25" />
                            </StatusIndicator>
                        )}
                    </div>
                    <div className="grid min-w-0 grid-rows-[1.5rem_0.875rem] gap-y-1">
                        <span className="truncate font-sans text-lg leading-6 font-extrabold text-green uppercase">
                            {state.user.displayName}
                        </span>
                        <span className="truncate font-mono text-sm leading-3.5 font-bold text-subtitle uppercase">
                            @{state.user.username}
                        </span>
                    </div>
                </div>
                <div aria-hidden className="mx-6 h-0.5 bg-white/10 @min-[30rem]:mx-8" />
                <div className="h-30 overflow-hidden @min-[30rem]:h-37">
                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                        {activity?.kind === "ide" ? (
                            <ActivityRow
                                key={activityKey}
                                direction={direction}
                                image={activity.image}
                                title={activity.file?.name ?? activity.name}
                                titleExtension={activity.file?.extension}
                                subtitle={activity.workspace}
                                time={
                                    activity.startedAt !== null && (
                                        <Elapsed since={activity.startedAt} />
                                    )
                                }
                            />
                        ) : activity?.kind === "spotify" ? (
                            <ActivityRow
                                key={activityKey}
                                direction={direction}
                                href={activity.url}
                                aria-label={`open ${activity.song} on spotify`}
                                image={activity.albumArt}
                                placeholder={activity.song.charAt(0).toUpperCase() || "?"}
                                title={activity.song}
                                subtitle={activity.artists}
                                time={
                                    <SongClock
                                        start={activity.timestamps.start}
                                        end={activity.timestamps.end}
                                    />
                                }
                            />
                        ) : (
                            <ActivityRow
                                key={activityKey}
                                direction={direction}
                                placeholder="!#?"
                                title="No activity"
                                subtitle={[SPECIAL_CHARS, SPECIAL_CHARS, SPECIAL_CHARS].join("-")}
                            />
                        )}
                    </AnimatePresence>
                </div>
                <AnimatePresence initial={false}>
                    {activity?.kind === "spotify" && (
                        <motion.span
                            key="bar"
                            aria-hidden
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: ACTIVITY_EXIT_TRANSITION }}
                            transition={ACTIVITY_ENTER_TRANSITION}
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 overflow-hidden"
                        >
                            <SongProgress
                                key={activity.timestamps.start}
                                start={activity.timestamps.start}
                                end={activity.timestamps.end}
                            />
                        </motion.span>
                    )}
                </AnimatePresence>
            </Card>
        </div>
    );
}

function StatusIndicator({
    className,
    children,
}: PropsWithChildren<{ readonly className?: string }>) {
    return (
        <span
            className={cn(
                "absolute -right-0.5 -bottom-0.5 size-5 rounded-full border-5 border-background-secondary",
                className
            )}
        >
            {children}
        </span>
    );
}

interface ActivityRowProps {
    readonly direction: NavigationDirection;
    readonly href?: string | null;
    readonly "aria-label"?: string;
    readonly image?: { readonly src: string; readonly alt: string } | null;
    readonly placeholder?: string;
    readonly title: string;
    readonly titleExtension?: string | null;
    readonly subtitle: string;
    readonly time?: ReactNode;
}

const ACTIVITY_ROW_CLASS_NAMES =
    "flex h-full items-center gap-x-5 px-6 @min-[30rem]:gap-x-6 @min-[30rem]:px-8";

function ActivityRow({
    direction,
    href,
    "aria-label": ariaLabel,
    image,
    placeholder = "",
    title,
    titleExtension,
    subtitle,
    time,
}: ActivityRowProps) {
    const content = (
        <>
            <div className="relative size-20 shrink-0 @min-[30rem]:size-25">
                {image ? (
                    <Image
                        fill
                        sizes="100px"
                        src={image.src}
                        alt={image.alt}
                        draggable={false}
                        className="rounded-sm border-2 border-white/10 object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center rounded-sm border-2 border-white/10 bg-background-accent">
                        <span
                            className={cn(
                                "font-sans font-black text-off-white uppercase",
                                placeholder.length > 2 ? "text-base" : "text-xl"
                            )}
                        >
                            {placeholder}
                        </span>
                    </div>
                )}
            </div>
            <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] grid-rows-[1.5rem_1.25rem] gap-x-3 gap-y-1">
                <span
                    className={cn(
                        "col-start-1 row-start-1 flex h-6 min-w-0 items-baseline font-sans text-base leading-6 font-extrabold text-off-white uppercase",
                        href && "transition-colors duration-fast group-hover/activity:text-green"
                    )}
                >
                    <span className="truncate">{title}</span>
                    {titleExtension && (
                        <span className="hidden shrink-0 @min-[30rem]:inline">
                            {titleExtension}
                        </span>
                    )}
                </span>
                <div className="col-start-2 row-start-1 self-center @min-[30rem]:row-span-2">
                    <AnimatePresence initial={false}>
                        {time && (
                            <motion.span
                                key="clock"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="shrink-0 font-mono text-sm leading-none font-bold text-subtitle"
                            >
                                {time}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
                <span className="col-span-2 col-start-1 row-start-2 block h-5 truncate font-mono text-[1rem] leading-5 font-semibold text-text uppercase @min-[30rem]:col-span-1">
                    {subtitle}
                </span>
            </div>
        </>
    );

    return (
        <motion.div
            initial="hidden"
            animate="enter"
            exit="exit"
            custom={direction}
            variants={ACTIVITY_SWAP_VARIANTS}
            className="h-full w-full"
        >
            {href && ariaLabel ? (
                <ExternalLink
                    isFocusable
                    href={href}
                    aria-label={ariaLabel}
                    className={cn("group/activity ring-inset", ACTIVITY_ROW_CLASS_NAMES)}
                >
                    {content}
                </ExternalLink>
            ) : (
                <div className={ACTIVITY_ROW_CLASS_NAMES}>{content}</div>
            )}
        </motion.div>
    );
}

function Elapsed({ since }: { readonly since: number }) {
    const elapsed = useTimeElapsed(since);

    return <span className="tabular-nums">{formatDuration(elapsed)}</span>;
}

function SongClock({ start, end }: { readonly start: number; readonly end: number }) {
    const elapsed = useTimeElapsed(start, end);

    return (
        <span className="tabular-nums">
            {formatDuration(elapsed)}
            <span className="hidden @min-[30rem]:inline"> / {formatDuration(end - start)}</span>
        </span>
    );
}

function SongProgress({ start, end }: { readonly start: number; readonly end: number }) {
    const elapsed = useTimeElapsed(start, end);
    const progress = Math.min((elapsed + 1000) / (end - start), 1);

    return (
        <span
            className="block h-full w-full origin-left bg-green transition-transform duration-1000 ease-linear"
            style={{ transform: `scaleX(${progress})` }}
        />
    );
}

function getActivityKey(activity: DiscordPresenceActivityState | null) {
    if (activity?.kind === "ide") return `ide:${activity.file?.name ?? ""}:${activity.workspace}`;
    if (activity?.kind === "spotify") return `spotify:${activity.song}:${activity.artists}`;

    return "idle";
}

function formatDuration(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");

    return hours > 0
        ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds}`
        : `${minutes}:${seconds}`;
}
