import React, { useMemo } from "react";
import StarIcon from "./icons/StarIcon";
import { formatAddressLine, formatPrice } from "../utils/formatUtils";
import "./SavedListingsGrid.css";

const SavedListingsGrid = ({
  listings,
  onToggleFavourite,
  onSelectListing,
}) => {
  const items = useMemo(
    () => (Array.isArray(listings) ? listings : []),
    [listings],
  );

  return (
    <div className="saved-listings-grid" role="list">
      {items.map((listing) => {
        const isFav = Boolean(listing?.isFavorited);
        return (
          <div
            key={listing.id}
            className="saved-listing-card"
            role="listitem"
            onClick={() => onSelectListing?.(listing)}
          >
            <button
              type="button"
              className="saved-listing-star"
              aria-label={isFav ? "Unfavourite listing" : "Favourite listing"}
              aria-pressed={isFav}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavourite?.(listing);
              }}
            >
              <StarIcon filled={isFav} />
            </button>
            <div className="saved-listing-address">{listing.address}</div>
            <div className="saved-listing-location">
              {formatAddressLine(listing)}
            </div>
            <div className="saved-listing-price">
              {formatPrice(listing.price)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SavedListingsGrid;
