/** @type {import('next').NextConfig} */
module.exports = {
    reactStrictMode: true,
    poweredByHeader: false,
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    i18n: {
        locales: ["en"],
        defaultLocale: "en",
    },
    images: {
        remotePatterns: [
            // https://cdn.discordapp.com/avatars/...
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
                pathname: "/avatars/**",
                port: "",
            },
            // https://cdn.discordapp.com/app-assets/...
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
                pathname: "/app-assets/**",
                port: "",
            },
            // https://cdn.discordapp.com/embed/avatars/
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
                pathname: "/embed/avatars/**",
                port: "",
            },
            // https://media.discordapp.net/external/...
            {
                protocol: "https",
                hostname: "media.discordapp.net",
                pathname: "/external/**",
                port: "",
            },
            // https://i.scdn.co/image/... (spotify album art)
            {
                protocol: "https",
                hostname: "i.scdn.co",
                pathname: "/image/**",
                port: "",
            },
        ],
    },
};
