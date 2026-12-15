import { useState } from "react";

import type { NavigationDirection } from "@/commons/animations";

export default function useNavigationDirection(
    index: number,
    key: string | number = index
): NavigationDirection {
    const [previous, setPrevious] = useState({ index, key });
    const [direction, setDirection] = useState<NavigationDirection>(null);

    if (previous.key !== key) {
        setPrevious({ index, key });
        setDirection(index >= previous.index ? "down" : "up");
    }

    return direction;
}
