export const formatAddressLine = (listing) => {
  const city = listing?.city ?? "";
  const state = listing?.state ?? "";
  const zip = listing?.zipCode ?? listing?.zipcode ?? "";
  const suffix = [state, zip].filter(Boolean).join("-");
  return [city, suffix].filter(Boolean).join(" ");
};

export const formatPrice = (price) => {
  if (price === null || price === undefined) return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
};
