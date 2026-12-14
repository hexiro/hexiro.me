import { useEffect, useMemo, useSyncExternalStore } from "react";

import { DISCORD_SNOWFLAKE, INITIAL_DISCORD_STATE } from "@/commons/config";

import type { DiscordPresenceState } from "@/data/discord";
import { parsePresence } from "@/data/discord";

import type { Data as LanyardData } from "use-lanyard";
import { useLanyardWS } from "use-lanyard";

export default function useDiscordState(): DiscordPresenceState {
    const cachedStateJson = useSyncExternalStore(
        () => () => {},
        () => window.sessionStorage.getItem("discord-state"),
        () => null
    );
    const cachedState = useMemo(() => parseCachedState(cachedStateJson), [cachedStateJson]);

    // @ts-expect-error override initialData type
    const presence = useLanyardWS(DISCORD_SNOWFLAKE, { initialData: null }) as
        | LanyardData
        | undefined
        | null;

    const livePresence = useMemo(
        () => (presence === null ? null : parsePresence(presence ?? INITIAL_DISCORD_STATE)),
        [presence]
    );

    useEffect(() => {
        if (presence === null) return;
        window.sessionStorage.setItem("discord-state", JSON.stringify(presence));
    }, [presence]);

    return livePresence ?? cachedState;
}

function parseCachedState(stateJson: string | null): DiscordPresenceState {
    if (stateJson === null) return parsePresence(INITIAL_DISCORD_STATE);

    try {
        const state: LanyardData = JSON.parse(stateJson);
        return parsePresence(state);
    } catch {
        return parsePresence(INITIAL_DISCORD_STATE);
    }
}
