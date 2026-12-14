import { VerticalDivider } from "@/components/layout/divider";
import { ExternalLinkOverlay } from "@/components/layout/overlay";
import { Card } from "@/components/ui/cards";
import { ExternalLinkIcon, PackageIcon, StarsIcon } from "@/components/ui/icons";
import { ExternalLink } from "@/components/ui/links";
import { Topic } from "@/components/ui/topics";

import type { IProject } from "@/data/projects";

import { cn } from "cn";

interface ProjectCardProps {
    readonly project: IProject;
    readonly className?: string;
    readonly showLastUpdated?: boolean;
}

export function ProjectCard({ project, className, showLastUpdated }: ProjectCardProps) {
    const { name, url, description, stars, packageUrl, languages, topics, updatedAt } = project;

    return (
        <Card isHoverable isFocusable as="li" className={cn("w-full pr-4", className)}>
            <div className="mb-1 flex h-10 flex-row items-center gap-x-2 leading-none">
                <ExternalLinkOverlay
                    href={url}
                    aria-label={`open project, ${name}, on GitHub`}
                    className="basis-2/3 truncate text-[1.125rem] text-green lg:text-base"
                >
                    {name}
                </ExternalLinkOverlay>
                <span className="flex h-full basis-1/3 flex-row items-center justify-end gap-x-3">
                    {stars > 0 ? (
                        <>
                            <div className="flex flex-row items-center gap-x-px">
                                <StarsIcon />
                                <p className="leading-none text-off-white">{stars}</p>
                            </div>
                            <VerticalDivider className="h-2/3" />
                        </>
                    ) : null}
                    <ul className="z-10 flex gap-x-1">
                        {packageUrl !== null ? (
                            <li className="contents">
                                <ExternalLink
                                    isHoverable
                                    isFocusable
                                    href={packageUrl}
                                    aria-label={`open ${name} package website`}
                                >
                                    <PackageIcon />
                                </ExternalLink>
                            </li>
                        ) : null}
                        <li className="contents">
                            <ExternalLink
                                isHoverable
                                isFocusable={packageUrl !== null}
                                href={url}
                                aria-label={`open project, ${name}, on GitHub`}
                            >
                                <ExternalLinkIcon />
                            </ExternalLink>
                        </li>
                    </ul>
                </span>
            </div>
            <div className="flex flex-col gap-y-4 pr-4">
                <p className="line-clamp-3 min-h-17.5 text-pretty">
                    {description.map(({ value, type }, index) =>
                        type === "link" ? (
                            <ExternalLink
                                // oxlint-disable-next-line react/no-array-index-key
                                key={index}
                                isHoverable
                                isFocusable
                                href={value}
                                aria-label="open external source"
                                className="relative z-10 px-0.5 text-green normal-case"
                            >
                                {value}
                            </ExternalLink>
                        ) : (
                            <span
                                // oxlint-disable-next-line react/no-array-index-key
                                key={index}
                            >
                                {value}
                            </span>
                        )
                    )}
                </p>
                <div className="flex flex-col gap-y-2">
                    <ul className="flex h-6.5 flex-row flex-wrap gap-x-2 overflow-hidden leading-none">
                        {languages.map((language) => (
                            <Topic key={language} isLanguage name={language} />
                        ))}
                        {topics.map((topic) => (
                            <Topic key={topic} name={topic} />
                        ))}
                    </ul>
                    {showLastUpdated ? (
                        <span className="font-mono text-xs leading-none font-semibold">
                            <span className="text-text">Last Updated:</span>{" "}
                            <span className="text-text/75">
                                {new Date(updatedAt).toLocaleDateString()}
                            </span>
                        </span>
                    ) : null}
                </div>
            </div>
        </Card>
    );
}
