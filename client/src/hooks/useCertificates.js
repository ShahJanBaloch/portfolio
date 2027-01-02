import { useCallback, useEffect, useState } from "react";
import { getCertificates } from "../lib/api";
export function useCertificates() {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [nonce, setNonce] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        getCertificates(controller.signal)
            .then((data) => {
            if (controller.signal.aborted)
                return;
            setCertificates(data);
            setLoading(false);
        })
            .catch((err) => {
            if (controller.signal.aborted)
                return;
            setError(err instanceof Error ? err.message : "Could not load certificates.");
            setLoading(false);
        });
        return () => controller.abort();
    }, [nonce]);
    const reload = useCallback(() => setNonce((value) => value + 1), []);
    return { certificates, loading, error, reload };
}
