import { useRouter } from "next/router";

import { NAV_PATHS } from "@/commons/config";

export default function useSelectedRouteIndex() {
    const { pathname } = useRouter();

    return NAV_PATHS.findIndex((path) => path === pathname);
}
