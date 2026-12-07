import type { AppProps } from "next/app";
import { Golos_Text as GolosText, Noto_Sans_Mono as NotoSansMono } from "next/font/google";

import Content from "@/layout/content";
import Header from "@/layout/header";
import Meta from "@/layout/meta";
import Page from "@/layout/page";
import { PageNextNavigation, PagePrevNavigation } from "@/layout/page-end-navigation";
import PageTransition from "@/layout/page-transition";
import "@/styles/globals.css";

const sansFont = GolosText({
    weight: "variable",
    style: "normal",
    display: "swap",
    preload: true,
    subsets: ["latin"],
    variable: "--font-golos-text",
});

const monospaceFont = NotoSansMono({
    weight: "variable",
    style: "normal",
    display: "swap",
    preload: true,
    subsets: ["latin"],
    variable: "--font-noto-sans-mono",
});

export default function App({ Component, pageProps }: AppProps) {
    return (
        <>
            <Meta sansFont={sansFont} />
            <Page fonts={[sansFont, monospaceFont]}>
                <Header />
                <Content>
                    <PageTransition>
                        <PagePrevNavigation />
                        <Component {...pageProps} />
                        <PageNextNavigation />
                    </PageTransition>
                </Content>
            </Page>
        </>
    );
}
