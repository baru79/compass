export const getFriendlyErrorMessage = (status, defaultMessage) => {
  switch (status) {
    case 400:
      return "Something went wrong with the request. Please try again.";
    case 401:
    case 403:
      return "Your session may have expired. Please log in again to view this listing.";
    case 404:
      return "This listing is no longer available. It may have been removed.";
    case 500:
    case 502:
    case 503:
      return "Our servers are having a little trouble right now. Please try again in a few minutes.";
    default:
      return (
        defaultMessage ||
        "An unexpected network error occurred. Please try again."
      );
  }
};
