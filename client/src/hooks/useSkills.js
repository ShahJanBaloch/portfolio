import { useCallback, useEffect, useState } from "react";
import { getSkills } from "../lib/api";
export function useSkills() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [nonce, setNonce] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        getSkills(controller.signal)
            .then((data) => {
            if (controller.signal.aborted)
                return;
            setSkills(data);
            setLoading(false);
        })
            .catch((err) => {
            if (controller.signal.aborted)
                return;
            setError(err instanceof Error ? err.message : "Could not load skills.");
            setLoading(false);
        });
        return () => controller.abort();
    }, [nonce]);
    const reload = useCallback(() => setNonce((value) => value + 1), []);
    return { skills, loading, error, reload };
}
