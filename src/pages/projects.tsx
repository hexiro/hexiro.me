import type { GetStaticProps } from "next";
import { useState } from "react";

import { H1, H2 } from "@/components/ui/headings";
import { TopicButton } from "@/components/ui/topics";

import ButtonCard from "@/components/cards/button-card";
import { ProjectCard } from "@/components/cards/project-card";

import type { IProject } from "@/data/projects";
import { fetchProjects } from "@/data/projects";

import { Seo } from "@/layout/seo";

import { cn } from "cn";

interface ProjectsPageProps {
    readonly projects: IProject[];
}

const NAME = "Projects";
const DESCRIPTION = "My open-source projects.";

export default function ProjectsPage({ projects }: ProjectsPageProps) {
    return (
        <>
            <Seo name={NAME} description={DESCRIPTION} />
            <div className="mb-12">
                <H1>{NAME}</H1>
                <H2 className="text-subtitle">{DESCRIPTION}</H2>
            </div>
            <ProjectsSection projects={projects} />
        </>
    );
}

export const getStaticProps: GetStaticProps<ProjectsPageProps> = async () => ({
    props: {
        projects: await fetchProjects(),
    },
    revalidate: 60 * 60,
});

interface ProjectsSectionProps {
    readonly projects: IProject[];
}

const SORT_METHODS = ["Pinned", "Date", "Popularity"] as const;
type SortMethod = (typeof SORT_METHODS)[number];

function ProjectsSection({ projects: initialProjects }: ProjectsSectionProps) {
    const [sortMethod, setSortMethod] = useState<SortMethod>("Pinned");
    const [showAll, setShowAll] = useState<boolean>(false);

    const filter = (projects: IProject[]) => {
        if (showAll) return projects;
        return projects.filter((project) => project.pinnedIndex !== null);
    };

    const sort = (projects: IProject[]) => {
        let sortFunction: (a: IProject, b: IProject) => number;

        switch (sortMethod) {
            case "Pinned":
                sortFunction = (a, b) => {
                    if (a.pinnedIndex !== null && b.pinnedIndex !== null)
                        return a.pinnedIndex - b.pinnedIndex;
                    if (a.pinnedIndex !== null) return -1;
                    if (b.pinnedIndex !== null) return 1;
                    return b.stars - a.stars;
                };

                break;
            case "Date":
                sortFunction = (a, b) =>
                    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
                break;
            case "Popularity":
                sortFunction = (a, b) => b.stars - a.stars;
                break;
        }

        // oxlint-disable-next-line unicorn/no-array-sort
        return projects.sort(sortFunction);
    };

    let projects = [...initialProjects];
    projects = filter(projects);
    projects = sort(projects);

    return (
        <>
            <div className="mb-6 flex flex-col items-end justify-center gap-3 sm:flex-row sm:items-center sm:justify-end">
                <span className="font-mono leading-none font-extrabold text-text uppercase">
                    Sort:{" "}
                </span>
                <ul className="flex flex-row gap-x-2">
                    {SORT_METHODS.map((method) => (
                        <TopicButton
                            key={method}
                            name={method}
                            isSelected={sortMethod === method}
                            onClick={() => setSortMethod(method)}
                        />
                    ))}
                </ul>
            </div>
            <ul
                className={cn(
                    "mb-7 grid auto-cols-fr gap-6 md:grid-cols-2",
                    showAll && "xl:grid-cols-3"
                )}
            >
                {projects.map((project) => (
                    <ProjectCard
                        key={project.name}
                        project={project}
                        showLastUpdated={sortMethod === "Date"}
                    />
                ))}
            </ul>
            <ButtonCard className="w-full" onClick={() => setShowAll(!showAll)}>
                {showAll ? "Only show pinned projects" : "View all projects"}
            </ButtonCard>
        </>
    );
}
