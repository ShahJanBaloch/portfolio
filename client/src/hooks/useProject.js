import { useEffect, useState } from "react";
import { getProject } from "../lib/api";
export function useProject(slug) {
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(Boolean(slug));
    const [error, setError] = useState(null);
    const [nonce, setNonce] = useState(0);
    useEffect(() => {
        if (!slug) {
            setProject(null);
            setLoading(false);
            setError("Project not found.");
            return;
        }
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        getProject(slug, controller.signal)
            .then((data) => {
            if (controller.signal.aborted)
                return;
            setProject(data);
            setLoading(false);
        })
            .catch((err) => {
            if (controller.signal.aborted)
                return;
            setError(err instanceof Error ? err.message : "Could not load project.");
            setProject(null);
            setLoading(false);
        });
        return () => controller.abort();
    }, [slug, nonce]);
    const reload = () => setNonce((value) => value + 1);
    return { project, loading, error, reload };
}
