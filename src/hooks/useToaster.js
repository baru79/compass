import { useEffect, useMemo, useState } from "react";

export default function useToaster(message, { durationMs = 3500 } = {}) {
  const initialVisible = useMemo(() => Boolean(message), [message]);
  const [visible, setVisible] = useState(initialVisible);

  useEffect(() => {
    if (!message) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const t = setTimeout(() => setVisible(false), durationMs);
    return () => clearTimeout(t);
  }, [message, durationMs]);

  return { visible };
}
