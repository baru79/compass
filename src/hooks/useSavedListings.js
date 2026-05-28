import { useCallback, useEffect, useState } from "react";
import { getFriendlyErrorMessage } from "../utils/errorUtils";
import { BASE_URL, TOAST_TYPES } from "../utils/constants";

export default function useSavedListings() {
  const [loading, setLoading] = useState(true);
  const [savedListings, setSavedListings] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        setMessage(null);
        const res = await fetch(BASE_URL);

        if (!res.ok) {
          const err = new Error("Could not load your saved listings.");
          err.status = res.status;
          throw err;
        }

        const data = await res.json();
        if (isMounted) setSavedListings(Array.isArray(data) ? data : []);
      } catch (e) {
        if (isMounted)
          setMessage({
            id: `load-${Date.now()}`,
            info: getFriendlyErrorMessage(e?.status, e?.message),
            type: TOAST_TYPES.FAILED,
          });
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleFavourite = useCallback((listing) => {
    setSavedListings((prev) =>
      prev.map((l) =>
        l.id === listing.id ? { ...l, isFavorited: !l.isFavorited } : l,
      ),
    );
  }, []);

  const openListingModal = useCallback(async (listing, ModalCalendar) => {
    if (!listing?.id) return;

    try {
      setMessage(null);

      const res = await fetch(`${BASE_URL}/${listing.id}`);

      if (!res.ok) {
        const err = new Error("Could not open listing details.");
        err.status = res.status;
        throw err;
      }

      const data = await res.json();
      const availableTourDays = data?.openHouses ?? [];

      const modalRoot = document.createElement("div");
      document.body.appendChild(modalRoot);

      const { createRoot } = await import("react-dom/client");
      const root = createRoot(modalRoot);

      const ModalCalendarElement = await import("react").then((React) =>
        React.createElement(ModalCalendar, {
          availableTourDays,
          onClose: () => {
            root.unmount();
            modalRoot.remove();
          },
        }),
      );

      root.render(ModalCalendarElement);
    } catch (e) {
      setMessage({
        id: `modal-${Date.now()}`,
        info: getFriendlyErrorMessage(e?.status, e?.message),
        type: TOAST_TYPES.FAILED,
      });
    }
  }, []);

  return {
    loading,
    savedListings,
    message,
    toggleFavourite,
    openListingModal,
  };
}
