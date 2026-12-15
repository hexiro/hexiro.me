import { currentAge, ROUTES_META } from "@/commons/config";

import { HorizontalDividerWithText } from "@/components/layout/divider";
import { H1, H2 } from "@/components/ui/headings";

import { DiscordCard } from "@/components/cards/discord-card";
import { RouteCard } from "@/components/cards/route-card";

import { Seo } from "@/layout/seo";

const NAME = "Home";
const DESCRIPTION = `a ${currentAge()} year old Software Engineer.`;
const FULL_DESCRIPTION = `Hi, I'm Nathan Lodge, ${DESCRIPTION}`;

export default function HomePage() {
    return (
        <>
            <Seo name={NAME} description={FULL_DESCRIPTION} />
            <div>
                <span className="font-mono text-xl leading-none font-black text-off-white uppercase sm:text-2xl lg:text-3xl">
                    <span className="after:inline-block after:w-[3ch] after:animate-full-ellipsis after:ease-linear after:content-['...'] after:animation-delay-[2s]">
                        Hi
                    </span>{" "}
                    I&apos;m,
                </span>
                <H1 className="tracking-wide">
                    Nathan <span className="text-off-white">Lodge</span>
                </H1>
                <H2 className="mt-2 text-subtitle">{DESCRIPTION}</H2>
                <DiscordCard className="mt-8" />
                <HorizontalDividerWithText text="View More" className="mt-20 mb-16" />
                <ul className="grid grid-flow-row gap-6 lg:grid-cols-2">
                    {ROUTES_META.map((route) => (
                        <RouteCard key={route.name} {...route} />
                    ))}
                </ul>
            </div>
        </>
    );
}
