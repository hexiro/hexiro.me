/* oxlint-disable nextjs/no-duplicate-head */
import Head from "next/head";

import { ROUTES, SITE_URL, TWITTER } from "@/commons/config";

interface SeoProps {
    readonly name: string;
    readonly description: string;
}

export function Seo({ name, description }: SeoProps) {
    const route = ROUTES.find((route) => route.name === name);
    if (!route) throw new Error(`Route not found for ${name}`);
    const title = `NL // ${name}`;
    return (
        <Head>
            <title>{title}</title>
            <meta key="description" name="description" content={description} />
            <meta key="og:title" property="og:title" content={title} />
            <meta key="og:description" property="og:description" content={description} />
            <link key="canonical" rel="canonical" href={`${SITE_URL}${route.path}`} />
        </Head>
    );
}

const themeColor = "#2e2a23";

export function GlobalSeo() {
    return (
        <Head>
            <title>NL</title>
            <meta key="robots" name="robots" content="index,follow" />
            <meta key="theme-color" name="theme-color" content={themeColor} />
            <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
            <meta key="twitter:site" name="twitter:site" content={`@${TWITTER}`} />
            <meta key="twitter:creator" name="twitter:creator" content={`@${TWITTER}`} />
            <meta key="og:url" property="og:url" content={`${SITE_URL}/`} />
            <meta key="og:type" property="og:type" content="website" />
            <meta key="og:image" property="og:image" content={`${SITE_URL}/og_image.webp`} />
            <meta key="og:image:type" property="og:image:type" content="image/webp" />
            <meta key="og:image:width" property="og:image:width" content="1200" />
            <meta key="og:image:height" property="og:image:height" content="630" />
            <meta key="og:locale" property="og:locale" content="en_US" />
            <meta key="og:site_name" property="og:site_name" content="Nathan Lodge" />
            <meta key="application-name" name="application-name" content="NL" />
            <meta key="apple-mobile-web-app-title" name="apple-mobile-web-app-title" content="NL" />
            <meta
                key="msapplication-TileColor"
                name="msapplication-TileColor"
                content={themeColor}
            />
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="180x180" />
            <link rel="mask-icon" href="/safari-pinned-tab.svg?v=2" color={themeColor} />
            <link rel="manifest" href="/site.webmanifest?v=2" />
        </Head>
    );
}
