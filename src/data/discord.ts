import type { Data as LanyardData, Activity as LanyardActivity, DiscordUser } from "use-lanyard";

export interface DiscordPresenceState {
    user: DiscordUserState;
    activity: DiscordPresenceActivityState | null;
}

type DiscordUserStatus = "online" | "offline";

interface DiscordUserState {
    displayName: string;
    username: string;
    avatar: string;
    alt: string;
    status: DiscordUserStatus;
}

export type DiscordPresenceActivityState = DiscordPresenceIDEState | DiscordPresenceSpotifyState;

interface DiscordPresenceIDEState {
    kind: "ide";
    name: string;
    file: DiscordPresenceFile | null;
    workspace: string;
    image: DiscordPresenceImage;
    startedAt: number | null;
}

interface DiscordPresenceFile {
    name: string;
    extension: string | null;
}

interface DiscordPresenceSpotifyState {
    kind: "spotify";
    song: string;
    artists: string;
    albumArt: DiscordPresenceImage | null;
    url: string | null;
    timestamps: {
        start: number;
        end: number;
    };
}

interface DiscordPresenceImage {
    src: string;
    alt: string;
}

export const parsePresence = (data: LanyardData): DiscordPresenceState => ({
    user: parseDiscordUser(data.discord_user, data.discord_status),
    activity: parseIde(data.activities) ?? parseSpotify(data.spotify),
});

function parseIde(activities: LanyardActivity[]): DiscordPresenceIDEState | null {
    for (const activity of activities) {
        const ide = parseIdeActivity(activity);
        if (ide) return ide;
    }

    return null;
}

function parseSpotify(spotify: LanyardData["spotify"]): DiscordPresenceSpotifyState | null {
    if (!spotify) return null;

    return {
        kind: "spotify",
        song: spotify.song,
        artists: spotify.artist.replaceAll(";", ","),
        albumArt: spotify.album_art_url
            ? { src: spotify.album_art_url, alt: `${spotify.album} album art` }
            : null,
        url: spotify.track_id ? `https://open.spotify.com/track/${spotify.track_id}` : null,
        timestamps: {
            start: spotify.timestamps.start,
            end: spotify.timestamps.end,
        },
    };
}

function parseDiscordUser(
    user: DiscordUser,
    status: LanyardData["discord_status"]
): DiscordUserState {
    const avatar = parseAvatar(user, 80);

    if (status === "dnd") status = "online";
    if (status === "idle") status = "offline";

    return {
        displayName: user.global_name ?? user.username,
        username: user.username,
        status,
        avatar: avatar.src,
        alt: avatar.alt,
    };
}

function parseAvatar(discordUser: DiscordUser, size: number): DiscordPresenceImage {
    if (!discordUser.avatar) return parseDefaultAvatar(discordUser);

    return {
        src: `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.webp?size=${Math.round(size)}`,
        alt: `${discordUser.username}'s Discord Avatar`,
    };
}

function parseDefaultAvatar({ id, discriminator }: DiscordUser): DiscordPresenceImage {
    const avatarNum =
        discriminator === "0"
            ? Number((BigInt(id) >> BigInt(22)) % BigInt(6))
            : Number(discriminator) % 5;

    return {
        src: `https://cdn.discordapp.com/embed/avatars/${avatarNum}.png`,
        alt: `Default Discord Avatar #${avatarNum}`,
    };
}

function parseIdeActivity(activity: LanyardActivity): DiscordPresenceIDEState | null {
    if (activity.type !== 0) return null;

    const { assets, application_id } = activity;
    if (!assets || !application_id) return null;
    if (!assets.large_image) return null;
    if (!activity.details && !activity.state) return null;

    return {
        kind: "ide",
        name: activity.name,
        file: parseFile(activity.details),
        workspace: parseWorkspace(activity.state) ?? activity.name,
        image: parseImage(application_id, assets.large_image, assets.large_text),
        startedAt: activity.timestamps?.start ?? null,
    };
}

function parseFile(details: string | undefined): DiscordPresenceFile | null {
    if (!details) return null;

    const [, file] = details.split("`");
    if (!file) return null;

    const extensionIndex = file.lastIndexOf(".");
    if (extensionIndex <= 0) return { name: file, extension: null };

    return {
        name: file.slice(0, extensionIndex),
        extension: file.slice(extensionIndex),
    };
}

function parseWorkspace(state: string | undefined): string | null {
    if (!state) return null;

    const [, highlighted] = state.split("`");
    if (highlighted) return highlighted;

    return state.replace(/^(workspace:|in)\s+/i, "").trim() || null;
}

function parseImage(
    applicationId: string,
    assetId: string,
    text: string | undefined
): DiscordPresenceImage {
    return {
        src: buildAsset(applicationId, assetId),
        alt: text || "Large Rich Presence image",
    };
}

function buildAsset(applicationId: string, assetId: string): string {
    // { application_asset_id } or media proxy urls
    // docs: https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-asset-image

    if (assetId.startsWith("mp:external")) {
        // https://media.discordapp.net/external/ledVVfR9-gwyjYvoVaqZjX0LJmFiM51gyQ3hlIhUyK0/https/raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/tsx.png
        // mp:external/ledVVfR9-gwyjYvoVaqZjX0LJmFiM51gyQ3hlIhUyK0/https/raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/tsx.png
        return assetId.replace("mp:external/", "https://media.discordapp.net/external/");
    }

    return `https://cdn.discordapp.com/app-assets/${applicationId}/${assetId}.png`;
}
