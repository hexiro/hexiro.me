import type { MetadataRoute } from "next";

import { ROUTES, SITE_URL } from "@/commons/config";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return ROUTES.map((route) => ({
        url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.7,
    }));
}
