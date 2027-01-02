import { useCallback, useEffect, useState } from "react";
import { getProjects } from "../lib/api";
export function useProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [nonce, setNonce] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        getProjects(controller.signal)
            .then((data) => {
            if (controller.signal.aborted)
                return;
            setProjects(data);
            setLoading(false);
        })
            .catch((err) => {
            if (controller.signal.aborted)
                return;
            setError(err instanceof Error ? err.message : "Could not load projects.");
            setLoading(false);
        });
        return () => controller.abort();
    }, [nonce]);
    const reload = useCallback(() => setNonce((value) => value + 1), []);
    return { projects, loading, error, reload };
}
