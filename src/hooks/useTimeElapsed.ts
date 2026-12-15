import { useEffect, useState } from "react";

export default function useTimeElapsed(start: number, end = Infinity) {
    const [time, setTime] = useState(() => Date.now());

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const scheduleUpdate = () => {
            const msUntilNextSecond = 1000 - ((Date.now() - start) % 1000);

            timeout = setTimeout(() => {
                setTime(Date.now());
                scheduleUpdate();
            }, msUntilNextSecond);
        };

        scheduleUpdate();

        return () => {
            clearTimeout(timeout);
        };
    }, [start]);

    return Math.min(Math.max(time - start, 0), end - start);
}
