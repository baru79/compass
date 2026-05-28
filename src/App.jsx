import React, { useEffect, useState } from "react";
import Spinner from "./components/Spinner";
import SavedListingsGrid from "./components/SavedListingsGrid";
import ModalCalendar from "./components/ModalCalendar";
import Toaster from "./components/Toaster";
import useSavedListings from "./hooks/useSavedListings";

const App = () => {
  const { loading, savedListings, message, toggleFavourite, openListingModal } =
    useSavedListings();

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (message) setToastMessage(message);
  }, [message]);

  const handleScheduleTourSuccess = (message) => {
    setToastMessage(message);
  };

  const selectListing = (listing) => {
    openListingModal(listing, (props) => (
      <ModalCalendar
        {...props}
        onScheduleTourSuccess={handleScheduleTourSuccess}
      />
    ));
  };

  if (loading) return <Spinner />;

  return (
    <>
      <Toaster
        key={toastMessage?.id || "default-toaster"}
        message={toastMessage?.info}
        type={toastMessage?.type}
      />
      <div className="app-container">
        <section className="saved-listings-section">
          <div className="saved-listings-header">
            <h2 className="saved-listings-title">Saved listings</h2>
          </div>
          <SavedListingsGrid
            listings={savedListings}
            onToggleFavourite={toggleFavourite}
            onSelectListing={selectListing}
          />
        </section>
      </div>
    </>
  );
};

export default App;
