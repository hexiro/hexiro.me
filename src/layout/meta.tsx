import Script from "next/script";

import { GlobalSeo } from "@/layout/seo";

export default function Meta() {
    return (
        <>
            <Script
                defer
                src="https://umami.hexiro.me/script.js"
                data-website-id="8c4a0553-cf04-49a9-bef9-812f32fd65f3"
            />
            <GlobalSeo />
        </>
    );
}
